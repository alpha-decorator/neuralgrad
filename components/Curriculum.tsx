"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { sections, type Lesson, type Section } from "@/lib/course";
import { written } from "@/lib/foundations";
import { finished } from "@/lib/place";
import { Grain } from "./Grain";
import { Outline } from "./Outline";
import { Trail } from "./Trail";

/** Four pictures without boxes. Opening one shows its lessons as rows on a sheet of glass. */
export function Curriculum() {
  const [open, setOpen] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, string[]>>({});
  useEffect(() => {
    setDone(Object.fromEntries(sections.flatMap((s) => [...s.lessons, ...written(s.tracks ?? [])].map((l) => [l.href, finished(l.href)]))));
    const look = () => { const id = location.hash.slice(1); if (sections.some((s) => s.id === id)) { setOpen(id); document.getElementById(id)?.scrollIntoView({ block: "center" }); } };
    look(); addEventListener("hashchange", look);
    return () => removeEventListener("hashchange", look);
  }, []);
  const count = (l: Lesson) => l.topics.filter((t) => done[l.href]?.includes(t.id)).length;
  const sum = (s: Section) => ({ at: s.lessons.reduce((n, l) => n + count(l), 0), of: s.lessons.reduce((n, l) => n + l.topics.length, 0) });
  return (
    <div className="shelf">
      {sections.map((s) => {
        const { at, of } = sum(s);
        return [
          <button key={s.id} id={s.id} className={of ? "tile" : "tile later"} aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)}>
            <Grain of={s.id} on={open === s.id} />
            <strong>{s.name}</strong>
            <span>{of ? (at ? `${at} of ${of} done` : `${s.lessons.length} lessons`) : s.tracks ? `${written(s.tracks).length} lessons, more coming` : "Later"}</span>
          </button>,
          open === s.id && <div key={`${s.id}-in`} className="tray">
            {of ?
              <ol>{s.lessons.map((l) => {
                const n = count(l), all = n === l.topics.length;
                return (
                  <li key={l.href}><Link href={l.href}>
                    <Grain of={l.href} />
                    <span className="lesson-name"><strong>{l.name}</strong><span>{l.about}</span></span>
                    <Trail names={l.topics.map((t) => t.name)} at={Math.min(n, l.topics.length - 1)} done={l.topics.map((t) => !!done[l.href]?.includes(t.id))} />
                    <span className="lesson-go">{all ? "Finished" : n ? `${n} of ${l.topics.length}` : `${l.topics.length} steps`}</span>
                  </Link></li>
                );
              })}</ol> : s.tracks ? <Outline tracks={s.tracks} done={done} /> : <p className="soon">Coming later</p>}
          </div>,
        ];
      })}
    </div>
  );
}
