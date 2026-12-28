/* The exact numbers behind the interactives and diagrams of Inferential statistics. The town and its people are made up. */
import { bell, phi } from "./chance.ts";

/** What the whole town would do: bottles a week for each household (the last value is 8), with a mean of 2 and a standard deviation of 2. */
export const bottles = [0.22, 0.34, 0.15, 0.08, 0.07, 0.06, 0.05, 0, 0.03];
/** The share of people who would buy: in the whole town, and among those at the tea stand. */
export const buys = { town: 0.3, stand: 0.6 };
/** Nine bottles filled by the trial machine, in milliliters: mean 497, s = 3. */
export const filled = [492, 494, 496, 496, 497, 498, 498, 500, 502];
/** Cups of tea in a week, told by nine drawn people. Median 5, mean 8. */
export const cups = [2, 3, 3, 4, 5, 6, 8, 11, 30];
/** Bottles sold on six days with each label: means 22 and 27. */
export const plain = [18, 20, 21, 23, 24, 26], picture = [22, 25, 26, 27, 30, 32];

/** The distribution of the mean of n households. */
export function means(n: number) {
  let p = [1];
  for (let i = 0; i < n; i++) { const q = Array<number>(p.length + 8).fill(0); p.forEach((v, k) => bottles.forEach((b, j) => { q[k + j] += v * b; })); p = q; }
  return p.map((v, k) => ({ mean: k / n, p: v }));
}
/** One draw from a list of probabilities, with u from 0 to 1. */
export const draw = (p: number[], u: number) => { let i = 0; while (i < p.length - 1 && (u -= p[i]) >= 0) i++; return i; };
/** All 924 ways to split the twelve days, as the difference of the two means. */
export function splits() {
  const all = [...plain, ...picture], total = all.reduce((a, b) => a + b, 0), out: number[] = [];
  for (let m = 0; m < 4096; m++) { let c = 0, s = 0; for (let i = 0; i < 12; i++) if ((m >> i) & 1) { c++; s += all[i]; } if (c === 6) out.push((2 * s - total) / 6); }
  return out;
}
const lnGamma = (z: number): number => (z < 9 ? lnGamma(z + 1) - Math.log(z) : (z - 0.5) * Math.log(z) - z + Math.log(2 * Math.PI) / 2 + 1 / (12 * z) - 1 / (360 * z ** 3));
/** The density of the t-distribution. */
export const student = (x: number, df: number) => Math.exp(lnGamma((df + 1) / 2) - lnGamma(df / 2)) / Math.sqrt(df * Math.PI) * (1 + (x * x) / df) ** (-(df + 1) / 2);
const area = (f: (x: number) => number, a: number, b: number, n = 2000) => { let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + ((b - a) * i) / n) * (i % 2 ? 4 : 2); return (s * (b - a)) / n / 3; };
/** Two-sided p-value of a t-test. */
export const tTest = (t: number, df: number) => 1 - 2 * area((x) => student(x, df), 0, Math.abs(t));
/** The chance of a chi-square value above x, for one degree of freedom. */
export const chiOne = (x: number) => 2 * (1 - phi(Math.sqrt(x)));
export { bell, phi };
