import type { Test } from "./python-code";

/** Talks to Python in public/py/worker.js. One job runs at a time, and stopping a job starts Python afresh. */
export type Fault = { kind: string; line: number | null; last: string; text: string };
export type Result = { ok: boolean; say: string; got: string };
export type Step = { line: number; vars: [string, string][]; own?: [string, string][]; fn?: string; back?: string | null; end?: boolean; out: string };
export type Reply = { error: Fault | null; files?: Record<string, string>; results?: Result[]; /** How long it took, in milliseconds. */ ms?: number; /** What this learner’s mistake was, if it can be told. */ teach?: string | null; steps?: Step[]; /** What the program drew with show(). `data` is red, green and blue for each pixel, in base64. */ pictures?: Picture[]; /** A chart was made, but nothing showed it. */ unseen?: boolean };
export type Picture = { w: number; h: number; data: string; /** A chart from Matplotlib: `data` is a PNG file. */ png?: boolean };
type Job = { kind: "run" | "check" | "trace"; code: string; name: string; files?: Record<string, string>; tests?: Test[]; slips?: [string, string][]; start?: string };
export type State = "off" | "loading" | "ready" | "failed";

const LIMIT = 10_000;
let worker: Worker | null = null, state: State = "off", count = 0, now: { id: number; end: (r: Reply) => void } | null = null;
let opened: Promise<void> = Promise.resolve();
const wanted: Library[] = [];
const watchers = new Set<() => void>();
const set = (s: State) => { state = s; watchers.forEach((f) => f()); };
export const watch = (f: () => void) => { watchers.add(f); return () => { watchers.delete(f); }; };
export const current = () => state;

export type Library = "numpy" | "pandas" | "matplotlib";
/** The libraries that a program mentions. */
export const libraries = (code: string) => (["numpy", "pandas", "matplotlib"] as Library[]).filter((n) => new RegExp(`\\b${n}\\b`).test(code));

/** Start loading Python, so that it is ready by the time somebody presses Run. */
export function warm(need: Library[] = []) {
  const more = need.filter((n) => !wanted.includes(n));
  if (worker && !more.length) return;
  wanted.push(...more); set("loading");
  // A new worker needs everything that was ever asked for, and a running one only what is new.
  const load = worker ? more : [...wanted], w = worker ?? begin();
  const all = opened.then(async () => { for (const n of load) await fetchLibrary(w, n); });
  opened = all;
  all.then(() => { if (opened === all && worker === w) set("ready"); }, () => { if (worker === w) { w.terminate(); worker = null; set("failed"); } });
}
function begin() {
  const w = (worker = new Worker(`/py/worker.js?v=${process.env.PYTHON_FILES}`, { type: "module" }));
  opened = new Promise((ok, no) => {
    w.addEventListener("message", ({ data }) => { if (data.ready) ok(); else if (data.failed) no(new Error(data.failed)); });
    w.addEventListener("error", () => no(new Error("Python did not load")));
  });
  return w;
}
/** Libraries come after Python, and before the clock of a job starts. */
const fetchLibrary = (w: Worker, name: Library) => new Promise<void>((ok, no) => {
  w.addEventListener("message", ({ data }) => { if (data.loaded === name) ok(); else if (data.failed) no(new Error(data.failed)); });
  w.addEventListener("error", () => no(new Error(`${name} did not load`)));
  w.postMessage({ load: name });
});
const restart = () => { worker?.terminate(); worker = null; warm(); };
const cut = (kind: string): Reply => ({ error: { kind, line: null, last: "", text: "" } });

/** Ends the running job, whatever it is doing. */
export function stop(why = "Stopped") {
  const job = now;
  if (!job) return;
  now = null; restart(); job.end(cut(why));
}

export async function run(job: Job, onText: (text: string) => void): Promise<Reply> {
  stop("Replaced");
  const id = ++count;
  return new Promise<Reply>((done) => {
    let timer = 0, began = 0, w: Worker | null = null;
    const hear = ({ data }: MessageEvent) => { if (data.id !== id) return; if (data.done) end(data.done); else if (now?.id === id) onText(data.text); };
    const end = (r: Reply) => { clearTimeout(timer); w?.removeEventListener("message", hear); if (now?.id === id) now = null; done(began ? { ...r, ms: Math.round(performance.now() - began) } : r); };
    now = { id, end };
    warm(libraries(job.code));
    opened.then(() => {
      if (now?.id !== id || !worker) return;
      w = worker; w.addEventListener("message", hear); began = performance.now(); w.postMessage({ id, ...job });
      timer = window.setTimeout(() => { if (now?.id === id) stop("TooLong"); }, LIMIT);
    }, () => { if (now?.id === id) end(cut("NoPython")); });
  });
}
