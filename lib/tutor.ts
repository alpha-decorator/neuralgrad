/** The tutor: a language model that runs in the learner’s browser, or one that the learner reaches with their own key (lib/keys.ts). This file holds the conversation, so it goes on when the lesson changes. */
import * as account from "./account"; // GIFT: only used for it.
import * as gift from "./gift"; // GIFT: free answers for a while. lib/gift.ts says how to remove them.
import { aboutCourse, outlook } from "./course";
import * as keys from "./keys";
import { added, align, keep, pending, remove as removeKey, where, type Saves } from "./key-sync";
import { discard, forget, home, model, pick, refuse, type No } from "./tutor-model";
import { phone } from "./power";
import { about, choose, hint, see, tokens, type Screen } from "./screen";

/** In tokens: all that the model can hold, and the parts kept free for its thoughts and its answer. */
const ROOM = 3072, THINK = 1000, ANSWER = 550, KEY = "tutor-here", WANT = "tutor-want", PART = "tutor-at", RUN = "tutor-run", USE = "tutor-use", BACK = "tutor-gift-back" /* GIFT */, REST = 10 * 60_000;

export type Turn = { id: number; q: string; marked: string; topic: string; thought: string; a: string; state: "wait" | "think" | "write" | "done" | "stopped" | "failed"; start: number; thinking: number; /** The hint of an exercise comes from the lesson, not from the model. */ lesson?: boolean; /** The section of the lesson that the question is about. */ part?: string; /** Answered with the learner’s own key. */ own?: boolean; /** Why there is no answer, in words for the learner. */ trouble?: string; /** Another key had to answer. */ moved?: string };
/** unable: this device can’t run the model smoothly (`no` says why), so only the hints of the lesson are left. space: the storage was full during the download. ask: the model isn’t here yet. load: it comes from the internet. wake: it is here and gets ready. */
export type Phase = "ask" | "load" | "wake" | "ready" | "unable" | "space" | "failed";
export type Tutor = { open: boolean; phase: Phase; at: number; left: number | null; turns: Turn[]; /** The first look at the device is done. */ known: boolean; /** Why this device doesn’t get the tutor. */ no: No | null; /** The browser reports little free space. */ tight: boolean; /** A model or a part of it lies here. */ kept: boolean; /** The download waits for the connection. It goes on by itself. */ stuck: boolean; /** The download has ended, and nobody has opened the tutor since. */ fresh: boolean; /** A phone or tablet: only an own key works there. */ phone: boolean; /** What we may know about the learner’s own keys, and the one that answers. */ keys: keys.Note[]; key: keys.Note | null; /** The tutor may change to a key that costs money. */ paid: boolean; /** Where the keys are saved. */ saves: Saves; /** What is left at OpenRouter. */ spare: keys.Left | null; /** What the learner chose. It counts only while there is a key. GIFT: without "gift" before. */ use: "own" | "ours" | "gift"; /** GIFT: the free answers of today, or null if there are none to get. */ gift: gift.Gift | null; /** The way back from OpenRouter: “wait”, or what went wrong. */ link: string };

