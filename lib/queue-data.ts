/** The data of the Matplotlib Deep dive, made up with a fixed seed: how long customers waited at the Station, for four weeks from Monday, 5 October 2026.
    The case: a newspaper compares two means and writes that the queue is out of control. In truth, most people wait about 3 minutes, and only those who come between 7:30 and 8 on a weekday, after a train, wait about 12. The outline in matplotlib.ts must not say so. */
import { random } from "./stats.ts";

const DAY = 864e5, START = Date.UTC(2026, 9, 5), day = (t: number) => new Date(t).toISOString().slice(0, 10);
function month(seed: number, start: number, days: number, rush: number, spread: number) {
  const { u, normal } = random(seed), rows: [string, number, number][] = [];
  for (let d = 0; d < days; d++) {
    const weekend = d % 7 > 4, list: [number, number][] = [];
    for (let k = 0; k < (weekend ? 14 : 16); k++) list.push([5 + 6 * u(), 3 * Math.exp(0.38 * normal())]);
    if (!weekend) for (let k = 0; k < 8; k++) list.push([7.5 + 0.48 * u(), Math.max(1, rush + spread * normal())]);
    // Whoever came by chance between 7:30 and 8 stood in the same queue.
    for (const r of list) if (!weekend && r[0] >= 7.5 && r[0] < 8 && r[1] < rush - 2 * spread) r[1] = rush - spread * u();
    list.sort((a, b) => a[0] - b[0]).forEach(([t, m]) => rows.push([day(start + d * DAY), Math.round(t * 100) / 100, Math.round(m * 10) / 10]));
  }
  return "day,time,minutes\n" + rows.map((r) => r.join(",")).join("\n") + "\n";
}
export const queue = month(47, START, 28, 12, 2);
/** Two weeks with a second helper from 7:30 to 8. */
export const trial = month(53, START + 35 * DAY, 14, 2.4, 0.7);
/** What the newspaper had: 16 people asked in each year. */
export const survey = "year,minutes\n" + [[2025, 2.1, 3.4, 2.6, 11.2, 3.0, 2.2, 4.1, 12.6, 2.8, 3.3, 10.4, 2.5, 5.0, 11.9, 3.1, 3.0], [2026, 3.2, 12.8, 2.4, 11.5, 2.9, 13.1, 3.6, 2.2, 10.9, 4.4, 12.2, 3.1, 14.0, 2.7, 3.8, 2.8]]
  .flatMap(([y, ...m]) => m.map((v) => `${y},${v}`)).join("\n") + "\n";
