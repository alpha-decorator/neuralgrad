import { random, type Pt } from "./stats";

// All houses are simulated. Size in square feet, price in thousands of dollars.
export const X: [number, number] = [400, 2800];

export const houses: Pt[] = [
  [720, 168], [860, 214], [980, 196], [1090, 252], [1180, 228], [1320, 290], [1430, 262],
  [1540, 326], [1860, 341], [1950, 392], [2080, 368], [2240, 441], [2390, 418], [2530, 482],
].map(([x, y]) => ({ x, y }));

const N = 44;
function make(seed: number, f: (x: number, z: number, i: number) => number, g?: (i: number) => 0 | 1): Pt[] {
  const r = random(seed);
  return Array.from({ length: N }, (_, i) => {
    const x = Math.round(560 + (2080 * (i + 0.15 + 0.7 * r.u())) / N);
    return { x, y: Math.round(f(x, r.normal(), i)), ...(g ? { g: g(i) } : {}) };
  });
}

export const OUTLIER = N - 2;
const village = (i: number): 0 | 1 => ((i * 7) % 11 < 5 ? 1 : 0);

export const sets = {
  clean: make(11, (x, z) => 60 + 0.16 * x + 24 * z),
  outlier: make(11, (x, z, i) => (i === OUTLIER ? 40 : 60 + 0.16 * x + 24 * z)),
  curve: make(5, (x, z) => 40 + 0.46 * x - 0.000115 * x * x + 16 * z),
  groups: make(8, (x, z, i) => (village(i) ? 20 : 205) + 0.13 * x + 15 * z, village),
  skew: make(21, (x, z) => Math.exp(4.35 + 0.00052 * x + 0.36 * z)),
  spread: make(4, (x, z) => 40 + 0.17 * x + 0.05 * x * z),
};
