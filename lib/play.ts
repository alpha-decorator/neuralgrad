import { shoppers, type P } from "./first-look";
import { ols, random, type Pt } from "./stats";

/** Ten plots of land: square feet, and price in $1,000s. Simulated. */
export const land: Pt[] = [[500, 62], [700, 90], [950, 99], [1200, 136], [1500, 147], [1750, 185], [2050, 194], [2350, 234], [2650, 243], [3000, 285]].map(([x, y]) => ({ x, y }));
export const landLine = ols(land);

export const groups = ["Come rarely, spend a lot", "Come often, spend a little", "Somewhere in the middle"];
/** The shoppers were made in three batches of 18. */
export const groupOf = (i: number) => Math.floor(i / 18);
export const centers: P[] = groups.map((_, g) => {
  const mine = shoppers.filter((_, i) => groupOf(i) === g);
  return { x: mine.reduce((s, p) => s + p.x, 0) / 18, y: mine.reduce((s, p) => s + p.y, 0) / 18 };
});
/** 240 more shoppers, more spread out than the first ones. */
export const crowd: P[] = (() => {
  const r = random(41);
  return Array.from({ length: 240 }, (_, i) => {
    const c = centers[i % 3];
    let p: P;
    do p = { x: c.x + 2.4 * r.normal(), y: c.y + 14 * r.normal() }; while (p.x < 0.5 || p.x > 19.5 || p.y < 4 || p.y > 116);
    return p;
  });
})();

/** The part of the chart closest to each center, as a polygon. */
export const areas: P[][] = centers.map((c, i) => {
  let poly: P[] = [{ x: 0, y: 0 }, { x: 20, y: 0 }, { x: 20, y: 120 }, { x: 0, y: 120 }];
  centers.forEach((o, j) => {
    if (i === j) return;
    const d = (p: P) => ((p.x - o.x) / 20) ** 2 + ((p.y - o.y) / 120) ** 2 - ((p.x - c.x) / 20) ** 2 - ((p.y - c.y) / 120) ** 2;
    poly = poly.flatMap((p, k) => {
      const q = poly[(k + 1) % poly.length], a = d(p), b = d(q), t = a / (a - b);
      return [...(a >= 0 ? [p] : []), ...(a >= 0 !== b >= 0 ? [{ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t }] : [])];
    });
  });
  return poly;
});
export const closest = (p: P, k: number) => shoppers
  .map((q, i) => ({ i, d: ((p.x - q.x) / 20) ** 2 + ((p.y - q.y) / 120) ** 2 }))
  .sort((a, b) => a.d - b.d).slice(0, k).map((q) => q.i);