const first: Tutor = { open: false, phase: "ask", at: 0, left: null, turns: [], known: false, no: null, tight: false, kept: false, stuck: false, fresh: false, phone: false, keys: [], key: null, paid: false, saves: "", spare: null, use: "own", gift: null, link: "" };
/** The answers come from the learner’s own key. */
export const own = (s: Tutor = now) => !!s.key && !gives(s) && !spent(s) && (alone(s) || s.use !== "ours"); // GIFT: was !!s.key && (alone(s) || s.use === "own")
/** GIFT: a free answer comes next. */
export const gives = (s: Tutor = now) => s.use === "gift" && !!s.gift && s.gift.left > 0;
/** GIFT: the free answers are used up, and nothing else can answer by itself. */
export const spent = (s: Tutor = now) => s.use === "gift" && !!s.gift && s.gift.left < 1;
/** The answers come over the internet. GIFT: was own(s), and can be replaced by it. */
export const online = (s: Tutor = now) => own(s) || gives(s);
/** Our own model can’t run here, so nothing shows it. If a part of it is still saved, the learner has to be able to delete it. */
export const alone = (s: Tutor = now) => s.phone || (!!s.no && !s.kept);
let now = first, worker: Worker | null = null, count = 0, began = 0, from = 0, rest = 0, frame = 0;
let job: { id: number; screen: Screen | null; room: number; raw: string; think: boolean } | null = null;
const seen = new Map<number, Screen | null>(), all = new Set<() => void>();
export const watch = (f: () => void) => { all.add(f); return () => { all.delete(f); }; };
export const read = () => now;
export const readFirst = () => first;
const put = (next: Partial<Tutor>) => { now = { ...now, ...next }; all.forEach((f) => f()); };
const edit = (id: number, next: Partial<Turn>) => put({ turns: now.turns.map((t) => (t.id === id ? { ...t, ...next } : t)) });
const live = (t: Turn) => t.state === "wait" || t.state === "think" || t.state === "write";
/** This browser has the model already. */
const here = () => { try { return localStorage.getItem(KEY) === model.id; } catch { return false; } };
const store = (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} };
const stored = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const mark = (is: boolean) => { try { if (is) localStorage.setItem(KEY, model.id); else localStorage.removeItem(KEY); } catch {} };

export function open() {
  clearTimeout(rest); put({ open: true, fresh: false, ...(now.phase === "ask" && !here() ? { at: Number(stored(PART)) || 0 } : {}) });
  // Once downloaded, it wakes up by itself. The download itself always waits for a click.
  if (own()) void look(); void align();
  const go = () => { if (!worker && !online() && !now.phone && now.phase !== "unable") { if (here()) wake(); else void gauge(); } };
  // GIFT: was only go(). Our model waits until it is clear whether it is needed.
  if (gift.on && account.read().user && now.use === "gift") void gift.learn(now.gift).then((g) => { tally(g); if (now.open) go(); }); else { if (gift.on) void gift.learn(now.gift).then(tally); go(); }
}
/** GIFT: what answers, from what the learner chose and what is left. After the last free answer, a free key comes next, or a paid one if the learner allows it, then our model if it is here. */
function wants(g: gift.Gift | null): Tutor["use"] {
  // What was chosen only because the free answers were used up ends when new ones are there.
  if (g && g.left > 0 && stored(BACK)) { store(BACK, null); store(USE, null); }
  const v = stored(USE); if (v === "ours") return "ours"; if (!gift.on || (v === "own" && keys.notes().length)) return "own";
  return g?.left !== 0 ? "gift" : keys.after([]) ? "own" : here() && !phone() ? "ours" : "gift";
}
/** GIFT: notes what is left, and changes to the next one after the last. */
function tally(g: gift.Gift | null) {
  const use = wants(g), next = now.use === "gift" && use === "own" && g?.left === 0 ? keys.after([]) : undefined; if (next) keys.choose(next.id);
  const ours = now.use === "gift" && use === "ours"; put({ gift: g, use, ...held() }); if (ours && now.open && now.phase === "ask") wake();
}
/** Looks at the device without waking the model up, so that a list shows our model only where it runs. */
export function sense() { if (gift.on) void gift.learn(now.gift).then(tally); /* GIFT */ if (!worker && !now.phone && !now.known && now.phase === "ask" && !here()) void gauge(); }
/** Whether the model runs smoothly here. If not, nothing is downloaded and nothing wakes up. */
async function able() {
  if (phone()) return false;
  // The page ended while the model was running, and no other tab has it: the browser crashed, or it was frozen until somebody closed it.
  if (stored(RUN) && !(await navigator.locks?.query().catch(() => null))?.held?.some((l) => l.name === RUN)) { store(RUN, null); refuse("crash"); }
  const { no, space } = await pick(now.at * model.size);
  if (no) { off(no); return false; }
  put({ known: true, tight: !!space }); return true;
}
const off = (no: No) => { store(WANT, null); drop(); put({ phase: "unable", no, known: true, stuck: false, kept: here() || !!stored(PART), turns: now.turns.filter((t) => t.state !== "wait") }); };
async function gauge() { if ((await able()) && !worker && now.phase === "space") put({ phase: "ask" }); }
/** Measures the device again, for example with the charger connected or without a heavy game beside it. */
export function recheck() { forget(); put({ phase: "ask", no: null, known: false }); if (here()) wake(); else void gauge(); }
/** Gives the space of the model back on a device that can’t use it. */
export function free() { mark(false); store(WANT, null); store(PART, null); put({ kept: false, at: 0 }); gone = discard().catch(() => {}); }

