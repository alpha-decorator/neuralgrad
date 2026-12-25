"use client";
import { useEffect, useState } from "react";
import { land, landLine } from "@/lib/play";
import { at } from "@/lib/stats";
import { clamp, curve, Handle, money, Plot } from "./Plot";

const A = 300, B = 3000, start = { l: 230, r: 100 };
const f = (e: typeof start) => (x: number) => e.l + ((e.r - e.l) * (x - A)) / (B - A);
const miss = (g: (x: number) => number) => land.reduce((s, p) => s + Math.abs(p.y - g(p.x)), 0) / land.length;
const best = { l: at(landLine, A), r: at(landLine, B) }, least = miss(f(best));

/** One small correction: look at every miss and nudge both ends to shrink them. */
function nudge(e: typeof start) {
  let l = 0, r = 0;
  for (const p of land) { const t = (p.x - A) / (B - A), m = p.y - f(e)(p.x); l += m * (1 - t); r += m * t; }
  return { l: e.l + (0.9 * l) / land.length, r: e.r + (0.9 * r) / land.length };
}

export function FitLine() {
  const [e, setE] = useState(start);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(false);
  const now = miss(f(e)), there = Math.abs(e.l - best.l) < 0.8 && Math.abs(e.r - best.r) < 0.8;
  useEffect(() => {
    if (!run) return;
    if (there) { setRun(false); return; }
    const id = setTimeout(() => { setE(nudge(e)); setStep(step + 1); }, step < 8 ? 260 : 70);
    return () => clearTimeout(id);
  }, [run, e, step, there]);
  const move = (k: "l" | "r", v: number) => { setRun(false); setStep(0); setE((o) => ({ ...o, [k]: clamp(v, 5, 315) })); };
  return (
    <figure className="panel small">
      <Plot label="Ten plots, a line, and how far the line misses each plot" height={330} x={[0, 3200]} y={[0, 320]} xt={[0, 500, 1000, 1500, 2000, 2500, 3000]} yt={[0, 100, 200, 300]} xName="Size of plot, sq ft" yName="Price">
        {(s) => <>
          {land.map((p) => <line key={p.x} className="miss" x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(f(e)(p.x))} />)}
          <path className={there ? "line-best" : "line"} clipPath={s.clip} d={curve(s, f(e), [0, 3200], 1)} />
          {land.map((p) => <circle key={p.x} className="day" cx={s.x(p.x)} cy={s.y(p.y)} r={5.5} />)}
          {(["l", "r"] as const).map((k) => <Handle key={k} cx={s.x(k === "l" ? A : B)} cy={s.y(e[k])} label={k === "l" ? "Left end of the line" : "Right end of the line"} value={e[k]} min={5} max={315} text={money(e[k])} onDrag={(_, y) => move(k, s.iy(y))} onKey={(dx, dy) => move(k, e[k] + (dx + dy) * 4)} />)}
        </>}
      </Plot>
      <div className="meter" aria-hidden><i style={{ transform: `scaleX(${Math.min(1, now / 80)})` }} /><b style={{ left: `${(least / 80) * 100}%` }} /></div>
      <div className="panel-foot">
        <p><strong>Average miss: ${now.toFixed(1)}k.</strong> {there ? `As good as a straight line gets${step ? `, after ${step} small corrections` : ""}.` : run ? `Correction ${step}` : "Drag the ends to make it smaller, or let the algorithm try."}</p>
        {there ? <button className="btn quiet" onClick={() => { setE(start); setStep(0); }}>Start over</button> : <button className="btn" disabled={run} onClick={() => { setStep(0); setRun(true); }}>Let it learn</button>}
      </div>
    </figure>
  );
}
