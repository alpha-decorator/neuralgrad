/** Where the learner is, and what they have finished. Kept only in their own browser. */
type Spot = { step: string; y: number; at: number };
type Store = { opens: number; spots: Record<string, Spot>; done: Record<string, string[]> };
const KEY = "neuralgrad", KEEP = 10;

function read(): Store {
  try { return { opens: 0, spots: {}, done: {}, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { return { opens: 0, spots: {}, done: {} }; }
}
function change(f: (s: Store) => void) {
  const s = read(); f(s);
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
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
/** The lesson that was open most recently, if any. */
export const latest = () => { const s = Object.entries(read().spots).filter(([, p]) => p.step !== "finish").sort((a, b) => b[1].at - a[1].at)[0]; return s ? s[0] : null; };
