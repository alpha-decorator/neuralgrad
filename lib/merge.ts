/** What a learner has done, as it is saved in the account. `age` counts the pages opened since. */
export type Progress = { spots: Record<string, { step: string; y: number; age: number }>; done: Record<string, string[]>; text: Record<string, string>; solved: string[]; /** Answers to exercises, guesses and questions. */ said: Record<string, string> };
export const empty = (): Progress => ({ spots: {}, done: {}, text: {}, solved: [], said: {} });

/** Joins two devices. `base` is what both had the last time, so that something removed on one of them doesn’t come back. */
export function merge(base: Progress, mine: Progress, theirs: Progress): Progress {
  const list = (b: string[] = [], m: string[] = [], t: string[] = []) => [...new Set([...m, ...t])].filter((x) => !(b.includes(x) && !(m.includes(x) && t.includes(x))));
  // Changed on one side: that side. Changed on both: this device, where the learner is now.
  const map = <T,>(b: Record<string, T>, m: Record<string, T>, t: Record<string, T>, same: (x?: T, y?: T) => boolean) => {
    const out: Record<string, T> = {}; for (const k of new Set([...Object.keys(m), ...Object.keys(t)])) { const v = same(m[k], b[k]) ? t[k] : m[k]; if (v !== undefined) out[k] = v; } return out;
  };
  const done: Progress["done"] = {}; for (const k of new Set([...Object.keys(mine.done), ...Object.keys(theirs.done)])) { const l = list(base.done[k], mine.done[k], theirs.done[k]); if (l.length) done[k] = l; }
  return { done, solved: list(base.solved, mine.solved, theirs.solved), text: map(base.text, mine.text, theirs.text, (x, y) => x === y), said: map(base.said ?? {}, mine.said ?? {}, theirs.said ?? {}, (x, y) => x === y), spots: map(base.spots, mine.spots, theirs.spots, (x, y) => x?.step === y?.step && x?.y === y?.y) };
}
/** Whether two states say the same. The age of a place alone is no reason to save. */
export const same = (a: Progress, b: Progress) => { const flat = (p: Progress) => JSON.stringify([Object.entries(p.spots).map(([k, s]) => [k, s.step, s.y]).sort(), Object.entries(p.done).map(([k, l]) => [k, [...l].sort()]).sort(), Object.entries(p.text).sort(), Object.entries(p.said ?? {}).sort(), [...p.solved].sort()]); return flat(a) === flat(b); };
