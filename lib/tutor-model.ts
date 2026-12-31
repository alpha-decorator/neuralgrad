/** The language models of the tutor that run on the learner’s computer, as the chat and the account page list them. There is no smaller one, because it gave wrong answers. */
export type Model = { id: string; name: string; /** The download in MB. */ size: number };
export const models: Model[] = [{ id: "NeuralGrad-1.7B", name: "NeuralGrad 1.7B", size: 916 }];
/** The one that answers. Before a second one is listed, this has to become a choice: `tidy` deletes every other model, and lib/tutor.ts remembers only one download. */
export const model = models[0];
/** Where the files are: our public account at Hugging Face, which costs nothing. `chat-test/trim.mjs` makes them. For a model that isn’t there yet, “/models/” takes them from this computer (npm run chat-test). */
export const home = "https://huggingface.co/neuralgrad/";

/** Why this device doesn’t get the tutor. gpu: the browser can’t run a model at all. memory and slow: known before the download. lag and crash: it was tried here, and was too much. */
export type No = "gpu" | "memory" | "slow" | "lag" | "crash";
/** The tutor is only for devices that run it smoothly (the user asked for this, after it froze a phone). What a browser says about a device is often wrong, so its speed is measured (public/tutor/probe.js), in gigabytes of weights per second.
 *  Measured with the real model: 195 on an RTX 5060 (first word after 1.4 seconds, then 42 tokens a second), 11 on an Intel UHD (119 seconds, 2.7 tokens). Between them, 30 is an estimated 25 seconds and 7 tokens (the user chose 30, so that more laptops get the tutor; 40 would be about 15 seconds and 9 tokens). */
export const FAST = 30;
const FIT = "tutor-fit";
type Fit = { gb: number; bad?: No };
const known = (): Fit | null => { try { return JSON.parse(localStorage.getItem(FIT) ?? "null"); } catch { return null; } };
const keep = (f: Fit | null) => { try { if (f) localStorage.setItem(FIT, JSON.stringify(f)); else localStorage.removeItem(FIT); } catch {} };
/** The model was too much for this device while it ran. */
export const refuse = (bad: No) => keep({ gb: known()?.gb ?? 0, bad });
/** The next look measures again. */
export const forget = () => keep(null);
let probing: Promise<number> | null = null;
/** 0: the test didn’t run, which says nothing about the speed. */
const measure = () => (probing ??= new Promise<number>((done) => {
  const w = new Worker("/tutor/probe.js"), end = (gb: number) => { clearTimeout(late); w.terminate(); probing = null; done(gb); };
  // A device that hangs in a test of one second would hang in the model, too.
  const late = setTimeout(() => end(1), 20_000);
  w.onmessage = ({ data }) => end(data.gb); w.onerror = () => end(0); w.postMessage({});
}));

/** Other models in the browser, from earlier versions of the tutor, give their space back. */
async function tidy() {
  const mine = new URL(`${home}${model.id}/`, location.origin).href;
  for (const name of ["webllm/model", "webllm/config", "webllm/wasm"]) if (await caches.has(name)) { const c = await caches.open(name); for (const r of await c.keys()) if (!r.url.startsWith(mine)) await c.delete(r); }
}

/** Deletes everything that a download has saved: the parts, and the files that are finished. */
export async function discard() {
  const mine = new URL(`${home}${model.id}/`, location.origin).href;
  await caches.delete("tutor-parts");
  for (const name of ["webllm/model", "webllm/config", "webllm/wasm"]) if (await caches.has(name)) { const c = await caches.open(name); for (const r of await c.keys()) if (r.url.startsWith(mine)) await c.delete(r); }
}

/** Looks at the device before the download, and before the model wakes up. `no` is a refusal. `space` is only a warning, because browsers are often wrong about it. */
export async function pick(/** MB that are here already. */ have = 0): Promise<{ no?: No; space?: boolean }> {
  const nav = navigator as Navigator & { gpu?: unknown; deviceMemory?: number; brave?: unknown };
  if (!nav.gpu) return { no: "gpu" };
  await tidy().catch(() => {});
  // Brave makes the size of the memory up, to protect its users. Firefox and Safari don’t tell it.
  if (!nav.brave && (nav.deviceMemory ?? 8) <= 4) return { no: "memory" };
  let fit = known(); if (!fit) { const gb = await measure(); if (!gb) return { no: "gpu" }; keep((fit = { gb })); }
  if (fit.bad || fit.gb < FAST) return { no: fit.bad ?? "slow" };
  const s = await navigator.storage?.estimate?.().catch(() => undefined);
  return { space: !!s?.quota && (s.quota - (s.usage ?? 0)) / 1e6 + have < model.size * 1.05 };
}