/** Notes that the model is running, until it rests. If the note is still there on the next visit, it brought the browser down. */
let rests: (() => void) | null = null;
function runs(on: boolean) {
  if (on === !!rests) return;
  if (!on) { rests!(); rests = null; store(RUN, null); return; }
  store(RUN, "1"); let end = () => {}; const over = new Promise<void>((r) => { end = r; }); rests = end;
  void navigator.locks?.request(RUN, { mode: "shared" }, () => over).catch(() => {});
}

/** While the model answers, this watches the page. A page that hardly moves for ten seconds, or a wait of 75 seconds for the first word, ends the tutor on this device. */
let eye = 0;
function guard() {
  cancelAnimationFrame(eye); let last = 0, span = 0, slow = 0, bad = 0, wait = 0;
  const see = (t: number) => {
    if (!job) return; eye = requestAnimationFrame(see);
    const gap = t - last; last = t; if (gap === t || gap > 15_000 || document.hidden) return; // The computer slept, or the tab was away.
    span += gap; if (gap > 100) slow += gap; if (!job.raw) wait += gap;
    if (wait > 75_000) return tooMuch("slow");
    if (span > 5000) { bad = slow > span * 0.6 ? bad + 1 : 0; span = slow = 0; if (bad === 2) tooMuch("lag"); }
  };
  eye = requestAnimationFrame(see);
}
const tooMuch = (no: No) => { refuse(no); off(no); };
export function close() {
  put({ open: false }); clearTimeout(rest);
  // A model that nobody uses gives its memory back.
  rest = window.setTimeout(() => { if (now.phase === "ready" && !now.turns.some(live)) { drop(); put({ phase: "ask" }); } }, REST);
}
function drop() {
  worker?.terminate(); worker = null; job = null; runs(false); cancelAnimationFrame(eye);
  const ours = (t: Turn) => !t.own && (t.state === "think" || t.state === "write");
  if (now.turns.some(ours)) put({ turns: now.turns.map((t) => (ours(t) ? { ...t, state: "failed" } : t)) });
}

