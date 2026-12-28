/** The data of the Pandas Deep dive, made up from formulas with a fixed seed: four weeks of delivery orders, from Monday, 31 August, to Sunday, 27 September 2026.
    The case: the old report shows far more money than the bank paid. The reasons, in the order of the lessons: orders that are listed twice or were canceled, customers who are listed twice because they moved, the fee, and times that are stored in UTC.
    When all this is put right, one amount remains: in the third week, the fee of the Harbor was taken off twice. The text must not say so before the lesson about grouping. */
import { random } from "./stats.ts";

const FIRST = Date.UTC(2026, 7, 31), DAY = 864e5, HOUR = 36e5, SHIFT = 5.5 * HOUR; // the town is 5 hours and 30 minutes ahead of UTC
const stands = { Station: [9, 4.2], Market: [6, 9], Park: [4, 10], Harbor: [5, 8.5] } as const, areas = ["Old Town", "Riverside", "Hill Road", "Lake View"];
const names = ["Anil", "Bela", "Chitra", "Dev", "Esha", "Farid", "Gauri", "Hema", "Imran", "Jaya", "Kiran", "Lata", "Mohan", "Nisha", "Omar", "Priya", "Rohan", "Sara", "Tara", "Uma"], last = ["Das", "Rao", "Sen", "Nair"];
const day = (t: number) => new Date(t).toISOString().slice(0, 10), stamp = (t: number) => new Date(t).toISOString().slice(0, 16).replace("T", " ");
/** The rate of the fee: 3 percent, and 2 percent from Wednesday, 16 September, on. */
const rate = (t: number) => (t < FIRST + 16 * DAY ? 0.03 : 0.02);
const cents = (v: number) => Math.round(v * 100) / 100;

type Order = { id: number; at: number; customer: string; stand: string; cups: number; amount: number; paid: boolean; late: number };
function month(seed: number, start: number, from: number, twice: boolean) {
  const { u, normal } = random(seed), list: Order[] = [];
  for (let d = 0; d < 28; d++) for (const [stand, [many, open]] of Object.entries(stands)) {
    const n = Math.max(1, Math.round(many * (d % 7 > 4 ? 0.6 : 1) + 1.1 * normal()));
    for (let k = 0; k < n; k++) {
      const at = start + d * DAY + Math.floor((open + u() * u() * 9) * 60) * 6e4, cups = 4 + Math.floor(u() * u() * 70);
      list.push({ id: 0, at, customer: `C${String(1 + Math.floor(u() ** 1.5 * 60)).padStart(2, "0")}`, stand, cups, amount: cups * (u() < 0.6 ? 15 : 20), paid: u() > 0.07, late: 20 + Math.floor(u() * 300) });
    }
  }
  list.sort((a, b) => a.at - b.at).forEach((o, i) => { o.id = from + i; });
  const money = (v: number, i: number) => (v >= 1000 ? `"₹${Math.floor(v / 1000)},${String(v % 1000).padStart(3, "0")}"` : i % 4 === 0 ? `₹ ${v}` : i % 4 === 1 ? `${v}.00` : `₹${v}`);
  const rows = list.flatMap((o, i) => {
    const name = i % 23 === 7 ? o.stand.toLowerCase() : i % 37 === 5 ? `${o.stand} ` : o.stand, utc = o.at - SHIFT;
    const row = (t: number, status: string) => ({ t, text: [o.id, stamp(utc), stamp(t), o.customer, name, o.cups, money(o.amount, i), status].join(",") });
    // The app adds a line whenever something changes: some orders are paid at once, some later, and some are canceled.
    return !o.paid ? [row(utc, "open"), row(utc + o.late * 6e4, "canceled")] : i % 9 === 4 ? [row(utc, "open"), row(utc + o.late * 6e4, "paid")] : [row(utc, "paid")];
  }).sort((a, b) => a.t - b.t);
  const orders = "order,placed,updated,customer,stand,cups,amount,status\n" + rows.map((r) => r.text).join("\n") + "\n";
  const payouts = `week,${Object.keys(stands).join(",")}\n` + [0, 1, 2, 3].map((w) => [day(start + w * 7 * DAY), ...Object.keys(stands).map((s) => {
    const mine = list.filter((o) => o.paid && o.stand === s && Math.floor((o.at - start) / DAY / 7) === w);
    return cents(mine.reduce((sum, o) => sum + o.amount - (twice && s === "Harbor" && w === 2 ? 2 : 1) * cents(o.amount * rate(o.at)), 0)).toFixed(2);
  })].join(",")).join("\n") + "\n";
  // The same orders after the first lesson (paid.csv), and after the lesson about dates (settled.csv). The last lesson builds them from the raw file, and the results agree.
  const good = list.filter((o) => o.paid), line = (o: Order) => [o.id, stamp(o.at - SHIFT), o.customer, o.stand, o.cups, o.amount];
  const paid = "order,placed,customer,stand,cups,amount\n" + good.map((o) => line(o).join(",")).join("\n") + "\n";
  const settled = "order,day,week,customer,stand,cups,amount,fee,net\n" + good.map((o) => {
    const fee = cents(o.amount * rate(o.at)), w = Math.floor((o.at - start) / DAY / 7);
    return [o.id, day(o.at), day(start + w * 7 * DAY), o.customer, o.stand, o.cups, o.amount, fee.toFixed(2), (o.amount - fee).toFixed(2)].join(",");
  }).join("\n") + "\n";
  return { orders, payouts, paid, settled };
}
export const september = month(2718, FIRST, 1001, true);
export const october = month(1618, FIRST + 28 * DAY, 3001, false);

const { u } = random(99), moved = [2, 5, 9, 14, 23, 31];
/** The last four customers never order. Six customers moved, so they are listed twice, each time with the day from which the address holds. */
export const customers = "customer,name,area,since\n" + Array.from({ length: 64 }, (_, i) => {
  const id = `C${String(i + 1).padStart(2, "0")}`, name = `${names[i % 20]} ${last[Math.floor(i / 20)]}`, a = Math.floor(u() * 4), line = (area: number, since: string) => [id, name, areas[area % 4], since].join(",");
  return [line(a, `2025-${String(1 + (i % 12)).padStart(2, "0")}-01`), ...(moved.includes(i + 1) ? [line(a + 1, "2026-08-10")] : [])];
}).flat().join("\n") + "\n";
export const fees = "valid_from,rate\n2026-01-01,0.03\n2026-09-16,0.02\n";
