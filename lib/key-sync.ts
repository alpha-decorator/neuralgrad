/** The learner’s own API keys in their account (worker/keys.mjs), so that the tutor works on every device after logging in. Learners without an account never cause a request. */
import { read, send, Trouble } from "./account";
import * as keys from "./keys";

/** all: the keys are saved in the account. one: the learner wants them only on this device. Empty: no account, or it can’t be reached. */
export type Saves = "" | "all" | "one";
let saves: Saves = "", asked = 0, whose = "";
export const where = () => (read().user?.id === whose ? saves : "");
const GONE = "tutor-keys-gone", tell = () => dispatchEvent(new Event("tutor-key"));
const gone = (): string[] => { try { const l = JSON.parse(localStorage.getItem(GONE) ?? "[]"); return Array.isArray(l) ? l : []; } catch { return []; } }, setGone = (l: string[]) => { try { if (l.length) localStorage.setItem(GONE, JSON.stringify(l)); else localStorage.removeItem(GONE); } catch {} };
/** Something removed here is still in the account. */
export const pending = () => gone().length > 0;
const alone = <T,>(f: () => Promise<T>): Promise<T> => (navigator.locks ? navigator.locks.request("neuralgrad-keys", f) as Promise<T> : f());
/** Keys that may go into the account. */
const mine = () => keys.notes().filter((n) => !n.cloud && !n.brief && !keys.providers[n.who].stay);
async function give(n: keys.Note) { const { id } = await send<{ id: string }>("keys", { do: "add", who: n.who, model: n.model, key: await keys.unlock(n) }); keys.change(n.id, { cloud: id }); }

/** Brings this browser and the account together. Called when the tutor is opened, and asks at most every ten minutes. */
export async function align(now = false) {
  const me = read().user?.id; if (!me) return; if (!now && whose === me && Date.now() - asked < 600_000) return; asked = Date.now();
  try {
    await alone(async () => {
      const still = () => read().user?.id === me;
      // What was removed here without a connection goes first, or it would come back.
      for (const id of gone()) { await send("keys", { do: "drop", id }); setGone(gone().filter((x) => x !== id)); }
      const d = await send<{ only: boolean; keys: { id: string; who: keys.Who; model: string; key?: string }[] }>(`keys?have=${keys.notes().flatMap((n) => n.cloud ?? []).join(",")}`); if (!still()) return;
      // Removed on another device, or no longer wanted in the account.
      for (const n of keys.notes()) if (n.cloud && !d.keys.some((k) => k.id === n.cloud)) await keys.forget(n.id);
      for (const k of d.keys) {
        if (!k.key || !keys.providers[k.who]?.on || keys.notes().some((n) => n.cloud === k.id)) continue;
        const same = keys.notes().filter((n) => n.who === k.who); let twin: keys.Note | undefined; for (const n of same) if (!n.brief && await keys.unlock(n).catch(() => "") === k.key) twin = n;
        if (!still()) return;
        if (twin) keys.change(twin.id, { cloud: k.id }); else if (keys.providers[k.who].several || !same.some((n) => n.brief)) await keys.save(k.who, k.key, false, k.model, k.id);
      }
      saves = d.only ? "one" : "all"; whose = me;
      if (!d.only) for (const n of mine()) { if (!still()) return; await give(n); }
    });
  } catch { asked = 0; /* The keys here go on working, and the next opening tries again. */ }
  tell();
}
/** A new key goes into the account at once, before anything there could take its place. */
export async function added(id: string) {
  const n = mine().find((x) => x.id === id);
  if (n && where() === "all") try { await alone(() => give(n)); } catch {}
  await align(true);
}
/** Removes a key here and, as soon as there is a connection, from the account and the other devices. */
export async function remove(id: string) { const n = keys.notes().find((x) => x.id === id); if (n?.cloud) setGone([...gone(), n.cloud]); await keys.forget(id); if (n?.cloud) void align(true); }
/** “Only this device” deletes the keys in the account, and keeps those here. */
export async function keep(at: "all" | "one") {
  try {
    await alone(async () => {
      const had = keys.notes().filter((n) => n.cloud); if (at === "one") for (const n of had) keys.change(n.id, { cloud: undefined });
      try { await send("keys", { do: "only", is: at === "one" }); } catch (e) { for (const n of had) keys.change(n.id, { cloud: n.cloud }); throw e; }
      saves = at;
    });
  } catch (e) { throw new keys.Fault(e instanceof Trouble ? e.message : "Something went wrong. Try again."); }
  if (at === "all") await align(true); else tell();
}
