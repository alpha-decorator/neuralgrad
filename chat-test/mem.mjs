import { readFileSync } from "node:fs";
// The data of a program as it stands in memory, with the place in the file of every byte.
export function memory(w) {
  let p = 8; const u = () => { let r = 0, s = 0, b; do { b = w[p++]; r += (b & 127) * 2 ** s; s += 7; } while (b & 128); return r; };
  const segs = [];
  while (p < w.length) { const id = w[p++], n = u(), end = p + n; if (id === 11) { const c = u(); for (let i = 0; i < c; i++) { const kind = u(); let at = -1; if (kind !== 1) { if (kind === 2) u(); if (w[p++] !== 0x41) throw new Error("offset"); let r = 0, s = 0, b; do { b = w[p++]; r |= (b & 127) << s; s += 7; } while (b & 128); at = r; if (w[p++] !== 0x0b) throw new Error("end"); } const len = u(); segs.push([at, p, len]); p += len; } } p = end; }
  const top = Math.max(...segs.map(([a, , l]) => a + l)), m = Buffer.alloc(top + 64), where = new Int32Array(top + 64).fill(-1);
  for (const [a, f, l] of segs) if (a >= 0) { w.copy(m, a, f, f + l); for (let i = 0; i < l; i++) where[a + i] = f + i; }
  return { m, where, segs };
}
if (process.argv[1].endsWith("mem.mjs")) for (const [f, V] of [["other.wasm", 151936], ["Qwen3.5-0.8B/lib.wasm", 248320], ["Qwen3.5-2B/lib.wasm", 248320]]) {
  const { m, where, segs } = memory(readFileSync(process.argv[2] + "/" + f)); console.log("==", f, segs.length, "pieces");
  for (const [n, x] of Object.entries({ V, "2V": 2 * V, "4V": 4 * V, "8V": 8 * V, "V*h/8 or 128V": 128 * V })) for (const bytes of [8, 4]) {
    const b = Buffer.alloc(bytes); bytes === 8 ? b.writeBigInt64LE(BigInt(x)) : b.writeInt32LE(x); const hits = [];
    for (let i = m.indexOf(b); i >= 0; i = m.indexOf(b, i + 1)) hits.push(i);
    if (bytes === 4) { console.log(n, "as 32 bit:", hits.length); continue; }
    console.log(n, x, "int64:", hits.length); for (const i of hits.slice(0, 14)) { const o = []; for (let k = -5; k <= 4; k++) { const v = m.readBigInt64LE(i + k * 8); o.push(v > 10n ** 12n || v < -(10n ** 12n) ? "~" : v); } console.log("    ", i, "file", where[i], where[i + 1], where[i + 2], "|", o.join(" ")); }
  }
}
