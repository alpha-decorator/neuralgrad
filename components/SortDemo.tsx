"use client";
import { useEffect, useMemo, useState } from "react";
import { random } from "@/lib/stats";

type Frame = { v: number[]; a: number; done: number; looks: number; swaps: number };
function frames(turn: number): Frame[] {
  const r = random(5 + turn), v = Array.from({ length: 9 }, (_, i) => i + 1);
  for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(r.u() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
  const out: Frame[] = [{ v: [...v], a: -1, done: 9, looks: 0, swaps: 0 }];
  let looks = 0, swaps = 0;
  for (let end = v.length - 1; end > 0; end--) {
    let moved = false;
    for (let i = 0; i < end; i++) {
      looks++; out.push({ v: [...v], a: i, done: end + 1, looks, swaps });
      if (v[i] > v[i + 1]) { [v[i], v[i + 1]] = [v[i + 1], v[i]]; swaps++; moved = true; out.push({ v: [...v], a: i, done: end + 1, looks, swaps }); }
    }
    if (!moved) break;
  }
  out.push({ v: [...v], a: -1, done: 0, looks, swaps });
  return out;
}

/** Bubble sort, one comparison at a time. */
export function SortDemo() {
  const [turn, setTurn] = useState(0);
  const [at, setAt] = useState(0);
  const [play, setPlay] = useState(false);
  const all = useMemo(() => frames(turn), [turn]), f = all[at], end = at === all.length - 1;
  useEffect(() => {
    if (!play || end) return;
    const id = setTimeout(() => setAt(at + 1), 170);
    return () => clearTimeout(id);
  }, [play, at, end]);
  return (
    <figure className="panel small">
      <h3>Watch one work: sorting</h3>
      <p className="hint">The whole algorithm: compare two neighbors, swap them if they’re in the wrong order, repeat.</p>
      <div className="bars" role="img" aria-label={end ? "Nine bars, sorted from short to tall" : "Nine bars being sorted"}>
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => {
          const i = f.v.indexOf(n);
          return <i key={n} className={f.a >= 0 && (i === f.a || i === f.a + 1) ? "look" : i >= f.done ? "set" : ""} style={{ height: `${n * 11}%`, transform: `translateX(${i * 100}%)` }}><b /></i>;
        })}
      </div>
      <div className="panel-foot">
        <p>{end ? <><strong>Sorted.</strong> {f.looks} comparisons, {f.swaps} swaps. It works for any list, every time.</> : <>{f.looks} comparisons, {f.swaps} swaps</>}</p>
        <div className="row">
          {end ? <button className="btn quiet" onClick={() => { setTurn(turn + 1); setAt(0); setPlay(false); }}>New list</button> : <>
            <button className="btn quiet" disabled={play} onClick={() => setAt(at + 1)}>One step</button>
            <button className="btn" onClick={() => setPlay(!play)}>{play ? "Pause" : "Run"}</button></>}
        </div>
      </div>
    </figure>
  );
}
