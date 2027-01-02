import type { Progress } from "./merge";

/** Where the learner is, and what they have finished. Kept in their browser, and with an account also there (lib/account.ts). */
type Spot = { step: string; y: number; at: number };
type Store = { opens: number; spots: Record<string, Spot>; done: Record<string, string[]> };
const KEY = "neuralgrad", KEEP = 10;

function read(): Store {
  try { return { opens: 0, spots: {}, done: {}, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { return { opens: 0, spots: {}, done: {} }; }
}
/** `small` is only a place in a text. It goes into the account together with the next real work, and not on its own. */
function change(f: (s: Store) => void, small = false) {
  const s = read(); f(s);
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  dispatchEvent(new CustomEvent("progress", { detail: { small } }));
}
let last = "";
/** Counts page openings, so an old place can be forgotten. */
export const opened = (path: string) => { if (path !== last) { last = path; change((s) => { s.opens++; }, true); } };
export const keep = (path: string, step: string, y: number) => change((s) => { s.spots[path] = { step, y: Math.round(y), at: s.opens }; }, true);
/** The place to return to, unless more than ten pages have been opened since. */
export const resume = (path: string): Spot | null => { const s = read(), p = s.spots[path]; return p && s.opens - p.at <= KEEP ? p : null; };
export const finish = (path: string, step: string) => change((s) => { s.done[path] = [...new Set([...(s.done[path] ?? []), step])]; });
export const finished = (path: string) => read().done[path] ?? [];
export const forget = (path: string) => change((s) => { delete s.done[path]; delete s.spots[path]; });
/** Marks topics as done without reading them, or takes that back (`on` false), only from the dashboard. A lesson that becomes complete also loses its place, so “Go on” doesn’t lead back into it. The answer brings back exactly what was there. */
export function mark(list: { path: string; ids: string[]; all: string[] }[], on: boolean) {
  const old = read(), put = (f: (s: Store) => void) => { change(f); dispatchEvent(new Event("solved")); };
  put((s) => { for (const { path, ids, all } of list) {
    const had = s.done[path] ?? [], now = on ? [...new Set([...had, ...ids])] : had.filter((t) => t !== "finish" && !ids.includes(t));
    if (on && all.every((t) => now.includes(t))) { if (!now.includes("finish")) now.push("finish"); delete s.spots[path]; }
    if (now.length) s.done[path] = now; else delete s.done[path];
  } });
  return () => put((s) => { for (const { path } of list) { if (old.done[path]) s.done[path] = old.done[path]; else delete s.done[path]; if (old.spots[path]) s.spots[path] = old.spots[path]; } });
}
/** Which of these lessons to open next: the one that was open last, or the one after it if that was finished. Lessons that were only marked as done are passed over. Null if none was opened or marked yet. */
export const place = (paths: string[]): number | null => {
  const { spots, done } = read(), known = (p: string) => !spots[p] && !!done[p]?.includes("finish"), i = paths.reduce((best, p, n) => spots[p] && (best < 0 || spots[p].at > spots[paths[best]].at) ? n : best, -1);
  if (i < 0 && !paths.some(known)) return null;
  let n = i < 0 ? 0 : spots[paths[i]].step === "finish" ? Math.min(i + 1, paths.length - 1) : i;
  while (n < paths.length - 1 && known(paths[n])) n++;
  return n;
};
/** Whether anything was opened or finished in this browser yet. */
export const begun = () => { const s = read(); return Object.keys(s.spots).length + Object.keys(s.done).length > 0; };
/** The lesson that was open most recently, if any. */
export const latest = () => { const s = Object.entries(read().spots).filter(([, p]) => p.step !== "finish").sort((a, b) => b[1].at - a[1].at)[0]; return s ? s[0] : null; };

/** The learner’s own version of each code sample, the tasks they have solved, and what they answered. */
const CODE = "neuralgrad-code";
type Work = { text: Record<string, string>; solved: string[]; said: Record<string, string> };
function work(): Work { try { return { text: {}, solved: [], said: {}, ...JSON.parse(localStorage.getItem(CODE) ?? "{}") }; } catch { return { text: {}, solved: [], said: {} }; } }
function edit(f: (w: Work) => void) { const w = work(); f(w); try { localStorage.setItem(CODE, JSON.stringify(w)); } catch {} dispatchEvent(new Event("progress")); }
export const mine = (id: string): string | null => work().text[id] ?? null;
export const saveMine = (id: string, text: string | null) => edit((w) => { if (text === null) delete w.text[id]; else w.text[id] = text; });
/** An answer to an exercise, a guess or a question. It stays until the learner clears it with “Try again”. */
export const answered = (id: string): string | null => work().said[id] ?? null;
export const saveAnswer = (id: string, answer: string | null) => edit((w) => { if (answer) w.said[id] = answer.slice(0, 2000); else delete w.said[id]; });
/** A short key for a question that has no id: made from its text, so a changed question starts fresh. */
export const keyOf = (kind: string, text: string) => { let h = 5381; for (const c of text) h = ((h * 33) ^ c.codePointAt(0)!) >>> 0; return `${kind}-${h.toString(36)}`; };
export const solved = (id: string) => work().solved.includes(id);
/** Saves a solved exercise, and tells the page, so that the count in the dock follows. */
export const solve = (id: string) => { edit((w) => { w.solved = [...new Set([...w.solved, id])]; }); dispatchEvent(new Event("solved")); };

/** Everything above in one piece, for the account. */
export function snapshot(): Progress { const s = read(), w = work(); return { done: s.done, text: w.text, solved: w.solved, said: w.said, spots: Object.fromEntries(Object.entries(s.spots).map(([k, p]) => [k, { step: p.step, y: p.y, age: Math.max(0, s.opens - p.at) }])) }; }
export function restore(p: Progress) {
  const { opens } = read(), spots = Object.fromEntries(Object.entries(p.spots).map(([k, s]) => [k, { step: s.step, y: s.y, at: opens - s.age }]));
  try { localStorage.setItem(KEY, JSON.stringify({ opens, spots, done: p.done })); localStorage.setItem(CODE, JSON.stringify({ text: p.text, solved: p.solved, said: p.said ?? {} })); } catch {}
  dispatchEvent(new Event("solved"));
}
export const wipe = () => { try { localStorage.removeItem(KEY); localStorage.removeItem(CODE); } catch {} dispatchEvent(new Event("solved")); };
/** Everything of one subject: its pages, and what `owns` says belongs to it (an id of an exercise, a sample or a question). */
function split(paths: string[] | null, owns: (id: string) => boolean) {
  const p = snapshot(), cut = <T,>(r: Record<string, T>, f: (k: string) => boolean) => [true, false].map((x) => Object.fromEntries(Object.entries(r).filter(([k]) => f(k) === x))), page = (k: string) => !paths || paths.includes(k);
  const [done, doneRest] = cut(p.done, page), [spots, spotsRest] = cut(p.spots, page), [text, textRest] = cut(p.text, owns), [said, saidRest] = cut(p.said, (k) => owns(k.replace(/^guess-/, "")));
  return { part: { done, spots, text, said, solved: p.solved.filter(owns) } as Progress, rest: { done: doneRest, spots: spotsRest, text: textRest, said: saidRest, solved: p.solved.filter((k) => !owns(k)) } as Progress };
}
export const share = (paths: string[], owns: (id: string) => boolean) => split(paths, owns).part;
/** Forgets a subject, or everything if `paths` is null. The answer brings it back, and leaves alone what was done since. */
export function clear(paths: string[] | null, owns: (id: string) => boolean) {
  const { part, rest } = split(paths, owns); restore(rest);
  return () => { const now = snapshot(), done = { ...now.done }; for (const [k, l] of Object.entries(part.done)) done[k] = [...new Set([...l, ...(done[k] ?? [])])]; restore({ done, spots: { ...part.spots, ...now.spots }, text: { ...part.text, ...now.text }, said: { ...part.said, ...now.said }, solved: [...new Set([...part.solved, ...now.solved])] }); };
}
/** How much is done so far. */
export const tally = () => { const p = snapshot(); return { topics: Object.values(p.done).reduce((n, l) => n + l.filter((t) => t !== "finish").length, 0), tasks: p.solved.length }; };