function start(type: "download" | "wake") {
  void navigator.storage?.persist?.(); // Asks the browser not to delete the model by itself.
  worker = new Worker("/tutor/worker.js", { type: "module" });
  worker.onmessage = ({ data }) => hear(data);
  worker.onerror = () => { drop(); put({ phase: "failed" }); };
  worker.postMessage({ type, id: model.id, home, room: ROOM });
}
function wake() {
  if (worker || now.phase === "wake") return; put({ phase: "wake" });
  void able().then((ok) => { if (ok && !worker && now.phase === "wake") { runs(true); start("wake"); } });
}
/** Downloads the model, or goes on where the last download stopped. */
export function load() {
  if (worker) return;
  if (here()) return wake();
  store(WANT, "1"); began = 0; put({ phase: "load", at: Number(stored(PART)) || 0, left: null, stuck: false, fresh: false });
  // After a cancel, the old parts have to be gone first.
  void gone.then(able).then((ok) => { if (ok && !worker && now.phase === "load") start("download"); });
}
/** After a reload or on the next visit, a download goes on by itself, unless the learner paused it. */
export function resume() {
  // What an earlier version of the site has downloaded to a phone only takes its space.
  const read = () => put({ phone: phone(), ...held(), use: wants(now.gift) }); read(); void keys.sweep(); // GIFT: use was stored(USE) === "ours" ? "ours" : "own"
  let person = ""; const greet = () => { const id = account.read().user?.id ?? ""; if (id === person) return; person = id; tally(gift.last()); if (id && now.open) void gift.learn(now.gift).then(tally); }; greet(); const unwatch = account.watch(greet); // GIFT
  const way = keys.returned(); if (way) { put({ link: "wait", open: true }); way.then((id) => { put({ link: "" }); turnTo("own"); void added(id); }, (e) => put({ link: e instanceof keys.Fault ? e.message : "Something went wrong. Try again." })); }
  // Another tab, or logging out, changed the key.
  const other = (e: StorageEvent) => { if (e.key === null || e.key.startsWith("tutor-key") || e.key === USE) read(); };
  addEventListener("storage", other); const login = () => void align(true); addEventListener("tutor-key", read); addEventListener("tutor-login", login); const online = () => { if (pending()) login(); }; addEventListener("online", online); const leave = () => { unwatch(); /* GIFT */ removeEventListener("storage", other); removeEventListener("tutor-key", read); removeEventListener("tutor-login", login); removeEventListener("online", online); };
  if (phone()) { if (here() || stored(WANT) || stored(PART)) free(); return leave; }
  addEventListener("pagehide", () => runs(false));
  if (stored(WANT) && !here()) load();
  // Another tab paused the download, so this one stops as well.
  const heard = (e: StorageEvent) => { if (e.key === KEY && !e.newValue) return empty(); if (e.key === PART && !e.newValue && !here() && now.at < 1) return empty(); if (e.key === WANT && !e.newValue && now.phase === "load" && !here()) { drop(); put({ phase: "ask", stuck: false }); } };
  addEventListener("storage", heard); return () => { leave(); removeEventListener("storage", heard); };
}
/** Stops the download. The parts that have arrived stay, so it goes on from there. */
export function pause() { store(WANT, null); drop(); put({ phase: "ask", stuck: false }); }
let gone: Promise<void> = Promise.resolve();
function empty() {
  drop(); put({ phase: "ask", at: 0, left: null, stuck: false, known: false, turns: now.turns.filter((t) => t.state !== "wait") });
  gone = discard().catch(() => {}); void gone.then(gauge);
}
/** Ends the download and gives its space back. Other tabs hear it, too. */
export function cancel() { if (here()) return; store(WANT, null); store(PART, null); empty(); }
/** What lies in this browser: the whole model, or a part of it (from 0 to 1). */
export const stands = () => ({ here: here(), at: here() ? 1 : Number(stored(PART)) || 0 });
/** Deletes the model, or the part of it that has arrived, also while it runs. */
export function remove() { mark(false); store(WANT, null); store(PART, null); empty(); put({ fresh: false, kept: false }); return gone; }
/** Doesn’t wait for the next try. */
export const retry = () => worker?.postMessage({ type: "now" });
export const seenIt = () => put({ fresh: false });
/** The download has ended. The model wakes up only if somebody waits for it, because it takes a lot of memory. */
function arrived() {
  mark(true); store(WANT, null); store(PART, null); drop();
  const asked = !online() && (now.open || now.turns.some((t) => t.state === "wait")); put({ phase: "ask", at: 1, stuck: false, fresh: !asked }); if (asked) wake();
}

