import Link from "next/link";
import type { ReactNode } from "react";
import { Nav } from "./Nav";

/** The frame around finished lessons that wait for Section 3 and are not linked from the menu yet. */
export function Lesson({ takeaway, children }: { takeaway: string; children: ReactNode }) {
  return (
    <>
      <Nav links={[{ href: "/#curriculum", name: "Curriculum" }]} />
      <main id="top">
        {children}
        <section className="scene dark close"><div className="wrap">
          <p className="takeaway reveal">{takeaway}</p>
          <Link className="onward" href="/#curriculum">
            <span>Next</span><strong>Back to the curriculum</strong>
            <svg viewBox="0 0 48 24" aria-hidden><path d="M2 12h42M34 3l10 9-10 9" /></svg>
          </Link>
        </div></section>
      </main>
    </>
  );
}
