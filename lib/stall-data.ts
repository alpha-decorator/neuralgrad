/** The data of the Pandas and Matplotlib lessons, made up from formulas with a fixed seed. Pandas is a case: takings fall from 15 June on.
    The cause is a price typed wrongly, 2.5 instead of 25, for coffee at the Market. It looks like the fault of the helper who started there on that day. Don’t give it away in the text. */
import { random } from "./stats.ts";

const stands = { Station: { Tea: 40, Coffee: 22, "Masala chai": 18 }, Market: { Tea: 34, Coffee: 30, "Masala chai": 16 }, Park: { Tea: 26, Coffee: 12, "Masala chai": 14 } } as const;
const price: Record<string, number> = { Tea: 15, Coffee: 25, "Masala chai": 20 };
const helper = (stand: string, late: boolean) => stand === "Park" ? "Meera" : (stand === "Station") !== late ? "Ravi" : "Asha";

const { u, normal } = random(1406);
type Row = [date: string, stand: string, helper: string, item: string, cups: number, price: number];
const all: Row[] = [];
for (let d = 1; d <= 27; d++) {
  if (d % 7 === 0) continue; // closed on Sundays
  const late = d >= 15, mood = 1 + 0.05 * normal();
  for (const [stand, items] of Object.entries(stands)) for (const [item, usual] of Object.entries(items)) {
    const who = helper(stand, late), lift = who === "Ravi" && late ? 1.1 : 1;
    all.push([`2026-06-${String(d).padStart(2, "0")}`, stand, who, item, Math.max(3, Math.round(usual * mood * lift * (1 + 0.09 * normal()))), late && stand === "Market" && item === "Coffee" ? 2.5 : price[item]]);
  }
}
const head = "date,stand,helper,item,cups,price\n", csv = (rows: (string | number)[][]) => head + rows.map((r) => r.join(",")).join("\n") + "\n";

/** Clean, but the wrong price is still in it. */
export const clean = csv(all);

/** As it arrived: five gaps, stands spelled in several ways, and four rows entered twice. */
const pick = (n: number, from: number, to: number) => { const s = new Set<number>(); while (s.size < n) s.add(from + Math.floor(u() * (to - from))); return s; };
const gaps = pick(5, 12, 210), odd = pick(9, 6, 210), twice = pick(4, 20, 200);
export const sales = csv(all.flatMap((r, i) => {
  const [date, stand, who, item, cups, p] = r, name = odd.has(i) ? (i % 2 ? stand.toLowerCase() : `${stand} `) : stand;
  const row = [date, name, who, item, gaps.has(i) ? "" : cups, p];
  return twice.has(i) ? [row, row] : [row];
}));
export const menu = "item,cost,kind\nTea,4,hot\nCoffee,9,hot\nMasala chai,7,hot\nLassi,12,cold\n";

/* Matplotlib: July. Hot tea falls, because it gets hotter. Iced tea more than makes up for it. */
const m = random(77), days = Array.from({ length: 30 }, (_, i) => {
  const t = Math.round((25 + i * 0.36 + 1.3 * Math.sin(i * 0.9) + 0.7 * m.normal()) * 10) / 10;
  return [i + 1, t, Math.round(119 - 3.5 * (t - 25) + 3 * m.normal()), Math.max(2, Math.round(9 + 6 * (t - 25) + 4 * m.normal()))];
});
export const july = "day,temperature,hot,iced\n" + days.map((r) => r.join(",")).join("\n") + "\n";

/** Minutes that 120 customers waited. Two groups: the quick morning, and lunch. */
export const waits = "minutes\n" + Array.from({ length: 120 }, (_, i) => Math.max(0.5, Math.round((i % 12 < 7 ? 3 + 0.8 * m.normal() : 9 + 1.1 * m.normal()) * 10) / 10)).join("\n") + "\n";

/** Francis Anscombe’s four sets, published in 1973. */
const x = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5], ys = [[8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68], [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74], [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89]];
export const four = "group,x,y\n" + ys.flatMap((y, g) => y.map((v, i) => `${"ABCD"[g]},${g < 3 ? x[i] : i === 7 ? 19 : 8},${v}`)).join("\n") + "\n";

/* The deep learning charts: the log of a network that was never trained, and twelve digits drawn as 7 × 5 pixels with some noise. */
const g = random(41), pull = (e: number, slow: number) => Math.exp(-e / slow);
export const training = "epoch,train_loss,valid_loss,train_accuracy,valid_accuracy\n" + Array.from({ length: 40 }, (_, i) => {
  const e = i + 1, over = Math.max(0, e - 14);
  return [e, 0.04 + 2.2 * pull(e, 7) + 0.012 * g.normal(), 0.28 + 2.1 * pull(e, 5.5) + 0.018 * over + 0.02 * g.normal(), 0.995 - 0.85 * pull(e, 7) + 0.004 * g.normal(), 0.9 - 0.78 * pull(e, 5.5) - 0.0008 * over + 0.007 * g.normal()].map((v, k) => (k ? Math.min(v, k > 2 ? 0.999 : 9).toFixed(3) : v)).join(",");
}).join("\n") + "\n";

const font: Record<string, string> = { 0: "0e11131519110e", 1: "040c040404040e", 2: "0e11010204081f", 3: "1f02040201110e", 4: "02060a121f0202", 5: "1f101e0101110e", 6: "0608101e11110e", 7: "1f010204080808", 8: "0e11110e11110e", 9: "0e11110f01020c" };
const ink = random(9);
export const digits = `digit,answer,${Array.from({ length: 35 }, (_, i) => `p${i}`).join(",")}\n` + [["2", "2"], ["5", "5"], ["0", "0"], ["1", "1"], ["7", "1"], ["4", "4"], ["3", "3"], ["8", "8"], ["6", "6"], ["9", "4"], ["5", "5"], ["2", "2"]].map(([d, a]) => [d, a, ...Array.from({ length: 35 }, (_, i) => {
  const on = (parseInt(font[d].slice(2 * Math.floor(i / 5), 2 * Math.floor(i / 5) + 2), 16) >> (4 - (i % 5))) & 1;
  return Math.max(0, Math.min(1, (on ? 0.85 : 0.1) + 0.12 * ink.normal())).toFixed(2);
})].join(",")).join("\n") + "\n";
