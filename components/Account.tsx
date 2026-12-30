"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { back, logOut, read, readFirst, Trouble, watch } from "@/lib/account";
import { Arrow } from "./Arrow";
import { Board } from "./Board";
import { Fit } from "./Fit";

/** The page of the learner. It is also where Google and GitHub send them back. */
export function Account({ tasks }: { tasks: Record<string, string> }) {
  const { user } = useSyncExternalStore(watch, read, readFirst);
  const router = useRouter(), [coming, setComing] = useState(false), [ready, setReady] = useState(false), [trouble, setTrouble] = useState(""), [risk, setRisk] = useState(false), [busy, setBusy] = useState(false);
  // After Google or GitHub, the learner only passes through here on the way to the main page.
  useEffect(() => {
    setComing(location.search.includes("neon_auth_session_verifier"));
    back().then((came) => { if (came) router.replace("/"); else setReady(true); }, (e) => { setTrouble(e instanceof Trouble ? e.message : "Something went wrong. Try again."); setReady(true); });
  }, [router]);
  const leave = async (anyway: boolean) => { setBusy(true); setTrouble(""); try { await logOut(anyway); setRisk(false); } catch { setRisk(true); setTrouble("The newest progress isn’t in your account yet. If you log out now, this browser forgets it."); } setBusy(false); };

  if (!ready) return <div className="entry-in" aria-busy>{coming && <><div className="entry-side" /><div className="entry-form swap-in"><h1>Logging you in…</h1><p className="entry-lead" role="status">This takes a moment.</p></div></>}</div>;
  if (!user) return (
    <div className="entry-in">
      <div className="entry-side"><Fit at={0.06} word={"See you\nsoon"} /></div>
      <div className="entry-form"><h1>You are logged out</h1><p className="entry-lead">The lessons are open without an account, too. Log in to see your progress here.</p><p className="entry-trouble" role="alert">{trouble}</p><Link className="btn big" href="/login">Log in<Arrow /></Link><div className="entry-links"><p>New here? <Link href="/signup">Create an account</Link></p></div></div>
    </div>
  );
  return <Board user={user} tasks={tasks} out={<><p className="entry-trouble" role="alert">{trouble}</p><button type="button" className="btn quiet" disabled={busy} onClick={() => leave(risk)}>{busy ? "Logging out…" : risk ? "Log out and lose the newest progress" : "Log out"}</button></>} />;
}
