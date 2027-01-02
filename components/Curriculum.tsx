"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { anchor, curriculum, label, lessonsOf, opens, sections, shown, type Extra, type Lesson, type Section } from "@/lib/course";
import { finished } from "@/lib/place";
import { Grain } from "./Grain";
import { Outline } from "./Outline";
import { Trail } from "./Trail";

const number = (s: Section) => sections.indexOf(s) + 1;
/** How much is in a group, and how far it is. */
const stand = (of: (Section | Extra)[], kind: string) => { const live = of.filter(opens).length, next = of.find((x) => x.status === "next"); return `${of.length} ${kind}, ${live === of.length ? "all live" : live ? `${live} live` : next ? `${next.name} is next` : "coming soon"}`; };
/** Everything on /curriculum. All of it comes from lib/course.ts. Opening a section shows its lessons as rows on a sheet of glass. */
export function Curriculum() {
  const [open, setOpen] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, string[]>>({});
  useEffect(() => {
    setDone(Object.fromEntries(sections.filter(opens).flatMap((s) => lessonsOf(s).map((l) => [l.href, finished(l.href)]))));
    const look = () => { const s = sections.find((s) => s.id === location.hash.slice(1)); if (s) { if (opens(s)) setOpen(s.id); document.getElementById(s.id)?.scrollIntoView({ block: "center" }); } };
    look(); addEventListener("hashchange", look);
    return () => removeEventListener("hashchange", look);
  }, []);
  const count = (l: Lesson) => l.topics.filter((t) => done[l.href]?.includes(t.id)).length;
  const sum = (s: Section) => ({ at: lessonsOf(s).reduce((n, l) => n + count(l), 0), of: lessonsOf(s).reduce((n, l) => n + l.topics.length, 0) });

  const tile = (s: Section) => {
    const { at, of } = sum(s), on = open === s.id, live = opens(s);
    const inside = <>
      <Grain of={s.id} on={on} />
      <span className="tile-text"><strong>{number(s)}. {s.name}</strong><span>{s.intro}</span><span className="tile-state"><b>{label(s)}</b>{live && `, ${at ? `${at} of ${of} topics done` : `${lessonsOf(s).length} lessons${s.tracks ? ", more coming" : ""}`}`}</span></span>
    </>;
    // What can’t be opened yet is no button, so the keyboard passes over it.
    if (!live) return <li key={s.id} id={s.id} className={s.status === "next" ? "tile later up" : "tile later"}>{inside}</li>;
    return (
      <li key={s.id} className="tile-open">
        <button id={s.id} className="tile" aria-expanded={on} onClick={() => setOpen(on ? null : s.id)}>{inside}<svg viewBox="0 0 16 16" aria-hidden><path d="M4 6.5l4 4 4-4" /></svg></button>
        {on && <div className="tray"><div className="tray-in">
          {s.tracks ? <Outline tracks={s.tracks} done={done} /> : <ol>{s.lessons.map((l) => {
            const n = count(l), all = n === l.topics.length;
            return (
              <li key={l.href}><Link href={l.href}>
                <Grain of={l.href} />
                <span className="lesson-name"><strong>{l.name}</strong><span>{l.about}</span></span>
                <Trail names={l.topics.map((t) => t.name)} at={Math.min(n, l.topics.length - 1)} done={l.topics.map((t) => !!done[l.href]?.includes(t.id))} />
                <span className="lesson-go">{all ? "Finished" : n ? `${n} of ${l.topics.length}` : `${l.topics.length} steps`}</span>
              </Link></li>
            );
          })}</ol>}
        </div></div>}
      </li>
    );
  };
  return (
    <div className="course">
      <nav className="jump" aria-label="Groups">
        <ol role="list" className="jump-groups">{curriculum.map((g) => {
          const state = g.sections.every(opens) ? "live" : g.sections.some((s) => s.status === "next") ? "next" : "later";
          return <li key={g.name} className={`jump-${state}`}><a href={`#${anchor(g.name)}`}><i aria-hidden /><b>{g.name}</b><span>Sections {number(g.sections[0])}–{number(g.sections.at(-1)!)}{state !== "later" && <em>{state === "live" ? "Live" : "Next"}</em>}</span></a></li>;
        })}</ol>
        {shown.map((a) => <a key={a.name} className="jump-beside" href={`#${anchor(a.name)}`}><svg viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M15.600 8.400l-2.100 5.100-5.100 2.100 2.100-5.100z" /></svg><span>Beside the course</span><b>{a.name}</b></a>)}
      </nav>
      {curriculum.map((g) => (
        <section key={g.name} className="group" id={anchor(g.name)} aria-labelledby={`${anchor(g.name)}-name`}>
          <div className="group-top"><h2 id={`${anchor(g.name)}-name`}>{g.name}</h2><p>{stand(g.sections, "sections")}</p></div>
          {/* Safari forgets that a list without numbers is a list, so the role says it again. */}
          <ol role="list" className={`shelf of-${Math.min(g.sections.length, 4)}`}>{g.sections.map(tile)}</ol>
        </section>
      ))}
      {shown.map((a) => (
        <section key={a.name} className="beside" id={anchor(a.name)} aria-labelledby={`${anchor(a.name)}-name`}>
          <h2 id={`${anchor(a.name)}-name`}>{a.name}</h2>
          <p>Pages to use beside the course, in any order.</p>
          <ul role="list" className="beside-cards">{a.pages.map((p) => {
            const inside = <><Grain of={p.id} /><span className="tile-text"><strong>{p.name}</strong><span className="tile-state"><b>{label(p)}</b></span></span></>;
            return opens(p) ? <li key={p.id} id={p.id}><Link className="tile beside-card up" href={p.href!}>{inside}</Link></li> : <li key={p.id} id={p.id} className={p.status === "next" ? "tile beside-card up" : "tile beside-card"}>{inside}</li>;
          })}</ul>
        </section>
      ))}
    </div>
  );
}
