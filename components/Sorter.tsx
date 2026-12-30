"use client";
import { useEffect, useState } from "react";
import { answered, keyOf, saveAnswer } from "@/lib/place";

type Item = { text: string; bin: number; why: string };

/** One card at a time: decide which kind of problem it is. */
export function Sorter({ bins, items }: { bins: string[]; items: Item[] }) {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const id = keyOf("sort", items.map((i) => i.text).join());
  useEffect(() => { const [a, s, p] = (answered(id) ?? "").split(",").map(Number); if (a >= 0 && a <= items.length && s >= 0) { setAt(a); setScore(s); setPick(p >= 0 ? p : null); } }, [id, items.length]);
  /** Where the learner stands: the card, the score and the open answer. */
  const go = (a: number, s: number, p: number | null) => { setAt(a); setScore(s); setPick(p); saveAnswer(id, a || p !== null ? [a, s, p ?? -1].join() : null); };
  const item = items[at], known = pick !== null;
  if (!item) return (
    <figure className="panel small sorter">
      <p className="sorter-q">You got {score} of {items.length}.</p>
      <p className="sorter-why">{score === items.length ? "You can now tell these problems apart, which is where every project begins." : "The ones you missed are worth another look."}</p>
      <div className="row"><button className="btn" onClick={() => go(0, 0, null)}>Go again</button></div>
    </figure>
  );
  return (
    <figure className="panel small sorter">
      <div className="ticks" role="img" aria-label={`Question ${at + 1} of ${items.length}`}>{items.map((_, i) => <i key={i} className={i < at || (i === at && known) ? "on" : ""} />)}</div>
      <p className="sorter-q" key={at}>{item.text}</p>
      <div className="bins">
        {bins.map((b, i) => (
          <button key={b} disabled={known} className={known ? (i === item.bin ? "right" : i === pick ? "wrong" : "") : ""}
            onClick={() => go(at, i === item.bin ? score + 1 : score, i)}>{b}</button>
        ))}
      </div>
      <p className="sorter-why" aria-live="polite">{known && <><strong>{pick === item.bin ? "Yes. " : "Not quite. "}</strong>{item.why}</>}</p>
      <div className="row"><button className="btn" disabled={!known} onClick={() => go(at + 1, score, null)}>{at === items.length - 1 ? "See my score" : "Next one"}</button></div>
    </figure>
  );
}
