"use client";
import Link from "next/link";
import { useState } from "react";
import { written, type Part, type Track, type Unit } from "@/lib/foundations";
import { Arrow } from "./Arrow";
import { Pick } from "./Pick";

type Done = Record<string, string[]>;

/** A lesson that is written is a link, and shows how far the learner is. */
function List({ of, done }: { of: Unit[]; done: Done }) {
  return <ul className="units">{of.map(({ name, topics, lesson }) => {
    const text = <><strong>{name}</strong><span>{topics.join(" · ")}</span></>;
    if (!lesson) return <li key={name}>{text}</li>;
    const all = lesson.topics.length, n = lesson.topics.filter((t) => done[lesson.href]?.includes(t.id)).length;
    return <li key={name} className="open"><Link href={lesson.href}>{text}<em>{n === all ? "Finished" : n ? `${n} of ${all}` : "Start"}<Arrow /></em></Link></li>;
  })}</ul>;
}

/** What a section teaches: its tracks, the parts of each, and the lessons inside. It opens where there is something to learn. */
export function Outline({ tracks, done }: { tracks: Track[]; done: Done }) {
  const ready = tracks.map((t) => written([t]).length), first = ready.indexOf(Math.max(...ready));
  const [at, setAt] = useState(first), [open, setOpen] = useState<string | null>(tracks[first].parts.find((p) => written([{ ...tracks[first], parts: [p] }]).length)?.name ?? null);
  const count = (p: Part) => p.levels ? `${p.levels.length} levels` : `${p.lessons!.length} lessons`;
  return (
    <div className="outline">
      <div className="outline-top">
        <Pick label="Math or code" items={tracks.map((t) => t.name)} at={at} onPick={(i) => { setAt(i); setOpen(null); }} />
        <p>{tracks[at].about}</p>
      </div>
      <ol key={at} className="swap-in">{tracks[at].parts.map((p, i) => {
        const on = open === p.name, id = `part-${at}-${i}`;
        return (
          <li key={p.name}>
            <button className="part" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : p.name)}>
              <span className="part-at">{i + 1}</span>
              <span className="lesson-name"><strong>{p.name}</strong><span>{p.about}</span></span>
              <span className="lesson-go">{count(p)}</span>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M4 6.5l4 4 4-4" /></svg>
            </button>
            <div id={id} hidden={!on} className="part-in swap-in">
              {p.lessons && <List of={p.lessons} done={done} />}
              {p.optional && <><h4>Optional <span>Rarely used in ML</span></h4><List of={p.optional} done={done} /></>}
              {p.levels && <div className="levels">{p.levels.map((l) => (
                <div key={l.name}><h4>{l.name} <span>{l.about}</span></h4>{l.lessons.length ? <List of={l.lessons} done={done} /> : <p>Coming later</p>}</div>
              ))}</div>}
              <p className="part-end">Every lesson ends with easy exercises. {p.levels ? "Each level" : "This part"} ends with a practice set: moderate, hard and really hard.</p>
            </div>
          </li>
        );
      })}</ol>
    </div>
  );
}
