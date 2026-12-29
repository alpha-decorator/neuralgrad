"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { linked, read, readFirst, watch } from "@/lib/account";

/** The account in the header: “Log in”, or the first letter of the learner’s name. */
export function Who() {
  const { user } = useSyncExternalStore(watch, read, readFirst), path = usePathname();
  const pages = ["/", "/login", "/signup", "/account"].includes(path);
  if (user) return <Link className="who on" href="/account" aria-label={`Your account, ${user.name || user.email}`} aria-current={path === "/account" ? "page" : undefined}><span>{(user.name || user.email).trim().charAt(0).toUpperCase()}</span></Link>;
  if (!linked) return null;
  return <Link className="who" href={pages ? "/login" : `/login?from=${encodeURIComponent(path)}`} aria-current={path === "/login" ? "page" : undefined}>Log in</Link>;
}
/** The same as a row of the contents on phones. */
export function WhoRow() {
  const { user } = useSyncExternalStore(watch, read, readFirst), path = usePathname();
  if (!user && !linked) return null;
  return <Link className="menu-home" href={user ? "/account" : `/login?from=${encodeURIComponent(path)}`}>{user ? "Your account" : "Log in"}</Link>;
}