function hear(m: { type: string; id?: number; at?: number; got?: number; all?: number; stuck?: boolean; full?: boolean; text?: string; end?: string; long?: boolean; first?: number; rate?: number }) {
  if (m.type === "progress") {
    if (m.stuck !== undefined) { began = 0; return put({ stuck: m.stuck, left: null }); }
    const at = m.got! / m.all!; store(PART, at.toFixed(4));
    if (!began) { began = performance.now(); from = at; }
    const gone = (performance.now() - began) / 1000, speed = (at - from) / gone;
    put({ at, left: gone > 4 && speed > 0 ? (1 - at) / speed : null });
  } else if (m.type === "here") arrived();
  else if (m.type === "ready") { runs(false); put({ phase: "ready" }); next(); }
  else if (m.type === "missing") { mark(false); store(PART, null); drop(); put({ phase: "ask", at: 0, known: false }); void gauge(); }
  else if (m.type === "failed") { console.warn("Tutor:", m.text); drop(); store(WANT, null); put({ phase: m.full ? "space" : "failed", stuck: false }); }
  else if (!job || m.id !== job.id) return;
  else if (m.type === "text") { job.raw += m.text; frame ||= requestAnimationFrame(show); }
  else if (m.type === "end") { cancelAnimationFrame(frame); show(); weak = m.rate && (m.rate < 4 || m.first! > 45_000) ? weak + 1 : 0; const t = now.turns.find((x) => x.id === m.id);
    // It got lost in its thoughts. Once more, without them.
    if (t && live(t) && !t.a && job.think) { job.think = false; job.raw = ""; return send(); }
    if (t && live(t)) edit(t.id, { state: t.a ? "done" : "failed" }); job = null; runs(false);
    // One slow answer can have another reason. Two in a row mean that it is the device.
    if (weak === 2) { weak = 0; tooMuch("slow"); } else next(); }
  // The count of tokens is an estimate. If it was too low, send less of the lesson.
  else if (m.type === "error" && m.long && !job.raw && job.room > 200) { job.room /= 2; send(); }
  else if (m.type === "error") { console.warn("Tutor:", m.text); edit(job.id, { state: "failed" }); job = null; runs(false); next(); }
}
let weak = 0;
/** Splits what has arrived into the thoughts and the answer, once per frame. */
function show() {
  frame = 0; if (!job) return;
  const t = now.turns.find((x) => x.id === job!.id); if (!t || !live(t)) return;
  const m = job.raw.match(/<think>([\s\S]*?)(<\/think>|$)/), thought = (m?.[1] ?? "").trim(), a = job.raw.replace(/<think>[\s\S]*?(<\/think>|$)/, "").trim();
  const partial = !m && "<think>".startsWith(job.raw.trim());
  if (partial) return;
  edit(t.id, { thought, a, state: a ? "write" : "think", thinking: a && t.thinking ? t.thinking : performance.now() - t.start });
}

const rules = (s: Screen | null, text: string, marked: string, q: string) => `You are the tutor of NeuralGrad, a course for complete beginners. ${s ? `The learner is reading the lesson "${s.lesson}", topic "${s.topic}". The text of the screen is below.` : "The learner has finished a lesson."}
Answer the learner's question from this text, with its example and its numbers. Judge the question first: if it is simple, answer in one to three sentences. If it asks why or how, or needs several steps, explain it in detail, in at most 250 words. Use short sentences and simple words. If the text doesn't answer the question, say so first, and then answer it. If you aren't sure, say that. Write formulas between $ signs.${aboutCourse(q) ? ` ${outlook.brief}` : ""}${text && `\n\n=== SCREEN ===\n${text}`}${marked && `\n\n=== THE LEARNER MARKED THIS ===\n${marked}`}`;
/** Beside the question, a small model follows a rule best. Longer rules made the answers worse. */
const remind = "\n\n(Reply in simple English.)", steps = "\n\n(Reply in simple English. If there is something to calculate, write the formula first, then put the numbers in, step by step.)";

