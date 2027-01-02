"use client";
import Link from "next/link";
import type { MouseEvent } from "react";
import { ThemeButton } from "./Theme";
import { WhoRow } from "./Who";

/** The links of the home page on phones and tablets. */
export function HomeMenu({ links }: { links: { href: string; name: string }[] }) {
  const shut = (e: MouseEvent<HTMLElement>) => { if ((e.target as Element).closest("a")) e.currentTarget.hidePopover(); };
  return (
    <>
      <button className="theme menu-open home-open" popoverTarget="menu" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden><path d="M4 8h16M4 16h16" /></svg></button>
      <div id="menu" role="navigation" className="menu" popover="auto" aria-label="Menu" onClick={shut}>
        <ul className="menu-site">{links.map((l) => <li key={l.href}>{l.href.startsWith("#") ? <a href={l.href}>{l.name}</a> : <Link href={l.href}>{l.name}</Link>}</li>)}</ul>
        <div className="menu-theme"><span>Light or dark</span><ThemeButton /></div>
        <WhoRow />
      </div>
    </>
  );
}
