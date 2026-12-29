import type { Progress } from "./merge";

/** Where the learner is, and what they have finished. Kept in their browser, and with an account also there (lib/account.ts). */
type Spot = { step: string; y: number; at: number };
type Store = { opens: number; spots: Record<string, Spot>; done: Record<string, string[]> };
const KEY = "neuralgrad", KEEP = 10;

function read(): Store {
  try { return { opens: 0, spots: {}, done: {}, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { return { opens: 0, spots: {}, done: {} }; }
}
function change(f: (s: Store) => void) {
  const s = read(); f(s);
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  dispatchEvent(new Event("progress"));
}
let last = "";
/** Counts page openings, so an old place can be forgotten. */
export const opened = (path: string) => { if (path !== last) { last = path; change((s) => { s.opens++; }); } };
export const keep = (path: string, step: string, y: number) => change((s) => { s.spots[path] = { step, y: Math.round(y), at: s.opens }; });
/** The place to return to, unless more than ten pages have been opened since. */
export const resume = (path: string): Spot | null => { const s = read(), p = s.spots[path]; return p && s.opens - p.at <= KEEP ? p : null; };
export const finish = (path: string, step: string) => change((s) => { s.done[path] = [...new Set([...(s.done[path] ?? []), step])]; });
export const finished = (path: string) => read().done[path] ?? [];
export const forget = (path: string) => change((s) => { delete s.done[path]; delete s.spots[path]; });
/** Which of these lessons to open next: the one that was open last, or the one after it if that was finished. Null if none was opened yet. */
export const place = (paths: string[]): number | null => {
  const { spots } = read(), i = paths.reduce((best, p, n) => spots[p] && (best < 0 || spots[p].at > spots[paths[best]].at) ? n : best, -1);
  return i < 0 ? null : spots[paths[i]].step === "finish" ? Math.min(i + 1, paths.length - 1) : i;
};
/** The lesson that was open most recently, if any. */
export const latest = () => { const s = Object.entries(read().spots).filter(([, p]) => p.step !== "finish").sort((a, b) => b[1].at - a[1].at)[0]; return s ? s[0] : null; };

/** The learner’s own version of each code sample, and the tasks they have solved. */
const CODE = "neuralgrad-code";
type Work = { text: Record<string, string>; solved: string[] };
function work(): Work { try { return { text: {}, solved: [], ...JSON.parse(localStorage.getItem(CODE) ?? "{}") }; } catch { return { text: {}, solved: [] }; } }
function edit(f: (w: Work) => void) { const w = work(); f(w); try { localStorage.setItem(CODE, JSON.stringify(w)); } catch {} dispatchEvent(new Event("progress")); }
export const mine = (id: string): string | null => work().text[id] ?? null;
export const saveMine = (id: string, text: string | null) => edit((w) => { if (text === null) delete w.text[id]; else w.text[id] = text; });
export const solved = (id: string) => work().solved.includes(id);
/** Saves a solved exercise, and tells the page, so that the count in the dock follows. */
export const solve = (id: string) => { edit((w) => { w.solved = [...new Set([...w.solved, id])]; }); dispatchEvent(new Event("solved")); };

/** Everything above in one piece, for the account. */
export function snapshot(): Progress { const s = read(), w = work(); return { done: s.done, text: w.text, solved: w.solved, spots: Object.fromEntries(Object.entries(s.spots).map(([k, p]) => [k, { step: p.step, y: p.y, age: Math.max(0, s.opens - p.at) }])) }; }
export function restore(p: Progress) {
  const { opens } = read(), spots = Object.fromEntries(Object.entries(p.spots).map(([k, s]) => [k, { step: s.step, y: s.y, at: opens - s.age }]));
  try { localStorage.setItem(KEY, JSON.stringify({ opens, spots, done: p.done })); localStorage.setItem(CODE, JSON.stringify({ text: p.text, solved: p.solved })); } catch {}
  dispatchEvent(new Event("solved"));
}
export const wipe = () => { try { localStorage.removeItem(KEY); localStorage.removeItem(CODE); } catch {} dispatchEvent(new Event("solved")); };
/** How much is done so far. */
export const tally = () => { const p = snapshot(); return { topics: Object.values(p.done).reduce((n, l) => n + l.filter((t) => t !== "finish").length, 0), tasks: p.solved.length }; };
