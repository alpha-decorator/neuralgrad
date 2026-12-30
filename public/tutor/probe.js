// How fast this device could run the tutor, measured in about a second and before any download.
// A language model spends its time reading all its weights once for each token, so this does the same: it multiplies weights of 4 bits with a vector.
// `gb` is the number of gigabytes of weights that the graphics chip gets through in a second.
const MB = 64, ROWS = MB * 1024; // A row has 2048 weights, which are 1024 bytes.
const FILL = `@group(0) @binding(0) var<storage, read_write> w: array<vec4<u32>>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3<u32>) {
  for (var j = 0u; j < 64u; j++) { let i = g.x * 64u + j; w[i] = vec4<u32>(i, i + 7u, i + 13u, i + 29u) * vec4<u32>(2654435761u, 2246822519u, 3266489917u, 668265263u); }
}`;
const WORK = `enable f16;
@group(0) @binding(0) var<storage, read> w: array<vec4<u32>>;
@group(0) @binding(1) var<storage, read> x: array<vec4<f16>>;
@group(0) @binding(2) var<storage, read_write> y: array<f32>;
fn four(v: u32) -> vec4<f16> { return vec4<f16>((vec4<u32>(v) >> vec4<u32>(0u, 4u, 8u, 12u)) & vec4<u32>(15u)) - vec4<f16>(8.0h); }
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3<u32>) {
  var s = 0.0h;
  for (var j = 0u; j < 64u; j++) {
    let v = w[g.x * 64u + j];
    for (var k = 0u; k < 4u; k++) { let at = (j * 4u + k) * 2u; s += dot(four(v[k]), x[at]) + dot(four(v[k] >> 16u), x[at + 1u]); }
  }
  y[g.x] = f32(s);
}`;
async function probe(powerPreference = "high-performance") { // The same chip that WebLLM asks for.
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference });
  if (!adapter?.features.has("shader-f16")) return { gb: 0, why: "none" };
  const device = await adapter.requestDevice({ requiredFeatures: ["shader-f16"] }), use = GPUBufferUsage, made = [];
  const buffer = (size, usage) => { const b = device.createBuffer({ size, usage }); made.push(b); return b; };
  let lost = false; void device.lost.then(() => { lost = true; });
  const w = buffer(MB * 2 ** 20, use.STORAGE), x = buffer(4096, use.STORAGE | use.COPY_DST), y = buffer(ROWS * 4, use.STORAGE);
  device.queue.writeBuffer(x, 0, new Uint16Array(2048).fill(0x2e66)); // 0.1 in 16 bits
  const make = async (code, list) => { const pipeline = await device.createComputePipelineAsync({ layout: "auto", compute: { module: device.createShaderModule({ code }), entryPoint: "main" } }); return { pipeline, group: device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: list.map((b, binding) => ({ binding, resource: { buffer: b } })) }) }; };
  const fill = await make(FILL, [w]), work = await make(WORK, [w, x, y]);
  const go = async (job, times) => {
    const e = device.createCommandEncoder();
    for (let i = 0; i < times; i++) { const p = e.beginComputePass(); p.setPipeline(job.pipeline); p.setBindGroup(0, job.group); p.dispatchWorkgroups(ROWS / 64); p.end(); }
    const t = performance.now(); device.queue.submit([e.finish()]); await device.queue.onSubmittedWorkDone(); return performance.now() - t;
  };
  await go(fill, 1);
  // A chip that was asleep needs a moment to reach its speed. The best round counts, so other programs don't make a good computer look weak.
  let times = 1, best = 0; const all = [], end = performance.now() + 1100;
  while (performance.now() < end && !lost) { const ms = await go(work, times), gb = (times * MB * 2 ** 20) / 1e9 / (ms / 1000); all.push(Math.round(gb)); best = Math.max(best, gb); if (ms < 40 && times < 256) times *= 2; }
  made.forEach((b) => b.destroy()); device.destroy();
  return lost && !best ? { gb: 0, why: "lost" } : { gb: Math.round(best * 10) / 10, all, chip: `${adapter.info?.vendor ?? ""} ${adapter.info?.architecture ?? ""}`.trim() };
}
onmessage = async ({ data }) => { try { postMessage(await probe(data?.chip)); } catch (e) { postMessage({ gb: 0, why: String(e?.message ?? e) }); } };
