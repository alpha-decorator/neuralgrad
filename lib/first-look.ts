import { random } from "./stats";

// Simulated data for the Introduction lessons. Seeded, so the text can make claims about it.

/** Mangoes: softness and yellowness from 0 to 100. */
export type Mango = { x: number; y: number; ripe: boolean };
const mangoes = (seed: number, ripe: (x: number, y: number, z: number) => boolean): Mango[] => {
  const r = random(seed);
  return Array.from({ length: 40 }, () => {
    const x = Math.round(6 + 88 * r.u()), y = Math.round(6 + 88 * r.u());
    return { x, y, ripe: ripe(x, y, r.normal()) };
  });
};
export const usual = mangoes(3, (x, y, z) => x + y + 5 * z > 100);
/** A variety that is still green when it is ready to eat. */
export const green = mangoes(12, (x, y, z) => x - 0.45 * y + 3 * z > 32);

/** Says "ripe" when w0 + w1·x + w2·y > 0, with x and y scaled to about -1..1. */
export type W = [number, number, number];
export const says = (w: W, m: { x: number; y: number }) => w[0] + w[1] * (m.x / 50 - 1) + w[2] * (m.y / 50 - 1) > 0;
export const correct = (pts: Mango[], w: W) => pts.filter((m) => says(w, m) === m.ripe).length;
/** The hand-written rule: ripe if softer than `cut`. */
export const rule = (cut: number): W => [1 - cut / 50, 1, 0];
/** Logistic regression by gradient descent. Returns the weights after every step. */
export function train(pts: Mango[], from: W, steps = 400, rate = 1.2): W[] {
  const w = [...from] as W, out: W[] = [[...w]];
  for (let n = 0; n < steps; n++) {
    const g = [0, 0, 0];
    for (const m of pts) {
      const f = [1, m.x / 50 - 1, m.y / 50 - 1], p = 1 / (1 + Math.exp(-(w[0] + w[1] * f[1] + w[2] * f[2])));
      for (let i = 0; i < 3; i++) g[i] += (p - (m.ripe ? 1 : 0)) * f[i];
    }
    for (let i = 0; i < 3; i++) w[i] -= (rate * g[i]) / pts.length;
    out.push([...w]);
  }
  return out;
}

/** Emails with the score a filter gave them, highest first. */
export const emails: { text: string; score: number; spam: boolean }[] = [
  { text: "YOU WON!!! Claim your prize now", score: 98, spam: true },
  { text: "Cheap watches, 90% off today only", score: 94, spam: true },
  { text: "Your account is locked, click here", score: 87, spam: true },
  { text: "Free tickets for Saturday, from Maya", score: 76, spam: false },
  { text: "Make money from home this week", score: 71, spam: true },
  { text: "Your exam results are ready", score: 58, spam: false },
  { text: "Quick question about your invoice", score: 44, spam: true },
  { text: "Your parcel arrives tomorrow", score: 33, spam: false },
  { text: "Notes from today’s class", score: 12, spam: false },
  { text: "Dinner on Sunday?", score: 4, spam: false },
];

/** Shoppers: visits a month, and dollars spent on each visit. */
export type P = { x: number; y: number };
export const shoppers: P[] = (() => {
  const r = random(19);
  return [[3.6, 92], [15, 24], [9.2, 58]].flatMap(([x, y]) => Array.from({ length: 18 }, () => ({
    x: Math.max(0.5, Math.round((x + 1.35 * r.normal()) * 10) / 10), y: Math.round(y + 8 * r.normal()),
  })));
})();
const far = (a: P, b: P) => ((a.x - b.x) / 20) ** 2 + ((a.y - b.y) / 120) ** 2;
export const nearest = (p: P, centers: P[]) => centers.reduce((b, c, i) => (far(p, c) < far(p, centers[b]) ? i : b), 0);
export const middles = (pts: P[], own: number[], centers: P[]): P[] => centers.map((c, i) => {
  const mine = pts.filter((_, j) => own[j] === i);
  return mine.length ? { x: mine.reduce((s, p) => s + p.x, 0) / mine.length, y: mine.reduce((s, p) => s + p.y, 0) / mine.length } : c;
});
export const starts = (k: number, turn: number): P[] => {
  const r = random(100 + 17 * turn + k), left = [...shoppers];
  return Array.from({ length: k }, () => left.splice(Math.floor(r.u() * left.length), 1)[0]);
};

/** Lunches sold at a canteen, five days a week. Weeks 11 and 12 are a new term with more students. */
export const lunches: number[] = (() => {
  const r = random(7);
  return Array.from({ length: 60 }, (_, d) => Math.round([182, 150, 166, 138, 96][d % 5] + 8 * r.normal() + (d >= 50 ? 46 : 0)));
})();
/** The simplest useful model: the average for that weekday. */
export const weekday = (from: number, to: number) => [0, 1, 2, 3, 4].map((k) => {
  const v = lunches.slice(from, to).filter((_, i) => (from + i) % 5 === k);
  return v.reduce((s, n) => s + n, 0) / v.length;
});
export const typicalMiss = (model: number[], from: number, to: number) =>
  lunches.slice(from, to).reduce((s, n, i) => s + Math.abs(n - model[(from + i) % 5]), 0) / (to - from);
