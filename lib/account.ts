import { empty, merge, same, type Progress } from "./merge";
import { forget } from "./keys";
import { restore, snapshot, wipe } from "./place";

/** Sign-in and saved progress. Neon keeps both; the browser talks only to /api/ on this site (worker/index.mjs). Learners without an account never cause a request. */
export type User = { id: string; name: string; email: string };
type State = { user: User | null; /** saved: everything is in the account. */ sync: "saved" | "saving" | "waiting" };
/** Shows “Log in” in the header and in the contents, and “Sign up” on the main page. */
export const linked: boolean = true;
/** The buttons of Google and GitHub. Both use our own credentials, which are kept in Neon. */
export type Social = "google" | "github";
export const socials: { id: Social; name: string; on: boolean }[] = [{ id: "google", name: "Google", on: true }, { id: "github", name: "GitHub", on: true }];

const WHO = "neuralgrad-user", OWNER = "neuralgrad-owner", SYNCED = "neuralgrad-synced";
const get = <T,>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(k) ?? "null"); } catch { return null; } };
const put = (k: string, v: unknown) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const none: State = { user: null, sync: "saved" };
let state = none, awake = false; const heard = new Set<() => void>();
const set = (s: Partial<State>) => { state = { ...state, ...s }; if ("user" in s) document.documentElement.toggleAttribute("data-in", !!s.user); heard.forEach((f) => f()); };
export const read = () => state, readFirst = () => none, watch = (f: () => void) => { heard.add(f); return () => { heard.delete(f); }; };

const SAYS: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "The email or the password isn’t right.", INVALID_PASSWORD: "The email or the password isn’t right.", INVALID_EMAIL: "This doesn’t look like an email address.",
  USER_ALREADY_EXISTS: "This email already has an account. Log in instead.", USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "This email already has an account. Log in instead.",
  PASSWORD_TOO_SHORT: "The password needs at least 8 characters.", PASSWORD_TOO_LONG: "The password is too long. 128 characters are the limit.", PASSWORD_COMPROMISED: "This password appears in a known leak. Choose another one.",
  INVALID_OTP: "This code isn’t right. Look at the newest email.", OTP_EXPIRED: "This code is too old. Ask for a new one.", TOO_MANY_ATTEMPTS: "Too many tries with this code. Ask for a new one.",
  NOT_READY: "Accounts aren’t open yet. Everything on the site works without one.", OFFLINE: "There is no connection. Check your internet and try again.", BUSY: "The server didn’t answer. Try again in a moment.", TOO_MANY: "Too many tries. Wait a minute, and then try again.",
};
export class Trouble extends Error { constructor(public code: string) { super(SAYS[code] ?? "Something went wrong. Try again."); } }

export async function send<T = { user: User | null; signed: boolean; url?: string }>(path: string, body?: unknown, method = body ? "POST" : "GET"): Promise<T> {
  const text = body ? JSON.stringify(body) : undefined;
  let r: Response; try { r = await fetch(`/api/${path}`, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: text, /* A save also arrives when the learner closes the page, if it is small enough for that. The limit of browsers counts bytes, not letters. */ keepalive: method === "PUT" && !!text && new Blob([text]).size < 60_000 }); } catch { throw new Trouble("OFFLINE"); }
  const d = await r.json().catch(() => ({})); if (!r.ok) throw new Trouble(r.status === 429 ? "TOO_MANY" : d.code ?? (r.status === 404 ? "NOT_READY" : "BUSY")); return d;
}

/** The own key of the tutor belongs to one person, so it goes when they do. */
const dropKey = async () => { await forget(); dispatchEvent(new Event("tutor-key")); };
/** The learner is in. What this browser already has moves into the account, unless it belongs to somebody else. */
async function enter(user: User) {
  const owner = get<string>(OWNER); if (owner && owner !== user.id) { wipe(); await dropKey(); } if (owner !== user.id) put(SYNCED, null);
  put(OWNER, user.id); put(WHO, user); set({ user }); dispatchEvent(new Event("tutor-login")); await sync(true);
}
const arrive = async () => { const d = await send("auth/get-session"); if (d.signed && d.user) { await enter(d.user); return true; } return false; };

