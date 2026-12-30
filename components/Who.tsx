"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { linked, read, readFirst, watch } from "@/lib/account";

/** The account in the header: “Log in”, or the first letter of the learner’s name. On the main page it is a button with the name, and “Sign up” stands there, too. */
export function Who() {
  const { user } = useSyncExternalStore(watch, read, readFirst), path = usePathname();
  const main = path === "/", name = user ? user.name.trim().split(/\s+/)[0] || "Account" : "";
  if (user) return <Link className={main ? "btn quiet who on main" : "who on"} href="/account" aria-label={`Your account, ${user.name || user.email}`} aria-current={path === "/account" ? "page" : undefined}><span>{(user.name || user.email).trim().charAt(0).toUpperCase()}</span>{main && <b>{name}</b>}</Link>;
  // The two pages link to each other below the form.
  if (!linked || path === "/login" || path === "/signup") return null;
  return <><Link className="who out" href="/login">Log in</Link>{main && <Link className="btn quiet join out" href="/signup">Sign up</Link>}</>;
}
/** The same as a row of the contents on phones. */
export function WhoRow() {
  const { user } = useSyncExternalStore(watch, read, readFirst);
  if (!user && !linked) return null;
  return <Link className="menu-home" href={user ? "/account" : "/login"}>{user ? "Your account" : "Log in"}</Link>;
}
