"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { linked, read, readFirst, watch } from "@/lib/account";
import { finished } from "@/lib/place";
import { groups } from "@/lib/subjects";

const lessons = groups.flatMap((g) => g.subjects).flatMap((s) => [...s.lessons, ...s.deep]), total = lessons.reduce((n, l) => n + l.topics.length, 0);
const part = () => lessons.reduce((n, l) => { const done = finished(l.href); return n + l.topics.filter((t) => done.includes(t.id)).length; }, 0) / total;
/** The ring around the letter: how much of the course is finished, with the ball of the logo at its end. */
function Ring() {
  const [at, setAt] = useState(0);
  useEffect(() => { const f = () => setAt(Math.min(1, part())); f(); for (const e of ["progress", "solved"]) addEventListener(e, f); return () => { for (const e of ["progress", "solved"]) removeEventListener(e, f); }; }, []);
  return <svg className="who-ring" viewBox="0 0 44 44" style={{ "--at": at } as CSSProperties} aria-hidden><circle cx="22" cy="22" r="19.500" /><circle className="run" cx="22" cy="22" r="19.500" pathLength="1" /><g><circle className="ball" cx="22" cy="2.500" r="3" /></g></svg>;
}

/** The letter of the learner in its ring. */
const Face = ({ of }: { of: string }) => <span className="face" aria-hidden><Ring />{of.trim().charAt(0).toUpperCase()}</span>;

/** The account in the header: “Log in”, or the first letter of the learner’s name. “Sign up” is on the login page. */
export function Who() {
  const { user } = useSyncExternalStore(watch, read, readFirst), path = usePathname();
  if (user) return <Link className="who on" href="/account" aria-label={`Your account, ${user.name || user.email}`} aria-current={path === "/account" ? "page" : undefined}><Face of={user.name || user.email} /></Link>;
  // The two pages link to each other below the form.
  if (!linked || path === "/login" || path === "/signup") return null;
  return <Link className="who out" href="/login">Log in</Link>;
}
/** The same as a link in the footer. */
export function WhoLink() {
  const { user } = useSyncExternalStore(watch, read, readFirst);
  return user ? <Link href="/account">Your account</Link> : linked ? <Link href="/login">Log in</Link> : null;
}
/** The same as a row of the contents on phones. */
export function WhoRow() {
  const { user } = useSyncExternalStore(watch, read, readFirst);
  if (!user && !linked) return null;
  return <Link className="menu-home" href={user ? "/account" : "/login"}>{user ? <><Face of={user.name || user.email} />Your account</> : "Log in"}</Link>;
}
