import { basics, sections, type Lesson } from "./course.ts";

export type Subject = { name: string; lessons: Lesson[]; /** The lessons of Deep dive, where they are written. */ deep: Lesson[] };

/** Every subject with written lessons, read from the outline, so that a new one appears here by itself. */
export const groups: { name: string; subjects: Subject[] }[] = [
  { name: "Start", subjects: [{ name: sections[0].name, lessons: basics, deep: [] }] },
  ...sections.flatMap((s) => s.tracks ?? []).map((t) => ({
    name: t.name,
    subjects: t.parts.map((p) => {
      const [first, second] = [p.lessons ?? p.levels?.[0]?.lessons ?? [], p.levels?.[1]?.lessons ?? []].map((us) => us.flatMap((u) => u.lesson ?? []));
      return { name: p.name, lessons: first, deep: second };
    }).filter((p) => p.lessons.length),
  })),
];
const all = groups.flatMap((g) => g.subjects);
export const has = (s: Subject, path: string) => [...s.lessons, ...s.deep].some((l) => l.href === path);
/** The name of a subject for the header, where “and optimization” has no room. */
const brief = (s: Subject) => s.name.split(" and ")[0];
export const subjectOf = (path: string) => { const s = all.find((s) => has(s, path)); return s ? brief(s) : "Subjects"; };
/** The subject after the open one, as a link to its first lesson. Deep dive is optional, so both levels lead to the same one. */
export const nextSubject = (path: string) => { const i = all.findIndex((s) => has(s, path)), s = i < 0 ? undefined : all[i + 1]; return s && { href: s.lessons[0].href, name: brief(s) }; };
