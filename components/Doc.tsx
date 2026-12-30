import type { ReactNode } from "react";
import { books, type Book } from "@/lib/course";
import { glossary } from "@/lib/glossary";
import { nextSubject } from "@/lib/subjects";
import { Dust } from "./Dust";
import { Menu } from "./Menu";
import { Nav } from "./Nav";
import { Stage } from "./Stage";
import { Subjects } from "./Subjects";
import { Tutor, TutorButton } from "./Tutor";

export { Topic } from "./Stage";

/** The frame around each stepped lesson. `book` says which run of lessons it belongs to. */
export function Doc({ book = "basics", at, lead, children }: { book?: Book; at: number; lead: string; children: ReactNode }) {
  const { lessons, home } = books[book];
  // On the last lesson, the next subject takes the place of the next lesson.
  const next = at === lessons.length - 1 ? nextSubject(lessons[at].href) : undefined;
  // A long book shows only the open lesson and its neighbors, and the others under “More”.
  const long = lessons.length > 4, from = long ? Math.max(0, Math.min(at - 1, lessons.length - 3)) : 0;
  const near = next ? lessons.slice(-2) : long ? lessons.slice(from, from + 3) : lessons;
  return (
    <>
      <Nav subject={<Subjects path={lessons[at].href} home={home} />} menu={<Menu book={book} at={at} />} here={lessons[at].href} more={near.length < lessons.length} next={next} links={near.map((l) => ({ href: l.href, name: l.short }))} />
      <main id="top" className={`scene doc airy air-${at % 3}`}>
        <div className="air" aria-hidden><Dust /></div>
        <Stage book={book} at={at} lead={lead} glossary={glossary(book, lessons[at].href)}>{children}</Stage>
        <TutorButton />
      </main>
      <Tutor />
    </>
  );
}
