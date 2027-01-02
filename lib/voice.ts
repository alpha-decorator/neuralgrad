/** Speech to text for the tutor: TinyASR runs in the learner’s browser (public/voice/), on phones, too. It writes the question into the field, and the learner sends it.
 *  It can’t speak: TinyASR only listens. */
import { home as ours } from "./tutor-model";
import { openTopic } from "./screen";

/** `chat-test/voice-card.md` is its page at Hugging Face. Cloudflare takes no file above 25 MiB. New files need a new name here and a new `STORE`. */
const home = `${ours}TinyASR/resolve/main/`, STORE = "voice-10", HERE = "voice-here", REST = 5 * 60_000, LONGEST = 90_000;
/** The download in MB. */
export const SIZE = 35;
/** ask: it isn’t here, and this connection costs money or saves data, so the learner decides. load: only the download runs, without a recording. hear: the microphone is on. write: the text is on its way. */
export type Voice = { can: boolean; phase: "idle" | "ask" | "load" | "hear" | "write"; /** How much of the download is here, from 0 to 1. */ at: number; stuck: boolean; here: boolean; trouble: string; /** What was understood so far. It can still change. */ heard: string };
const first: Voice = { can: false, phase: "idle", at: 0, stuck: false, here: false, trouble: "", heard: "" };
let now = first, worker: Worker | null = null, mic: { stream: MediaStream; air: AudioContext; ear: AnalyserNode } | null = null, take: (text: string) => void = () => {}, turn = 0, rest = 0, longest = 0;
const all = new Set<() => void>(), put = (next: Partial<Voice>) => { now = { ...now, ...next }; all.forEach((f) => f()); };
/** The sound of the open microphone, for the wave. */
export const sound = () => mic?.ear ?? null;
export const read = () => now, readFirst = () => first;
export const watch = (f: () => void) => { all.add(f); if (!now.can) look(); return () => { all.delete(f); }; };
const note = (is: boolean) => { try { if (is) localStorage.setItem(HERE, STORE); else localStorage.removeItem(HERE); } catch {} };

function look() {
  const can = !!navigator.mediaDevices?.getUserMedia && "AudioWorkletNode" in window && "DecompressionStream" in window && "caches" in window && !!navigator.locks; if (!can) return;
  let here = false; try { here = localStorage.getItem(HERE) === STORE; } catch {}
  queueMicrotask(() => put({ can, here }));
}
function send(m: object, move: Transferable[] = []) {
  if (!worker) {
    worker = new Worker("/voice/worker.js", { type: "module" });
    worker.onmessage = ({ data }) => hear(data); worker.onerror = () => hear({ type: "failed", text: "the worker stopped" });
    worker.postMessage({ type: "audio", home, store: STORE });
  }
  worker.postMessage(m, move);
}
function drop() { clearTimeout(rest); worker?.terminate(); worker = null; }
function hear(m: { type: string; at?: number; text?: string; missing?: boolean; full?: boolean }) {
  if (m.type === "progress") put({ at: m.at!, stuck: false });
  else if (m.type === "stuck") put({ stuck: true });
  else if (m.type === "here") { note(true); if (now.phase === "load") { drop(); put({ phase: "idle", trouble: "The microphone is ready. Tap it and ask." }); } put({ here: true, at: 1, stuck: false }); }
  else if (m.type === "heard") { if (now.phase === "hear" || now.phase === "write") put({ heard: m.text! }); }
  else if (m.type === "text") {
    // It needs more than 100 MB of memory, so it goes when nobody speaks for some minutes.
    rest = window.setTimeout(drop, REST); const text = m.text || now.heard; put({ phase: "idle", heard: "", trouble: text ? "" : "Nothing was heard. Speak a little louder, or check which microphone the browser uses." }); if (text) take(text);
  } else if (m.type === "failed") {
    console.warn("Voice:", m.text); if (now.heard) { take(now.heard); put({ heard: "" }); } const loads = !now.here; off(); drop(); if (m.missing) note(false);
    put(m.missing ? { phase: "idle", here: false, at: 0, stuck: false, trouble: "The browser has deleted a part of the microphone. Tap it to load it again." } : { phase: "idle", stuck: false, trouble: m.full ? "The browser has no room for the download. Free some space first." : loads ? "The download stopped. Tap the microphone to go on." : "That didn’t work. Tap the microphone to try again." });
  }
}
const off = () => { clearTimeout(longest); turn++; mic?.stream.getTracks().forEach((t) => t.stop()); void mic?.air.close(); mic = null; };

