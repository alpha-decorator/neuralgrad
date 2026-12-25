import { random } from "./stats";

// Small, readable versions of the classic algorithms, run live in the browser on simulated data.
export type R = { x: number; y: number };
export type C = { x: number; y: number; k: 0 | 1 };

/* Regression: plots of land. x is 0..1 for 500 to 3,000 sq ft, y the price in $1,000s. Small plots are cheap,
   prices climb once there is room for a house, then level off. */
const wave = (x: number) => 60 + 40 * x + 230 / (1 + Math.exp(-13 * (x - 0.45)));
const draw = (seed: number, n: number): R[] => {
  const r = random(seed);
  return Array.from({ length: n }, (_, i) => { const x = (i + r.u()) / n; return { x, y: wave(x) + 17 * r.normal() }; });
};
export const seenR = draw(31, 26), newR = draw(77, 40);

type F = (x: number) => number;
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / (v.length || 1);

export function poly(pts: R[], degree: number): F {
  const n = degree + 1, row = (x: number) => Array.from({ length: n }, (_, i) => (2 * x - 1) ** i);
  const M = Array.from({ length: n }, () => Array(n + 1).fill(0) as number[]);
  for (const p of pts) { const f = row(p.x); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += f[i] * f[j]; M[i][n] += f[i] * p.y; } }
  for (let i = 0; i < n; i++) {
    let r = i;
    for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[r][i])) r = j;
    [M[i], M[r]] = [M[r], M[i]];
    for (let j = 0; j < n; j++) if (j !== i) { const q = M[j][i] / M[i][i]; for (let k = i; k <= n; k++) M[j][k] -= q * M[i][k]; }
  }
  const w = M.map((q, i) => q[n] / q[i]);
  return (x) => row(x).reduce((s, f, i) => s + f * w[i], 0);
}
export const nearR = (pts: R[], k: number): F => (x) => mean([...pts].sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).slice(0, k).map((p) => p.y));
export function treeR(pts: R[], depth: number): F {
  const m = mean(pts.map((p) => p.y));
  if (!depth || pts.length < 2) return () => m;
  const s = [...pts].sort((a, b) => a.x - b.x), sq = (v: R[]) => { const q = mean(v.map((p) => p.y)); return v.reduce((t, p) => t + (p.y - q) ** 2, 0); };
  let at = 1, best = Infinity;
  for (let i = 1; i < s.length; i++) { const e = sq(s.slice(0, i)) + sq(s.slice(i)); if (e < best) { best = e; at = i; } }
  const cut = (s[at - 1].x + s[at].x) / 2, l = treeR(s.slice(0, at), depth - 1), r = treeR(s.slice(at), depth - 1);
  return (x) => (x < cut ? l(x) : r(x));
}
export const missR = (f: F, pts: R[]) => mean(pts.map((p) => Math.abs(p.y - f(p.x))));

/* Classification: two inputs, two kinds. x and y are 0..1. A positive score means kind 1. */
const moons = (seed: number, n: number): C[] => {
  const r = random(seed);
  return Array.from({ length: n }, (_, i) => {
    const k = (i % 2) as 0 | 1, a = Math.PI * r.u(), s = 0.055;
    const [x, y] = k ? [0.62 - 0.27 * Math.cos(a), 0.56 - 0.33 * Math.sin(a)] : [0.38 + 0.27 * Math.cos(a), 0.46 + 0.33 * Math.sin(a)];
    return { x: x + s * r.normal(), y: y + s * r.normal(), k };
  });
};
export const seenC = moons(9, 70), newC = moons(58, 120);

type G = (x: number, y: number) => number;
export function logistic(pts: C[]): G {
  const w = [0, 0, 0];
  for (let n = 0; n < 1500; n++) {
    const g = [0, 0, 0];
    for (const p of pts) { const f = [1, 2 * p.x - 1, 2 * p.y - 1], q = 1 / (1 + Math.exp(-(w[0] + w[1] * f[1] + w[2] * f[2]))) - p.k; for (let i = 0; i < 3; i++) g[i] += q * f[i]; }
    for (let i = 0; i < 3; i++) w[i] -= (2 * g[i]) / pts.length;
  }
  return (x, y) => w[0] + w[1] * (2 * x - 1) + w[2] * (2 * y - 1);
}
export const nearC = (pts: C[], k: number): G => (x, y) =>
  mean(pts.map((p) => ({ d: (p.x - x) ** 2 + (p.y - y) ** 2, k: p.k })).sort((a, b) => a.d - b.d).slice(0, k).map((p) => p.k)) - 0.5;
export function treeC(pts: C[], depth: number): G {
  const q = mean(pts.map((p) => p.k));
  if (!depth || q === 0 || q === 1) return () => q - 0.5;
  const gini = (v: C[]) => { const m = mean(v.map((p) => p.k)); return v.length * m * (1 - m); };
  let best = Infinity, on: "x" | "y" = "x", cut = 0;
  for (const a of ["x", "y"] as const) {
    const s = [...pts].sort((p, r) => p[a] - r[a]);
    for (let i = 1; i < s.length; i++) { const e = gini(s.slice(0, i)) + gini(s.slice(i)); if (e < best) { best = e; on = a; cut = (s[i - 1][a] + s[i][a]) / 2; } }
  }
  const l = treeC(pts.filter((p) => p[on] < cut), depth - 1), r = treeC(pts.filter((p) => p[on] >= cut), depth - 1);
  return (x, y) => ((on === "x" ? x : y) < cut ? l(x, y) : r(x, y));
}
/** Support vector machine with a radial kernel, trained by coordinate ascent. */
export function svm(pts: C[], bend: number): G {
  const K = (a: { x: number; y: number }, b: { x: number; y: number }) => 1 + Math.exp(-bend * ((a.x - b.x) ** 2 + (a.y - b.y) ** 2));
  const t = pts.map((p) => (p.k ? 1 : -1)), a = pts.map(() => 0), M = pts.map((p) => pts.map((q) => K(p, q)));
  for (let n = 0; n < 120; n++) pts.forEach((_, i) => {
    let f = 0; for (let j = 0; j < pts.length; j++) f += a[j] * t[j] * M[i][j];
    a[i] = Math.min(10, Math.max(0, a[i] + (1 - t[i] * f) / M[i][i]));
  });
  return (x, y) => pts.reduce((s, p, i) => (a[i] ? s + a[i] * t[i] * K(p, { x, y }) : s), 0);
}
export const rightC = (g: G, pts: C[]) => pts.filter((p) => (g(p.x, p.y) > 0 ? 1 : 0) === p.k).length / pts.length;
