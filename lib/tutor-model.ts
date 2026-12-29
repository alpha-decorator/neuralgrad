/** The language model of the tutor. There is no smaller one, because it gave wrong answers. */
export type Model = { id: string; /** The download in MB. */ size: number };
export const model: Model = { id: "NeuralGrad-1.7B", size: 916 };
/** Where the files are: our public account at Hugging Face, which costs nothing. `chat-test/trim.mjs` makes them. For a model that isn’t there yet, “/models/” takes them from this computer (npm run chat-test). */
export const home = "https://huggingface.co/neuralgrad/";

/** What the browser tells about the device. Unknown values (Firefox and Safari hide some) stay undefined. */
export type Device = { phone: boolean; memory?: number; buffer: number; slow: boolean; free?: number };
export type Risk = "light" | "space" | "";
/** A warning, never a ban: browsers are often wrong about a device, and the learner may try it anyway (the user asked for this). */
export function risk(d: Device): Risk {
  if (d.phone || d.slow || (d.memory ?? 8) < 6 || d.buffer < 512) return "light";
  return d.free !== undefined && d.free < model.size * 1.05 ? "space" : "";
}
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

type Gpu = { requestAdapter(o?: object): Promise<{ limits: { maxBufferSize: number }; features: { has(f: string): boolean }; info?: { isFallbackAdapter?: boolean } } | null> };
/** null: this browser can’t run a language model at all. */
export async function pick(/** MB that are here already. */ have = 0): Promise<Risk | null> {
  const nav = navigator as Navigator & { gpu?: Gpu; deviceMemory?: number; userAgentData?: { mobile: boolean }; brave?: unknown };
  // Some laptops answer only for one of their two graphics chips.
  let gpu = null; for (const powerPreference of ["high-performance", undefined, "low-power"]) { gpu = await nav.gpu?.requestAdapter({ powerPreference }).catch(() => null); if (gpu?.features.has("shader-f16")) break; }
  if (!gpu?.features.has("shader-f16")) return null;
  await tidy().catch(() => {});
  const space = await navigator.storage?.estimate?.().catch(() => undefined);
  // Brave makes the size of the memory up, to protect its users.
  // An iPad says that it is a Mac, but a Mac has no touch screen.
  const phone = nav.userAgentData?.mobile ?? (/Android|iPhone|iPad|Mobile/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
  return risk({ phone, memory: nav.brave ? undefined : nav.deviceMemory, buffer: gpu.limits.maxBufferSize / 2 ** 20, slow: !!gpu.info?.isFallbackAdapter, free: space?.quota ? (space.quota - (space.usage ?? 0)) / 1e6 + have : undefined });
}
