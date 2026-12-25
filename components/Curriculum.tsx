"use client";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { sections, type Lesson, type Section } from "@/lib/course";
import { finished } from "@/lib/place";
import { Grain } from "./Grain";
import { Trail } from "./Trail";

/** Four large cards. Opening one slides out one wide tray with its lessons as rows. */
export function Curriculum() {
  const [open, setOpen] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, string[]>>({});
  useEffect(() => {
    setDone(Object.fromEntries(sections.flatMap((s) => s.lessons.map((l) => [l.href, finished(l.href)]))));
    const look = () => { const id = location.hash.slice(1); if (sections.some((s) => s.id === id)) { setOpen(id); document.getElementById(id)?.scrollIntoView({ block: "center" }); } };
    look(); addEventListener("hashchange", look);
    return () => removeEventListener("hashchange", look);
  }, []);
  const count = (l: Lesson) => l.topics.filter((t) => done[l.href]?.includes(t.id)).length;
  const sum = (s: Section) => ({ at: s.lessons.reduce((n, l) => n + count(l), 0), of: s.lessons.reduce((n, l) => n + l.topics.length, 0) });
  return (
    <div className="shelf">
      {sections.map((s, i) => {
        const { at, of } = sum(s), up = s.lessons.find((l) => count(l) < l.topics.length);
        return [
          <button key={s.id} id={s.id} className={of ? "tile" : "tile later"} aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)}>
            <Grain of={s.id} on={open === s.id} />
            <strong>{s.name}</strong>
            <span>{of ? (at ? `${at} of ${of} steps done` : `${s.lessons.length} lessons`) : "Coming later"}</span>
            {of > 0 && <i className="beads">{s.lessons.map((l) => <b key={l.href}>{l.topics.map((t) => <i key={t.id} className={done[l.href]?.includes(t.id) ? "on" : ""} />)}</b>)}</i>}
          </button>,
          open === s.id && <div key={`${s.id}-in`} className="tray" style={{ "--four": (i + 0.5) / 4, "--two": ((i % 2) + 0.5) / 2 } as CSSProperties}>
            {of ? <>
              <p className="tray-about">{s.intro}</p>
              <ol>{s.lessons.map((l) => {
                const n = count(l), all = n === l.topics.length;
                return (
                  <li key={l.href}><Link href={l.href}>
                    <Grain of={l.href} />
                    <span className="lesson-name"><strong>{l.name}</strong><span>{l.about}</span></span>
                    <Trail names={l.topics.map((t) => t.name)} at={Math.min(n, l.topics.length - 1)} done={l.topics.map((t) => !!done[l.href]?.includes(t.id))} />
                    <span className={l === up ? "lesson-go up" : "lesson-go"}>{all ? "Open again" : n ? "Continue" : "Start"}<small>{all ? "Finished" : n ? `${n} of ${l.topics.length} steps` : `${l.topics.length} steps`}</small></span>
                  </Link></li>
                );
              })}</ol>
            </> : <p className="soon">Content to be added</p>}
          </div>,
        ];
      })}
    </div>
  );
}