/** Mobile data, or a browser that saves data. Only some browsers tell. */
const dear = () => { const c = (navigator as Navigator & { connection?: { saveData?: boolean; type?: string } }).connection; return !!c?.saveData || c?.type === "cellular"; };

/** Words that may come up. They help with names that no dictionary has. The libraries only belong to the code lessons, because in math “the number pi” is not NumPy. */
function words() {
  const t = openTopic(), list = [...t?.querySelectorAll("h2, h3:not(.plain), .terms dt") ?? []].map((e) => (e.querySelector(".katex") ? "" : e.textContent ?? "").replace(/^[\d.]+\s*/, "").replace(/\s+/g, " ").trim());
  return [...new Set([...(/^\/(python|numpy|pandas|matplotlib)\//.test(location.pathname) ? ["NumPy", "Pandas", "Matplotlib", "Python"] : []), ...list])].filter(Boolean).join(", ").slice(0, 700);
}

/** A tap on the microphone: listens, or ends the recording. The first time, the model is downloaded meanwhile (the user asked for this: no question before it), and what was said waits for it in the worker. `done` gets the text, and `level` how loud it is (0 to 1). */
export async function tap(done: (text: string) => void, level: (v: number) => void) {
  if (now.phase === "hear") return finish();
  if (now.phase === "write" || now.phase === "load") return;
  if (!now.here && dear()) return put({ phase: now.phase === "ask" ? "idle" : "ask", trouble: "" });
  clearTimeout(rest); take = done; const mine = ++turn; put({ phase: "hear", trouble: "", heard: "" });
  // Made before any wait, because Safari allows sound only directly after a tap.
  const air = new AudioContext(); let stream: MediaStream | undefined;
  try {
    // TinyASR learned from plain recordings, so the browser only evens out the loudness.
    stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
    await air.audioWorklet.addModule("/voice/mic.js"); if (air.state === "suspended") await air.resume();
    if (mine !== turn) throw new Error("stopped");
    const ear = air.createAnalyser(), source = air.createMediaStreamSource(stream); ear.fftSize = 1024; ear.smoothingTimeConstant = 0.35; ear.minDecibels = -90; ear.maxDecibels = -12; source.connect(ear); mic = { stream, air, ear };
    if (!now.here) { void navigator.storage?.persist?.(); send({ type: "download" }); }
    send({ type: "wake" }); send({ type: "start", about: words() });
    const node = new AudioWorkletNode(air, "mic"); source.connect(node);
    node.port.onmessage = ({ data }: { data: Float32Array<ArrayBuffer> }) => {
      if (mine !== turn) return;
      let sum = 0; for (const v of data) sum += v * v; level(Math.min(1, Math.sqrt(sum / data.length) * 9)); send({ type: "audio", pcm: data }, [data.buffer]);
    };
    // The microphone was unplugged, or the system took it away.
    stream.getTracks()[0].onended = () => { if (mine === turn) finish(); };
    longest = window.setTimeout(finish, LONGEST);
  } catch (e) {
    stream?.getTracks().forEach((t) => t.stop()); void air.close(); if (mine !== turn) return;
    const name = (e as Error).name; off(); put({ phase: "idle", trouble: name === "NotAllowedError" ? "The browser blocks the microphone. Allow it in the settings of this site, then tap again." : name === "NotFoundError" ? "No microphone was found." : name === "NotReadableError" ? "Another program uses the microphone." : "The microphone didn’t start. Tap it to try again." });
  }
}
/** Ends the recording and writes down what was said. */
export function finish() { if (now.phase !== "hear") return; if (!mic) { off(); return put({ phase: "idle" }); } off(); put({ phase: "write" }); send({ type: "end" }); }
/** Forgets the recording, for example when the tutor is closed. The first download goes on. */
export function quit() { if (now.phase === "hear") { const loads = !!worker && !now.here; off(); drop(); put({ phase: "idle", heard: "" }); if (loads) load(); } else if (now.phase === "ask" || now.trouble) put({ phase: now.phase === "ask" ? "idle" : now.phase, trouble: "" }); }
export function load() { void navigator.storage?.persist?.(); put({ phase: "load", stuck: false, trouble: "" }); send({ type: "download" }); }
/** What has arrived stays, and the next download goes on from there. */
export function pause() { drop(); put({ phase: "idle", stuck: false, heard: "" }); }
export const dismiss = () => put({ phase: now.phase === "ask" ? "idle" : now.phase, trouble: "" });
export async function remove() { off(); drop(); note(false); put({ phase: "idle", here: false, at: 0, stuck: false, trouble: "" }); await caches.delete(STORE); }
