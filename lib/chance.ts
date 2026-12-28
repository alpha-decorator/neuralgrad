/* The exact numbers behind the interactives and diagrams of Probability. */

/** Ways to get n choose k. */
export const choose = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
export const binomial = (n: number, p: number, k: number) => choose(n, k) * p ** k * (1 - p) ** (n - k);
/** The density of a normal distribution. */
export const bell = (x: number, m = 0, s = 1) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));
/** Its area up to z (Abramowitz and Stegun, 26.2.17; the error is below 0.0000001). */
export function phi(z: number): number {
  if (z < 0) return 1 - phi(-z);
  const t = 1 / (1 + 0.2316419 * z);
  return 1 - bell(z) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
}
/** The chances for the sum of n dice, from n to 6n. */
export function dice(n: number) {
  let p = [1];
  for (let i = 0; i < n; i++) { const q = Array<number>(p.length + 5).fill(0); p.forEach((v, k) => { for (let d = 0; d < 6; d++) q[k + d] += v / 6; }); p = q; }
  return p.map((v, k) => ({ sum: k + n, p: v }));
}
/** The milk cart is between 0 and 30 minutes late, and early is more likely: density and CDF. */
export const late = (t: number) => (t < 0 || t > 30 ? 0 : (30 - t) / 450), lateBy = (t: number) => (t <= 0 ? 0 : t >= 30 ? 1 : 1 - (30 - t) ** 2 / 900);
/** Teas (1 or 2) and samosas (0, 1 or 2) of one guest: rows are teas. */
export const table = [[0.3, 0.25, 0.05], [0.05, 0.15, 0.2]];
/** Bits. */
export const entropy = (p: number[]) => -p.reduce((s, v) => s + (v ? v * Math.log2(v) : 0), 0), cross = (p: number[], q: number[]) => -p.reduce((s, v, i) => s + (v ? v * Math.log2(q[i]) : 0), 0);