function next() {
  const t = now.phase === "ready" && !job && now.turns.find((x) => x.state === "wait");
  if (!t) return;
  job = { id: t.id, screen: seen.get(t.id) ?? null, room: 1100, raw: "", think: true }; seen.delete(t.id);
  edit(t.id, { state: "think", start: performance.now() }); runs(true); guard(); send();
}
function send() {
  const { id, screen, room, think } = job!, end = think ? remind : steps, spare = ANSWER + (think ? THINK : 0), at = now.turns.findIndex((x) => x.id === id), t = now.turns[at], old = now.turns[at - 1];
  const past = old?.topic === t.topic && old.a ? [{ role: "user", content: old.q.slice(0, 300) }, { role: "assistant", content: old.a.slice(0, 700) }] : [];
  const fixed = tokens(rules(screen, "", t.marked, t.q) + t.q + end + past.map((m) => m.content).join("")) + 40;
  const text = screen ? choose(screen, `${t.q} ${t.marked}`, Math.min(room, ROOM - spare - fixed)) : "";
  worker!.postMessage({ type: "ask", id, think, tokens: spare, messages: [{ role: "system", content: rules(screen, text, t.marked, t.q) }, ...past, { role: "user", content: t.q + end }] });
}

/** No prompt keeps a small model from giving an exercise away, often with wrong numbers. So the hint comes from the lesson. */
const wantsAnswer = (q: string) => /\bexercise|(final|right|correct) answer|(give|tell|show) me the (answer|solution)|solve (this|it|the)|homework/i.test(q);

