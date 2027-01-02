/** TEMPORARY: some free answers of Claude a day (the page never names the model: the user asked for this) for each learner with an account, paid from our own credit. Afterwards the tutor changes to a key of the learner or to our own model.
 *
 * To stop it at once, without a new version: npx wrangler secret delete GIFT_KEY
 * To hide it: set `on` to false, build and deploy.
 * To remove it: delete lib/gift.ts, components/TutorGift.tsx, worker/gift.mjs and db/gift.sql, then search for “GIFT” in lib, components, worker, app and chat-test. Each place says what stood there before, or can simply be deleted. In Neon, run the two lines at the top of db/gift.sql. */
import { read } from "./account";
import { Fault, type Line } from "./keys";
import type { Screen } from "./screen";

export const on: boolean = true;
/** For learners without an account. Everybody else sees the number from the database. */
export const DAILY = 10, NAME = "Free answers";
/** left: answers that are left today. over: our credit has run out. */
export type Gift = { left: number; of: number; over?: boolean };

const KEY = "tutor-gift", day = () => new Date().toISOString().slice(0, 10), who = () => read().user?.id;
let asked = 0, whose = "";
/** What was known the last time, so that nothing jumps when the tutor opens. On a new day, all answers are back. */
export function last(): Gift | null {
  if (!on || !who()) return null;
  try { const g = JSON.parse(localStorage.getItem(KEY) ?? "null"); return g?.who === who() ? { left: g.day === day() ? g.left : g.of, of: g.of } : null; } catch { return null; }
}
const keep = (g: Gift | null) => { try { if (g && !g.over) localStorage.setItem(KEY, JSON.stringify({ ...g, who: who(), day: day() })); else localStorage.removeItem(KEY); } catch {} return g; };
/** Asks what is left, at most every ten minutes. `now` is the answer until then, and also without a connection. */
export async function learn(now: Gift | null): Promise<Gift | null> {
  const me = who(); if (!on || !me) return null;
  const turn = `${me} ${day()}`; if (whose === turn && Date.now() - asked < 600_000) return now; whose = turn; asked = Date.now();
  let r: Response; try { r = await fetch("/api/gift"); } catch { asked = 0; return now; }
  if (who() !== me) return null;
  return keep(r.ok ? await r.json().catch(() => null) : null);
}

/** Streams an answer, as `answer` in lib/keys.ts does. Gives back what is left. */
export async function answer(now: Gift, screen: Screen | null, text: string, marked: string, lines: Line[], signal: AbortSignal, hear: (text: string, thought: boolean) => void, /** Called as soon as the answer is counted. */ count: (g: Gift) => void) {
  let r: Response; try { r = await fetch("/api/gift", { method: "POST", signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lesson: screen?.lesson, topic: screen?.topic, text, marked, lines }) }); }
  catch (e) { if (signal.aborted) throw e; throw new Fault("There is no connection. Check your internet and try again."); }
  const set = (g: Gift) => { keep(g); count(g); };
  if (!r.ok) {
    const { code } = await r.json().catch(() => ({}));
    if (code === "GIFT_USED") { set({ ...now, left: 0 }); throw new Fault("Your free answers for today are used up.", "limit"); }
    if (code === "GIFT_OVER" || code === "NOT_READY") { set({ ...now, left: 0, over: true }); throw new Fault("The free answers have ended.", "credit"); }
    if (code === "SIGNED_OUT") throw new Fault("You are logged out. Log in again for your free answers.");
    asked = 0; throw new Fault("The tutor has a problem at the moment. Try again soon.");
  }
  const left = Number(r.headers.get("X-Gift-Left")); set({ ...now, left: Number.isFinite(left) ? left : now.left - 1 });
  const from = r.body!.pipeThrough(new TextDecoderStream()).getReader(); let rest = "", why = "";
  const take = (line: string) => {
    if (!line.startsWith("data:")) return; let d; try { d = JSON.parse(line.slice(5)); } catch { return; }
    if (d.type === "error") throw new Fault("The tutor has a problem at the moment. Try again soon.");
    if (d.type === "message_delta") why = d.delta?.stop_reason ?? why;
    if (d.type === "content_block_delta") { if (d.delta.type === "text_delta") hear(d.delta.text, false); else if (d.delta.type === "thinking_delta") hear(d.delta.thinking, true); }
  };
  for (;;) { const { done, value } = await from.read(); rest += value ?? ""; const all = rest.split(/\r?\n/); rest = done ? "" : all.pop()!; all.forEach(take); if (done) break; }
  if (why === "refusal") throw new Fault("The tutor didn’t want to answer this question. Ask it in another way.");
}
