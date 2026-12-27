"use client";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { type Part, type Track, type Unit } from "@/lib/foundations";
import { Arrow } from "./Arrow";
import { Grain } from "./Grain";
import { Pick } from "./Pick";

type Done = Record<string, string[]>;

/** A lesson that is written is a link, and shows how far the learner is. */
function List({ of, done, full }: { of: Unit[]; done: Done; full: boolean }) {
  return <ul className="units">{of.map(({ name, topics, lesson }) => {
    const text = (state: ReactNode) => <><span className="unit-top"><strong>{name}</strong>{state}</span>{full && <span className="unit-topics swap-in">{topics.join(" · ")}</span>}</>;
    if (!lesson) return <li key={name}>{text(<em>Later</em>)}</li>;
    const all = lesson.topics.length, n = lesson.topics.filter((t) => done[lesson.href]?.includes(t.id)).length;
    return <li key={name} className="open"><Link href={lesson.href}>{text(<em>{n === all ? "Finished" : n ? `${n} of ${all}` : "Start"}<Arrow /></em>)}</Link></li>;
  })}</ul>;
}

const FEW = 3;
/** The lessons of one part. At rest it shows one level and the three lessons that come next for this learner. One button brings the others, with their topics. */
function Inside({ part: p, done }: { part: Part; done: Done }) {
  const [at, setAt] = useState(0), [full, setFull] = useState(false);
  const level = p.levels?.[at], lessons = level?.lessons ?? p.lessons ?? [];
  const next = lessons.findIndex(({ lesson: l }) => l && !l.topics.every((t) => done[l.href]?.includes(t.id)));
  const long = lessons.length > FEW + 1, from = Math.max(0, Math.min(next, lessons.length - FEW)), rest = lessons.length - FEW;
  return (
    <>
      {p.levels && <div className="part-bar"><Pick label={`Level of ${p.name}`} items={p.levels.map((l) => l.name)} at={at} onPick={(i) => { setAt(i); setFull(false); }} />{full && <p className="swap-in">{level!.about}</p>}</div>}
      <div key={at} className="swap-in">{lessons.length ? <List of={full || !long ? lessons : lessons.slice(from, from + FEW)} done={done} full={full} /> : <p className="part-later">Coming later</p>}</div>
      {lessons.length > 0 && <button className="part-more" aria-expanded={full} onClick={() => setFull(!full)}>{full ? "Show less" : long ? `${rest} more lessons` : "Show topics"}<svg viewBox="0 0 16 16" aria-hidden><path d="M4 6.5l4 4 4-4" /></svg></button>}
    </>
  );
}

/** What a section teaches: its tracks, the parts of each, and the lessons inside. It starts at the first track with every part closed, and the learner opens what they want. */
export function Outline({ tracks, done }: { tracks: Track[]; done: Done }) {
  const [at, setAt] = useState(0), [open, setOpen] = useState<string | null>(null);
  // Another part closes above the one that was pressed. The page moves along, so that the pressed one stays under the pointer.
  const held = useRef<{ el: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => { const h = held.current; held.current = null; if (h) scrollBy({ top: h.el.getBoundingClientRect().top - h.top, behavior: "instant" }); }, [open]);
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
            <button className="part" aria-expanded={on} aria-controls={id} onClick={(e) => { held.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top }; setOpen(on ? null : p.name); }}>
              <Grain of={p.name} on={on} />
              <span className="lesson-name"><strong>{p.name}</strong><span>{p.about}</span></span>
              <span className="lesson-go">{count(p)}</span>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M4 6.5l4 4 4-4" /></svg>
            </button>
            <div id={id} hidden={!on} className="part-in swap-in">
              {on && <Inside part={p} done={done} />}
            </div>
          </li>
        );
      })}</ol>
    </div>
  );
}
