"use client";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { books, type Book } from "@/lib/course";
import { finished, resume } from "@/lib/place";
import { Arrow } from "./Arrow";

/** The contents of a book on phones and tablets, where the header has no room for its links and the list beside the lesson is gone. A popover closes by itself on Escape or a tap outside. */
export function Menu({ book, at }: { book: Book; at: number }) {
  const { lessons, home } = books[book], path = lessons[at].href;
  const [cur, setCur] = useState(""), [done, setDone] = useState<string[]>([]);
  const look = () => { setCur(resume(path)?.step ?? ""); setDone(finished(path)); };
  const shut = (e: MouseEvent<HTMLElement>) => { if ((e.target as Element).closest("a")) e.currentTarget.hidePopover(); };
  return (
    <>
      <button className="theme menu-open" popoverTarget="menu"><svg viewBox="0 0 24 24" aria-hidden><path d="M4 7h16M4 12h16M4 17h10" /></svg>Contents</button>
      <div id="menu" role="navigation" className="menu" popover="auto" aria-label="Contents" onBeforeToggle={look} onClick={shut}>
        <ol>{lessons.map((l, i) => (
          <li key={l.href}>
            {i === at ? <strong>{l.name}</strong> : <Link href={l.href}>{l.name}</Link>}
            {i === at && <ul>{l.topics.map((t) => <li key={t.id}><a href={`#${t.id}`} className={done.includes(t.id) ? "on" : ""} aria-current={cur === t.id ? "step" : undefined}><i />{t.name}</a></li>)}</ul>}
          </li>
        ))}</ol>
        <Link className="menu-home" href={home}>Curriculum<Arrow /></Link>
      </div>
    </>
  );
}
