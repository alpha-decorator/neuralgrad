"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { aims, AIM_COLUMNS as C, AIM_ROWS as R } from "@/lib/numpy-aims";
import { solve, solved } from "@/lib/place";
import { run, warm } from "@/lib/run";

const cells = Array.from({ length: R * C }, (_, i) => i);
type Shot = { on: number[]; shape: string; error?: string };

/** The learner types what goes between the brackets of a[ ], and real NumPy lights up the cells. */
export function Aim({ of }: { of: keyof typeof aims }) {
  const all = aims[of], [at, setAt] = useState(0), [done, setDone] = useState<number[]>([]), [text, setText] = useState(""), [shot, setShot] = useState<Shot | null>(null), [busy, setBusy] = useState(false), [misses, setMisses] = useState(0);
  const field = useRef<HTMLInputElement>(null), key = (i: number) => `np-aim-${of}-${i}`;
  useEffect(() => { const d = all.flatMap((_, i) => (solved(key(i)) ? i : [])); setDone(d); setAt(Math.max(0, all.findIndex((_, i) => !d.includes(i)))); warm(["numpy"]); }, [all]); // eslint-disable-line
  const aim = all[at], target = cells.filter((i) => aim.on(Math.floor(i / C), i % C));
  const extra = shot ? shot.on.filter((i) => !target.includes(i)) : [], missing = shot ? target.filter((i) => !shot.on.includes(i)) : [], hit = !!shot && !shot.error && !extra.length && !missing.length;

  const go = (i: number) => { setAt(i); setText(""); setShot(null); setMisses(0); field.current?.focus({ preventScroll: true }); };
  const fire = async (e: FormEvent) => {
    e.preventDefault();
    if (hit) { if (at < all.length - 1) go(at + 1); return; }
    if (!text.trim() || busy) return;
    setBusy(true);
    let out = "";
    const r = await run({ kind: "run", name: "aim.py", code: `import json\nimport numpy as np\na = np.arange(${R * C}).reshape(${R}, ${C})\nr = np.asarray(a[${text}])\nprint(json.dumps([r.ravel().tolist(), str(r.shape)]))` }, (t) => { out += t; });
    setBusy(false);
    if (r.error) { if (r.error.kind !== "Replaced") { setShot({ on: [], shape: "", error: r.error.last || "Python couldn’t be loaded. Check your connection, and try again." }); setMisses(misses + 1); } return; }
    const [on, shape] = JSON.parse(out) as [number[], string];
    setShot({ on, shape });
    if (on.length && target.every((i) => on.includes(i)) && on.every((i) => target.includes(i))) { solve(key(at)); setDone((d) => [...new Set([...d, at])]); } else setMisses(misses + 1);
  };
  const say = !shot ? "" : shot.error ? shot.error : hit ? shot.shape === "()" ? "Exactly. The result is a single number." : `Exactly. The result has the shape ${shot.shape}.` : [missing.length ? `${missing.length} ${missing.length === 1 ? "cell is" : "cells are"} missing` : "", extra.length ? `${extra.length} too many` : ""].filter(Boolean).join(", and ") + ".";
  return (
    <form className="panel aim" onSubmit={fire}>
      <div className="aim-top"><strong>{aim.say}</strong><span>{done.length === all.length ? `All ${all.length} solved` : `${done.length} of ${all.length} solved`}</span></div>
      <p>Select the outlined cells.</p>
      <div className="aim-grid" role="img" aria-label={`A grid named a, with ${R} rows and ${C} columns, holding 0 to ${R * C - 1}. Outlined: ${target.join(", ")}.`}>
        {cells.map((i) => <span key={i} className={`${target.includes(i) ? "want" : ""}${shot?.on.includes(i) ? (target.includes(i) ? " hit" : " off") : ""}`}>{i}</span>)}
      </div>
      <div className="aim-type">
        <label><span>a[</span><input ref={field} value={text} onChange={(e) => { setText(e.target.value); if (!busy) setShot(null); }} aria-label="What goes between the brackets" autoComplete="off" autoCapitalize="off" spellCheck={false} /><span>]</span></label>
        <button className="btn" disabled={hit && at === all.length - 1}>{hit && at < all.length - 1 ? "Next puzzle" : busy ? "Selecting…" : "Select"}</button>
        {hit && <button type="button" className="btn quiet" onClick={() => go(at)}>Try again</button>}
      </div>
      <p className={hit ? "aim-say ok" : "aim-say"} role="status">{say}{!hit && misses > 1 && ` Hint: ${aim.hint}`}</p>
      <div className="aim-steps" role="group" aria-label="Puzzles">{all.map((a, i) => <button type="button" key={a.say} aria-pressed={i === at} aria-label={`Puzzle ${i + 1}${done.includes(i) ? ", solved" : ""}`} className={done.includes(i) ? "on" : ""} onClick={() => go(i)}>{i + 1}</button>)}</div>
    </form>
  );
}
