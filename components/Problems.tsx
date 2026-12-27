"use client";
import { useEffect, useState } from "react";
import type { Snippet } from "@/lib/python-code";
import { solved } from "@/lib/place";
import { Code } from "./Code";

/** A set of problems: the list on top, and one workspace at a time below it. */
export function Problems({ of }: { of: Snippet[] }) {
  const [at, setAt] = useState(0), [done, setDone] = useState<string[]>([]);
  const look = () => of.filter((s) => solved(s.id)).map((s) => s.id);
  useEffect(() => { const d = look(); setDone(d); setAt(Math.max(0, of.findIndex((s) => !d.includes(s.id)))); }, [of]); // eslint-disable-line
  return (
    <div className="problems">
      <p className="problems-count"><strong>{of.length} problems</strong><span>{done.length ? `${done.length} solved` : "Take them in any order"}</span></p>
      <ol>{of.map((s, i) => <li key={s.id} data-task={s.id}><button aria-pressed={i === at} onClick={() => setAt(i)}><span>{done.includes(s.id) ? <svg viewBox="0 0 16 16" role="img" aria-label="Solved"><path d="m3 8.500 3.200 3.200L13 5" /></svg> : i + 1}</span>{s.task!.title}</button></li>)}</ol>
      <Code key={of[at].id} {...of[at]} onSolved={() => setDone(look())} />
      <div className="problems-go"><button className="btn quiet" disabled={!at} onClick={() => setAt(at - 1)}>Previous problem</button><button className="btn quiet" disabled={at === of.length - 1} onClick={() => setAt(at + 1)}>Next problem</button></div>
    </div>
  );
}
