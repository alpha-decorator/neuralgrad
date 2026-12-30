"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { back, logOut, read, readFirst, sync, Trouble, watch } from "@/lib/account";
import { books } from "@/lib/course";
import { latest, tally } from "@/lib/place";
import { Arrow } from "./Arrow";
import { firstName, Fit } from "./Fit";

const lessons = Object.values(books).flatMap((b) => b.lessons), start = lessons[0];
const count = (n: number, one: string) => `${n.toLocaleString("en")} ${one}${n === 1 ? "" : "s"}`;

/** The page of the learner: what is done, where to go on, and the way out. */
export function Account() {
  const { user, sync: how } = useSyncExternalStore(watch, read, readFirst);
  const router = useRouter(), [coming, setComing] = useState(false), [ready, setReady] = useState(false), [trouble, setTrouble] = useState(""), [risk, setRisk] = useState(false), [busy, setBusy] = useState(false), [seen, setSeen] = useState({ topics: 0, tasks: 0, path: null as string | null });
  // After Google or GitHub, the learner only passes through here on the way to the main page.
  useEffect(() => {
    setComing(location.search.includes("neon_auth_session_verifier"));
    back().then((came) => { if (came) router.replace("/"); else setReady(true); }, (e) => { setTrouble(e instanceof Trouble ? e.message : "Something went wrong. Try again."); setReady(true); });
  }, [router]);
  useEffect(() => { const look = () => setSeen({ ...tally(), path: latest() }); look(); addEventListener("solved", look); return () => removeEventListener("solved", look); }, [how]);
  const leave = async (anyway: boolean) => { setBusy(true); setTrouble(""); try { await logOut(anyway); setRisk(false); } catch { setRisk(true); setTrouble("The newest progress isn’t in your account yet. If you log out now, this browser forgets it."); } setBusy(false); };
  const next = lessons.find((l) => l.href === seen.path), all = lessons.reduce((n, l) => n + l.topics.length, 0);

  if (!ready) return <div className="entry-in" aria-busy>{coming && <><div className="entry-side" /><div className="entry-form swap-in"><h1>Logging you in…</h1><p className="entry-lead" role="status">This takes a moment.</p></div></>}</div>;
  if (!user) return (
    <div className="entry-in">
      <div className="entry-side"><Fit at={0.06} word={"See you\nsoon"} /></div>
      <div className="entry-form"><h1>You are logged out</h1><p className="entry-lead">The lessons are open without an account, too. Log in to see your progress here.</p><p className="entry-trouble" role="alert">{trouble}</p><Link className="btn big" href="/login">Log in<Arrow /></Link><div className="entry-links"><p>New here? <Link href="/signup">Create an account</Link></p></div></div>
    </div>
  );
  return (
    <div className="entry-in">
      <div className="entry-side"><Fit at={Math.max(0.06, Math.min(1, seen.topics / all))} word={firstName(user.name) || "Hello"} /></div>
      <div className="entry-form">
        <h1>Hello, {user.name || user.email}</h1>
        <p className="entry-lead">{seen.topics || seen.tasks ? <>You have finished <b>{count(seen.topics, "topic")}</b> and solved <b>{count(seen.tasks, "exercise")}</b>.</> : "Your progress will stand here after the first topic."}</p>
        <Link className="btn big" href={next?.href ?? start.href}>{next ? `Go on with ${next.name}` : "Start the first lesson"}<Arrow /></Link>
        <dl className="entry-facts">
          <div><dt>Email</dt><dd>{user.email}</dd></div>
          <div><dt>Progress</dt><dd role="status">{how === "saved" ? "Saved in your account" : how === "saving" ? "Saving" : <>Saved here, not yet in your account<button type="button" onClick={() => sync(true)}>Try again</button></>}</dd></div>
        </dl>
        <p className="entry-trouble" role="alert">{trouble}</p>
        <button type="button" className="btn quiet" disabled={busy} onClick={() => leave(risk)}>{busy ? "Logging out…" : risk ? "Log out and lose the newest progress" : "Log out"}</button>
      </div>
    </div>
  );
}
