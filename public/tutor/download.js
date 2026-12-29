// Downloads the model in small parts and saves each one, so that a broken connection or a closed tab costs almost nothing.
// The finished files go where WebLLM looks for them. Parts wait in a cache of their own.
const PART = 4 * 2 ** 20, FILES = 3, PARTS = "tutor-parts", QUIET = 20_000;
const sleep = (ms) => new Promise((r) => { const go = () => { clearTimeout(t); removeEventListener("online", go); r(); }, t = setTimeout(go, ms); addEventListener("online", go); });
/** Trying again can't help. */
class Final extends Error {}

/** `say` hears { got, all } in bytes, and { stuck } when no file moves. */
export async function download(at, say) {
  const kept = await caches.open(PARTS), saved = new Set((await kept.keys()).map((r) => r.url));
  const into = { model: await caches.open("webllm/model"), config: await caches.open("webllm/config"), wasm: await caches.open("webllm/wasm") };
  const url = (name) => new URL(name, at).href, got = new Map();
  let all = 0, last = 0, busy = 0, waiting = 0, stuck = false;
  const sum = () => [...got.values()].reduce((a, b) => a + b, 0);
  const tell = (now = false) => { if (all && (now || performance.now() - last > 150)) { last = performance.now(); say({ got: Math.min(all, sum()), all }); } };
  const hold = (by) => { waiting += by; const is = waiting > 0 && waiting >= busy; if (is !== stuck) { stuck = is; say({ stuck: is }); } };

  /** Repeats `work` until it succeeds. The pauses grow, but the internet coming back ends them at once. */
  async function again(work) {
    let tries = 0, out = false;
    // It counts as stuck until something really arrives, or the message would flicker with every try.
    const moved = () => { tries = 0; if (out) { out = false; hold(-1); } };
    for (;;) {
      const stop = new AbortController(); let timer = 0;
      const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), QUIET); };
      try { alive(); const x = await work(stop.signal, () => { alive(); moved(); }); moved(); return x; }
      catch (e) {
        if (e instanceof Final || e?.name === "QuotaExceededError") throw e;
        if (!out) { out = true; hold(1); } await sleep(Math.min(30_000, 1000 * 2 ** tries++));
      } finally { clearTimeout(timer); }
    }
  }
  /** The answer of the server, if it is really the file. A hotel's login page, for example, is not. */
  async function get(name, signal, from = 0) {
    const r = await fetch(url(name), { signal, cache: "no-store", headers: from ? { Range: `bytes=${from}-` } : {} });
    if (!r.ok && r.status >= 400 && r.status < 500 && ![408, 416, 425, 429].includes(r.status)) throw new Final(`${name}: ${r.status}`);
    if (!r.ok || /text\/html/.test(r.headers.get("content-type") ?? "")) throw new Error(`${name}: ${r.status}`);
    return r;
  }
  const small = async (name, cache, good) => {
    const old = await cache.match(url(name)); if (old) return new Uint8Array(await old.arrayBuffer());
    return again(async (signal) => {
      const r = await get(name, signal), b = new Uint8Array(await r.arrayBuffer()); if (!good(b)) throw new Error(`${name} is broken`);
      await cache.put(url(name), new Response(b, { headers: { "Content-Type": r.headers.get("content-type") ?? "application/octet-stream" } })); return b;
    });
  };
  const json = (b) => { try { JSON.parse(new TextDecoder().decode(b)); return true; } catch { return false; } };

  async function large(name, size) {
    if (await into.model.match(url(name))) { got.set(name, size); return tell(); }
    const key = (n) => `${url(name)}?part=${n}`, count = Math.ceil(size / PART);
    let done = 0; while (done < count && saved.has(key(done))) done++;
    let rest = [], held = 0; // What has arrived since the last checkpoint. It survives a broken connection, too.
    const here = () => Math.min(size, done * PART) + held; got.set(name, here()); tell();
    const save = async () => { await kept.put(key(done), new Response(new Blob(rest))); done++; rest = []; held = 0; };
    await again(async (signal, moved) => {
      if (here() < size) {
        const from = here(), r = await get(name, signal, from), length = Number(r.headers.get("content-length")) || 0;
        // Some servers ignore the range and send all of it, so the known part is skipped.
        let skip = r.status === 206 ? 0 : from; if (length && length !== size - from + skip) throw new Error(`${name} has another size`);
        for (const body = r.body.getReader(); ;) {
          const { done: end, value } = await body.read(); if (end) break;
          moved(); let v = value; if (skip) { const n = Math.min(skip, v.length); skip -= n; v = v.subarray(n); }
          while (v.length) {
            const n = Math.min(v.length, Math.min(PART, size - done * PART) - held); if (n <= 0) throw new Error(`${name} is too long`);
            rest.push(v.slice(0, n)); held += n; v = v.subarray(n);
            if (held === Math.min(PART, size - done * PART)) await save();
          }
          got.set(name, here()); tell();
        }
        if (here() < size) throw new Error(`${name} ended early`);
      }
      const blobs = []; for (let n = 0; n < count; n++) blobs.push(await (await kept.match(key(n)))?.blob());
      const file = new Blob(blobs.filter(Boolean));
      if (file.size !== size) { for (let n = 0; n < count; n++) await kept.delete(key(n)); done = held = 0; rest = []; got.set(name, 0); throw new Error(`${name} lost a part`); }
      await into.model.put(url(name), new Response(file, { headers: { "Content-Type": "application/octet-stream" } }));
      for (let n = 0; n < count; n++) await kept.delete(key(n));
    });
  }

  busy = 1;
  const list = JSON.parse(new TextDecoder().decode(await small("tensor-cache.json", into.model, json))).records;
  let extra = (await small("mlc-chat-config.json", into.config, json)).length;
  extra += (await small("tokenizer.json", into.model, json)).length;
  extra += (await small("lib.wasm", into.wasm, (b) => b[0] === 0 && b[1] === 97 && b[2] === 115 && b[3] === 109)).length;
  got.set("", extra); const sizes = new Map(list.map((r) => [r.dataPath, r.nbytes])); all = extra + [...sizes.values()].reduce((a, b) => a + b, 0);
  // First count what is here already, so that the number doesn't climb from 0 again.
  for (const [name, size] of sizes) { if (await into.model.match(url(name))) got.set(name, size); else { let n = 0; while (n * PART < size && saved.has(`${url(name)}?part=${n}`)) n++; got.set(name, Math.min(size, n * PART)); } }
  tell(true);
  const queue = [...sizes]; busy = Math.min(FILES, queue.length); let broken = null;
  await Promise.all(Array.from({ length: busy }, async () => { try { for (let f; !broken && (f = queue.shift());) await large(...f); } catch (e) { broken ??= e; } busy--; hold(0); }));
  if (broken) throw broken;
  tell(true); await caches.delete(PARTS);
}