/** Each of these returns true when the learner is in, and false when a code from the email is still missing. */
export const signUp = async (name: string, email: string, password: string) => (await send("auth/sign-up/email", { name, email, password })).signed && arrive();
export async function logIn(email: string, password: string) {
  try { await send("auth/sign-in/email", { email, password }); } catch (e) { if (e instanceof Trouble && e.code === "EMAIL_NOT_VERIFIED") { await sendCode(email); return false; } throw e; }
  if (!(await arrive())) throw new Trouble("BUSY"); return true;
}
export const sendCode = (email: string, reset = false) => send("auth/email-otp/send-verification-otp", { email, type: reset ? "forget-password" : "email-verification" });
export async function confirm(email: string, otp: string, password: string) { const d = await send("auth/email-otp/verify-email", { email, otp }); if (!d.signed || !(await arrive())) await logIn(email, password); }
export async function newPassword(email: string, otp: string, password: string) { await send("auth/email-otp/reset-password", { email, otp, password }); await logIn(email, password); }
export async function withSocial(provider: Social) { const d = await send("auth/sign-in/social", { provider }); if (!d.url || new URL(d.url).protocol !== "https:") throw new Trouble("BUSY"); location.assign(d.url); }
/** Google or GitHub sends the learner back with a word in the address that opens the session once. True: this was such a way back, and the learner is in. */
export async function back() {
  const q = new URLSearchParams(location.search), v = q.get("neon_auth_session_verifier"); if (!v) return false;
  history.replaceState(null, "", location.pathname); const d = await send(`auth/get-session?neon_auth_session_verifier=${encodeURIComponent(v)}`); if (!d.signed || !d.user) return false; await enter(d.user); return true;
}
/** The name in the greeting and in the header. */
export async function rename(name: string) { await send("auth/update-user", { name }); if (!state.user) return; const user = { ...state.user, name }; put(WHO, user); set({ user }); }
/** Saves everything first. Afterwards the browser forgets it, because the next person here may be someone else. */
export async function logOut(anyway = false) {
  if (!anyway) { await sync(); if (state.sync !== "saved" || !state.user) throw new Trouble("BUSY"); }
  try { await send("auth/sign-out", {}); } catch (e) { if (!anyway) throw e; }
  await dropKey(); calm(); wipe(); for (const k of [WHO, OWNER, SYNCED]) put(k, null); set(none);
}

let soon = 0, due = Infinity, running: Promise<void> | null = null, pulled = 0, failed = 0;
/** One save for everything that happens within a minute. Leaving the page saves at once, and until then the browser has it all. */
const WORK = 60_000, PLACE = 600_000;
const later = (wait: number) => { const at = Date.now() + wait; if (at >= due) return; clearTimeout(soon); due = at; soon = window.setTimeout(() => sync(), wait); };
const calm = () => { clearTimeout(soon); due = Infinity; };
/** Brings this browser and the account to the same state. */
export function sync(pull = false): Promise<void> {
  calm(); if (!state.user) return Promise.resolve();
  if (running) return running.then(() => sync(pull));
  const work = async () => {
    set({ sync: "saving" });
    try {
      let known = get<{ rev: number; data: Progress }>(SYNCED), fresh = pull || !known, full = !known;
      for (let i = 0; i < 4; i++) {
        let there = known?.data ?? empty(), rev = known?.rev ?? 0;
        if (fresh) { // If nothing changed since the last time, the answer is only that.
          const d = await send<{ data: Progress | null; rev: number; same?: boolean }>(full ? "progress" : `progress?known=${rev}`); if (!d.same) { /* No row: nothing was removed there, so nothing may be removed here. */ if (!d.data) known = null; there = { ...empty(), ...d.data }; rev = d.rev; } pulled = Date.now(); }
        // Between reading and writing here nothing can change, because no step waits.
        const mine = snapshot(), all = merge(known?.data ?? empty(), mine, there); if (!same(all, mine)) restore(all);
        // After opening a page, a new place in a text is no reason to write. It waits for the next real work, for leaving, or for ten minutes.
        if (pull && !same(all, there) && same({ ...all, spots: {} }, { ...there, spots: {} })) { put(SYNCED, { rev, data: there }); failed = 0; set({ sync: "saved" }); later(PLACE); return; }
        if (!same(all, there)) { try { rev = (await send<{ rev: number }>("progress", { data: all, rev }, "PUT")).rev; } catch (e) { if (e instanceof Trouble && e.code === "CHANGED") { fresh = full = true; continue; } throw e; } }
        put(SYNCED, { rev, data: all }); failed = 0; set({ sync: "saved" }); return;
      }
      throw new Trouble("BUSY");
    } catch (e) {
      // The session has ended. The progress stays here, and goes on into the account after the next login.
      if (e instanceof Trouble && e.code === "SIGNED_OUT") { put(WHO, null); set(none); } else { set({ sync: "waiting" }); /* A server in trouble gets fewer and fewer requests, and not from everybody at the same moment. */ later(Math.min(960_000, 60_000 * 2 ** failed++) * (0.75 + Math.random() / 2)); }
    }
  };
  const turn = async () => { if (navigator.locks) await navigator.locks.request("neuralgrad-progress", work); else await work(); };
  return (running = turn().finally(() => { running = null; }));
}

/** Runs before the first paint, so a learner who is logged in never sees “Log in” flash. */
export const earlyIn = `try{if((localStorage.getItem("${WHO}")||"null")!=="null")document.documentElement.dataset.in=""}catch{}`;
/** Called once, by the layout. */
export function wake() {
  if (awake) return; awake = true;
  const user = get<User>(WHO); if (user) { set({ user }); void sync(true); }
  addEventListener("progress", (e) => { if (state.user && !failed) later((e as unknown as CustomEvent<{ small?: boolean } | null>).detail?.small ? PLACE : WORK); });
  document.addEventListener("visibilitychange", () => { if (state.user) void sync(document.visibilityState === "visible" && Date.now() - pulled > 120_000); });
  addEventListener("online", () => { if (state.sync === "waiting") void sync(true); });
  // Another tab logged in or out.
  addEventListener("storage", (e) => { if (e.key === WHO) set({ user: get<User>(WHO) }); });
}
