// Speech to text, away from the page. lib/voice.ts talks to it. What the microphone hears stays in this worker and is never sent or saved.
import { engine, join } from "./engine.js";

const PART = 4 * 2 ** 20, QUIET = 20_000, MODEL = "en-ru-uk.tzf.gz", VAD = "silero_vad.onnx.gz", SIZES = { [VAD]: 1936861, [MODEL]: 33400935 };
const sleep = (ms) => new Promise((r) => { const go = () => { clearTimeout(t); removeEventListener("online", go); r(); }, t = setTimeout(go, ms); addEventListener("online", go); });
let home = "", store = "";
const parts = (name) => Array.from({ length: Math.ceil(SIZES[name] / PART) }, (_, n) => ({ url: new URL(name, new URL(home, location.origin)).href, key: `${new URL(name, new URL(home, location.origin)).href}?part=${n}`, from: n * PART, size: Math.min(PART, SIZES[name] - n * PART) }));
const all = () => Object.keys(SIZES).flatMap(parts);

/** Saves the files in parts of 4 MB, so that a broken connection or a closed tab costs little. The parts stay as they are: put together, they are the file. */
async function download() {
  await navigator.locks.request("voice-download", async () => {
    const cache = await caches.open(store), saved = new Set((await cache.keys()).map((r) => r.url)), total = Object.values(SIZES).reduce((a, b) => a + b);
    let got = 0; const say = (more = 0) => postMessage({ type: "progress", at: (got + more) / total });
    const list = all().filter((p) => !saved.has(p.key) || (got += p.size, false)); say();
    for (const p of list) for (let tries = 0; ;) {
      const stop = new AbortController(); let timer = 0; const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), QUIET); };
      try {
        alive(); const r = await fetch(p.url, { signal: stop.signal, cache: "no-store", headers: { Range: `bytes=${p.from}-${p.from + p.size - 1}` } });
        if (r.status >= 400 && r.status < 500 && ![408, 425, 429].includes(r.status)) throw Object.assign(new Error(`${p.url}: ${r.status}`), { final: true });
        if (r.status !== 206) throw new Error(`${p.url}: ${r.status}`);
        const bits = []; let here = 0;
        for (const body = r.body.getReader(); ;) { const { done, value } = await body.read(); if (done) break; alive(); bits.push(value); here += value.length; say(here); }
        if (here !== p.size) throw new Error(`${p.key} has another size`);
        await cache.put(p.key, new Response(new Blob(bits))); got += p.size; break;
      } catch (e) {
        if (e.final || e.name === "QuotaExceededError") throw e;
        postMessage({ type: "stuck" }); await sleep(Math.min(30_000, 1000 * 2 ** tries++));
      } finally { clearTimeout(timer); }
    }
  });
  postMessage({ type: "here" });
}

async function file(name) {
  const cache = await caches.open(store), found = await Promise.all(parts(name).map((p) => cache.match(p.key)));
  if (found.some((r) => !r)) throw Object.assign(new Error("missing"), { missing: true });
  // Unpacking also checks the sum of the file.
  try { return new Uint8Array(await new Response(new Blob(await Promise.all(found.map((r) => r.blob()))).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); }
  catch { await caches.delete(store); throw Object.assign(new Error("broken"), { missing: true }); }
}
/** The faster program, where the browser has relaxed SIMD (Safari hasn't). */
async function program() {
  const get = async (name) => { const r = await fetch(name); if (!r.ok) throw new Error(`${name}: ${r.status}`); return new Uint8Array(await r.arrayBuffer()); };
  const fast = await get("tinyasr-10-relaxed.wasm"); return WebAssembly.validate(fast) ? fast : get("tinyasr-10.wasm");
}

let listen = null, now = null, waiting = 0;
/** The words that appear while somebody speaks. Whenever there is time, the last seconds are read once more from their start, and the end of the recording replaces all of it with the careful version. Slower devices look less often, and very slow ones not at all. */
let ahead = null;
const RATE = 16000, LONG = 10, KEEP = 3;
function look() {
  const a = ahead, began = performance.now(); if (!a || a.slow > 1 || waiting > 1 || began < a.due || a.n - a.seen < RATE / 4) return;
  const pcm = new Float32Array(a.n); let at = 0; for (const p of a.parts) { pcm.set(p, at); at += p.length; }
  const r = listen(a.about); r.push(pcm); const words = r.words(), took = performance.now() - began; a.seen = a.n; a.due = performance.now() + Math.max(250, took * 1.5); a.slow = took > 1500 ? a.slow + 1 : 0;
  const open = join(words); postMessage({ type: "heard", text: [a.sure, open].filter(Boolean).join(" ") });
  // A long recording is cut at its widest pause, so that a look stays short.
  const end = a.n / RATE; if (end < LONG) return;
  let cut = 0, gap = -1; for (let i = 1; i < words.length && words[i].start < end - KEEP; i++) { const g = words[i].start - words[i - 1].end; if (!words[i].join && g >= gap) { gap = g; cut = i; } }
  if (cut) a.sure = [a.sure, join(words.slice(0, cut))].filter(Boolean).join(" "); else if (words.length) return;
  const from = Math.floor((cut ? (words[cut - 1].end + words[cut].start) / 2 : end - KEEP) * RATE), rest = pcm.slice(from); a.parts = [rest]; a.n = a.seen = rest.length;
}
const jobs = {
  download,
  wake: async () => { listen ??= await engine(await program(), await file(MODEL), await file(VAD)); },
  start: ({ about }) => { now = listen(about); ahead = { about, parts: [], n: 0, seen: 0, sure: "", due: 0, slow: 0 }; },
  audio: ({ pcm }) => { if (!now || !pcm) return; now.push(pcm); ahead.parts.push(pcm); ahead.n += pcm.length; look(); },
  end: () => { const text = now?.end() ?? ""; now = ahead = null; postMessage({ type: "text", text }); },
};
// One after the other: what is said while the model wakes up waits for it.
let line = Promise.resolve();
onmessage = ({ data }) => {
  if (data.home) ({ home, store } = data);
  waiting++; line = line.then(() => jobs[data.type](data)).catch((e) => { now = ahead = null; postMessage({ type: "failed", missing: !!e?.missing, full: e?.name === "QuotaExceededError", text: String(e?.message ?? e) }); }).finally(() => { waiting--; });
};
