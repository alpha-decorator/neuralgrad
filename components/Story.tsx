"use client";
import { useEffect, useRef, useState } from "react";
import type { Chapter } from "@/lib/history";
import { Arrow } from "./Arrow";
import { Develop } from "./Develop";

const licences: Record<string, string> = { "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/", "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/" };

/** History as a story, one chapter at a time. Each ends with the question that the next one answers. */
export function Story({ chapters }: { chapters: Chapter[] }) {
  const [at, setAt] = useState(0), rail = useRef<HTMLOListElement>(null), top = useRef<HTMLElement>(null);
  const m = chapters[at], next = chapters[at + 1];
  const go = (i: number) => { setAt(i); const t = top.current!.getBoundingClientRect().top; if (t < 0) scrollBy({ top: t - 80, behavior: "instant" }); };
  useEffect(() => { const r = rail.current!, b = r.children[at] as HTMLElement; r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" }); }, [at]);
  return (
    <figure className="panel small story" ref={top}>
      <div className="years">
        <ol ref={rail} aria-label="Chapters">{chapters.map((c, i) => <li key={c.year}><button aria-current={i === at ? "step" : undefined} className={i < at ? "on" : ""} aria-label={`${c.year}: ${c.name}`} onClick={() => go(i)}>{c.year.replace("About ", "~").replace(/^The | to .*/g, "")}</button></li>)}</ol>
      </div>
      <div className="story-body">
        <div>
          {/* The key makes every chapter start as dust, never with the finished photo. */}
          <Develop key={m.year} of={m} />
          <small>{m.credit ? <><a href={m.source} target="_blank" rel="noreferrer">Image: {m.credit}</a>{m.licence && <>, <a href={licences[m.licence]} target="_blank" rel="noreferrer">{m.licence}</a></>}, edited</> : "Drawing: NeuralGrad"}</small>
        </div>
        <div className="story-text" aria-live="polite">
          <div className="story-words" key={at}>
          <p className="story-when"><strong>{m.year}</strong>{m.part}</p>
          <h3>{m.name}</h3>
          {m.text.map((p) => <p key={p}>{p}</p>)}
          <p className="story-idea"><strong>The idea</strong>{m.idea}</p>
          <p className="story-then">{m.then}</p>
          </div>
          <div className="row">
          {at > 0 && <button className="btn quiet" onClick={() => go(at - 1)}>Back</button>}
          <button className="btn" onClick={() => go(next ? at + 1 : 0)}>{next ? "What happened next?" : "Tell it again"}<Arrow /></button>
          </div>
        </div>
      </div>
    </figure>
  );
}
