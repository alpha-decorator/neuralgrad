export type Pt = { x: number; y: number; g?: 0 | 1 };
export type Line = { a: number; b: number }; // y = a + b·x

export const at = (l: Line, x: number) => l.a + l.b * x;

/** Least squares line, optionally weighted. */
export function ols(pts: Pt[], w: (p: Pt) => number = () => 1): Line {
  let sw = 0, mx = 0, my = 0;
  for (const p of pts) { const k = w(p); sw += k; mx += k * p.x; my += k * p.y; }
  if (!sw) return { a: 0, b: 0 };
  mx /= sw; my /= sw;
  let sxx = 0, sxy = 0;
  for (const p of pts) { const k = w(p); sxx += k * (p.x - mx) ** 2; sxy += k * (p.x - mx) * (p.y - my); }
  const b = sxx > 1e-9 ? sxy / sxx : 0;
  return { a: my - b * mx, b };
}

export const sse = (pts: Pt[], l: Line) => pts.reduce((s, p) => s + (p.y - at(l, p.x)) ** 2, 0);
export const rmse = (pts: Pt[], l: Line) => (pts.length ? Math.sqrt(sse(pts, l) / pts.length) : 0);

export function median(v: number[]) {
  if (!v.length) return 0;
  const s = [...v].sort((p, q) => p - q), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Theil–Sen: the median of the slopes between every pair of points. */
export function theilSen(pts: Pt[]): Line {
  const slopes: number[] = [];
  for (let i = 0; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++)
      if (Math.abs(pts[j].x - pts[i].x) > 1e-9) slopes.push((pts[j].y - pts[i].y) / (pts[j].x - pts[i].x));
  const b = median(slopes);
  return { a: median(pts.map((p) => p.y - b * p.x)), b };
}

/** Least squares parabola. Works on centred, scaled x so the numbers stay well behaved. */
export function quadratic(pts: Pt[]): (x: number) => number {
  const c = 1600, k = 1000;
  const M = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  for (const p of pts) {
    const u = (p.x - c) / k, f = [1, u, u * u];
    for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) M[i][j] += f[i] * f[j]; M[i][3] += f[i] * p.y; }
  }
  for (let i = 0; i < 3; i++) {
    let r = i;
    for (let j = i + 1; j < 3; j++) if (Math.abs(M[j][i]) > Math.abs(M[r][i])) r = j;
    [M[i], M[r]] = [M[r], M[i]];
    for (let j = 0; j < 3; j++) if (j !== i) { const q = M[j][i] / M[i][i]; for (let l = i; l < 4; l++) M[j][l] -= q * M[i][l]; }
  }
  const [p, q, s] = M.map((row, i) => row[3] / row[i]);
  return (x) => { const u = (x - c) / k; return p + q * u + s * u * u; };
}

/** One shared slope, separate starting prices for each group. */
export function groupLines(pts: Pt[]): [Line, Line] {
  const mean = [0, 1].map((g) => {
    const s = pts.filter((p) => p.g === g);
    return { x: s.reduce((t, p) => t + p.x, 0) / s.length, y: s.reduce((t, p) => t + p.y, 0) / s.length };
  });
  let sxx = 0, sxy = 0;
  for (const p of pts) { const m = mean[p.g!]; sxx += (p.x - m.x) ** 2; sxy += (p.x - m.x) * (p.y - m.y); }
  const b = sxy / sxx;
  return [{ a: mean[0].y - b * mean[0].x, b }, { a: mean[1].y - b * mean[1].x, b }];
}

/** Repeatable random numbers, so every visitor sees the same houses. */
export function random(seed: number) {
  const u = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const normal = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
  return { u, normal };
}
