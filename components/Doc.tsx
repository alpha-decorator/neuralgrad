import type { ReactNode } from "react";
import { basics } from "@/lib/course";
import { Dust } from "./Dust";
import { Nav } from "./Nav";
import { Stage } from "./Stage";

export { Topic } from "./Stage";

/** The frame around each page of Section 1. */
export function Doc({ at, lead, children }: { at: number; lead: string; children: ReactNode }) {
  return (
    <>
      <Nav here={basics[at].href} links={[...basics.map((l) => ({ href: l.href, name: l.short })), { href: "/#curriculum", name: "Curriculum" }]} />
      <main id="top" className={`scene doc airy air-${at}`}>
        <div className="air" aria-hidden><Dust /></div>
        <Stage at={at} lead={lead}>{children}</Stage>
      </main>
    </>
  );
}