export async function ask(q: string, marked = "") {
  const screen = see(), t: Turn = { id: ++count, q: q.slice(0, 1200), marked: marked.slice(0, 600), topic: screen?.topic ?? "", thought: "", a: "", state: "wait", start: 0, thinking: 0, part: screen ? about(screen, `${q} ${marked}`) : "" };
  if (wantsAnswer(q)) {
    const h = await hint();
    if (h) return put({ turns: [...now.turns, { ...t, state: "done", lesson: true, a: `I won’t give the answer away, but this hint for **${h.name}** helps:\n${h.text}\nTry it. If it isn’t right yet, the exercise shows you what went wrong.` }] });
  }
  if (spent()) return; // GIFT
  if (online()) { put({ turns: [...now.turns, { ...t, own: true, state: "think", start: performance.now() }] }); return void far(t, screen); }
  if (now.phase === "unable") return put({ turns: [...now.turns, { ...t, state: "done", lesson: true, a: "This exercise has no hint. Try it, and it shows you what went wrong." }] });
  seen.set(t.id, screen); put({ turns: [...now.turns, t] });
  if (now.phase === "ask" && here()) wake();
  next();
}
export function stop() {
  const t = now.turns.find(live); if (!t) return;
  if (mine?.id === t.id) mine.end.abort(); else if (job?.id === t.id) worker?.postMessage({ type: "stop" });
  edit(t.id, { state: "stopped" });
}
/** Asks the provider of the learner’s own key. */
let mine: { id: number; end: AbortController } | null = null;
async function far(t: Turn, screen: Screen | null) {
  const end = new AbortController(), got = { a: "", thought: "" }; mine = { id: t.id, end }; let soon = 0;
  const past = now.turns.filter((x) => x.id !== t.id && x.topic === t.topic && x.a && !x.lesson && x.state === "done").slice(-3).flatMap((x): keys.Line[] => [{ role: "user", content: x.q }, { role: "assistant", content: x.a.slice(0, 2000) }]);
  /** The question, if it still waits for this answer. */
  const still = () => now.turns.find((x) => x.id === t.id && live(x));
  const show = () => { cancelAnimationFrame(soon); soon = 0; const x = still(); if (!x) return; const a = got.a.replace(/<think>[\s\S]*?(<\/think>|$)/, "").trim(); edit(t.id, { a, thought: got.thought.trim(), state: a ? "write" : "think", thinking: a && x.thinking ? x.thinking : performance.now() - x.start }); };
  let trouble = "The model sent no answer. Ask again.";
  const system = keys.rules(screen, screen ? choose(screen, `${t.q} ${t.marked}`, 6000) : "", t.marked), first = now.key!, free = gives() ? now.gift : null /* GIFT */, tried: Parameters<typeof keys.after>[0] = [];
  const hears = (text: string, thought: boolean) => { got[thought ? "thought" : "a"] += text; soon ||= requestAnimationFrame(show); };
  // GIFT: this block, and “if (!free || next)” below.
  let next: keys.Note | undefined, rest = free;
  if (free) {
    try { await gift.answer(free, screen, screen ? choose(screen, `${t.q} ${t.marked}`, 6000) : "", t.marked, [...past, { role: "user", content: t.q }], end.signal, hears, (g) => { rest = g; }); show(); if (still()?.a) edit(t.id, { state: "done" }); }
    catch (e) { show(); trouble = e instanceof keys.Fault ? e.message : "The connection broke. Ask again."; if (e instanceof keys.Fault && e.out && !got.a && still() && (next = keys.after([]))) edit(t.id, { moved: `${trouble} ${keys.called(next)} answers now.` }); }
    tally(rest);
  }
  if (!free || next) for (let n: keys.Note | undefined = next ?? first; n; ) {
    try { await keys.answer(n, system, [...past, { role: "user", content: t.q }], end.signal, hears); show(); if (still()?.a) edit(t.id, { state: "done" }); break; }
    catch (e) {
      show(); trouble = e instanceof keys.Fault ? e.message : "The connection broke. Ask again.";
      // This key is used up, so the next one answers, and stays the chosen one.
      let other: keys.Note | undefined; if (e instanceof keys.Fault && e.out && !got.a && still()) { tried.push({ key: n, out: e.out }); other = keys.after(tried); }
      if (other) { got.thought = ""; keys.choose(other.id); put(held()); edit(t.id, { moved: `${keys.called(next ?? first)} is used up, so ${keys.called(other)} answers now.` }); }
      n = other;
    }
  }
  if (still()) { if (tried.length > 1) { trouble = "None of these keys can answer now. Their limits or credits are used up."; keys.choose((next ?? first).id); } edit(t.id, { state: "failed", trouble, moved: undefined }); }
  if (mine?.id === t.id) mine = null;
  put(held()); void look();
}
const held = () => ({ keys: keys.notes(), key: keys.note(), paid: keys.paid(), saves: where() });
/** Asks OpenRouter what is left. Without an answer, the last one stays. */
export async function look() { try { put({ spare: await keys.left() }); } catch {} }
/** Chooses between our model and the own key. Our model gives its memory back when nobody needs it. */
export function turnTo(use: Tutor["use"]) {
  stop(); store(USE, use); store(BACK, now.gift?.left === 0 ? "1" : null); /* GIFT */ put({ use: wants(now.gift), ...held() }); // GIFT: was only use
  if (online()) { clearTimeout(rest); if (now.phase === "ready" || now.phase === "wake") { drop(); put({ phase: "ask" }); } }
  else if (now.open) open();
}
export async function addKey(who: keys.Who, key: string, brief: boolean, model: string) { await keys.check(who, key); const id = await keys.save(who, key, brief, model); put({ link: "" }); turnTo("own"); void look(); if (!brief) void added(id); }
export async function dropKey(id: string) { stop(); await removeKey(id); turnTo("own"); }
export { align as alignKeys, keep as keepKeys };
export function useKey(id: string) { keys.choose(id); turnTo("own"); }
export function setModel(id: string, model: string) { keys.change(id, { model }); put(held()); }
export function allowPaid(is: boolean) { keys.allow(is); put(held()); }
/** Asks a question once more, with another key or with our model (“ours”). */
export function askWith(id: number, key: string) { if (key === "ours") turnTo("ours"); else useKey(key); again(id); }

/** Asks the last question once more, about what is on the screen now. */
export function again(id: number) {
  const t = now.turns.find((x) => x.id === id); if (!t || now.turns.some(live)) return;
  put({ turns: now.turns.filter((x) => x.id !== id) }); void ask(t.q, t.marked);
}
export function clear() { stop(); seen.clear(); put({ turns: [] }); }
