"use client";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { basics, sections, type Lesson } from "@/lib/course";
import { place } from "@/lib/place";
import { Arrow } from "./Arrow";

type Subject = { name: string; lessons: Lesson[]; /** The lessons of Deep dive, where they are written. */ deep: Lesson[] };

/** Every subject with written lessons, read from the outline, so that a new one appears here by itself. */
const groups: { name: string; subjects: Subject[] }[] = [
  { name: "Start", subjects: [{ name: sections[0].name, lessons: basics, deep: [] }] },
  ...sections.flatMap((s) => s.tracks ?? []).map((t) => ({
    name: t.name,
    subjects: t.parts.map((p) => {
      const [first, second] = [p.lessons ?? p.levels?.[0]?.lessons ?? [], p.levels?.[1]?.lessons ?? []].map((us) => us.flatMap((u) => u.lesson ?? []));
      return { name: p.name, lessons: first, deep: second };
    }).filter((p) => p.lessons.length),
  })),
];
const has = (s: Subject, path: string) => [...s.lessons, ...s.deep].some((l) => l.href === path);
/** The name of a subject for the header, where “and optimization” has no room. */
export const subjectOf = (path: string) => groups.flatMap((g) => g.subjects).find((s) => has(s, path))?.name.split(" and ")[0] ?? "Subjects";

/** The subjects as links. Each one opens the lesson where the learner stopped. `seen` changes when the list opens, so that it reads the saved places again. */
export function SubjectList({ path, seen }: { path: string; seen: number }) {
  const go = (ls: Lesson[]) => { const i = seen ? place(ls.map((l) => l.href)) : null; return { to: ls[i ?? 0], started: i !== null }; };
  return <div className="subjects">{groups.map((g) => (
    <section key={g.name} aria-label={g.name}>
      <h2>{g.name}</h2>
      <ul>{g.subjects.map((s) => {
        const a = go(s.lessons), d = s.deep.length ? go(s.deep) : null;
        return (
          <li key={s.name} className={has(s, path) ? "here" : undefined}>
            <Link href={a.to.href} aria-current={has(s, path) ? "true" : undefined}><i /><span><b>{s.name}</b><small className={a.started ? undefined : "count"}>{a.started ? `Continue: ${a.to.name}` : `${s.lessons.length} lessons`}</small></span></Link>
            {d && <Link className="deep" href={d.to.href} aria-label={`${s.name}, Deep dive`}>Deep dive</Link>}
          </li>
        );
      })}</ul>
    </section>
  ))}</div>;
}

/** The name of the subject beside the logo. It opens the list of all subjects, so nobody has to go back to the home page to change. */
export function Subjects({ path, home }: { path: string; home: string }) {
  const [seen, setSeen] = useState(0), name = subjectOf(path);
  const shut = (e: MouseEvent<HTMLElement>) => { if ((e.target as Element).closest("a")) e.currentTarget.hidePopover(); };
  return (
    <>
      <button className="subject-open" popoverTarget="subjects" aria-label={`${name}. Change subject`}>{name}<svg viewBox="0 0 16 16" aria-hidden><path d="M4 6.5l4 4 4-4" /></svg></button>
      <div id="subjects" role="navigation" className="menu menu-subjects" popover="auto" aria-label="Subjects" onBeforeToggle={() => setSeen((n) => n + 1)} onClick={shut}>
        <SubjectList path={path} seen={seen} />
        <Link className="menu-home" href={home}>Curriculum<Arrow /></Link>
      </div>
    </>
  );
}
