"use client";
import { useId } from "react";
import { useEased } from "./Plot";

/** One long, calm wave, whatever the number of stops. u runs from 0 to 1. */
const high = (u: number) => 50 - 27 * Math.sin(u * Math.PI * 2.5 - 0.5);

/** Progress along the logo's curve: a hairline ahead, a trail of light behind, and the logo's ball at the current stop. */
export function Trail({ names, at, done, go }: { names: string[]; at: number; done: boolean[]; go?: (i: number) => void }) {
  const n = names.length - 1, [t] = useEased([at], false, 1100), id = useId(), u = t / n;
  const line = (from: number, to: number) => Array.from({ length: 121 }, (_, i) => { const v = from + ((to - from) * i) / 120; return `${i ? "L" : "M"}${(v * 1000).toFixed(1)} ${high(v).toFixed(2)}`; }).join("");
  const spot = (v: number) => ({ left: `${(v * 100).toFixed(2)}%`, top: `${high(v).toFixed(2)}%` });
  const run = line(0, Math.max(u, 0.001)), cls = (i: number) => `stop${done[i] ? " on" : ""}${i < t ? " past" : ""}${i === at ? " here" : ""}`;
  return (
    <div className="trail-curve">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} x2={Math.max(1, u * 1000).toFixed(1)} y1={0} y2={0}><stop className="g-far" offset="0" /><stop className="g-mid" offset="0.72" /><stop className="g-near" offset="1" /></linearGradient>
        <path className="ahead" d={line(Math.min(u, 0.999), 1)} />
        {t > 0.02 && <><path className="glow" stroke={`url(#${id})`} d={run} /><path className="run" stroke={`url(#${id})`} d={run} /></>}
      </svg>
      {names.map((s, i) => go
        ? <button key={s} className={cls(i)} style={spot(i / n)} aria-label={s} aria-current={i === at ? "step" : undefined} data-tip={s} onClick={() => go(i)}><i /></button>
        : <span key={s} className={cls(i)} style={spot(i / n)}><i /></span>)}
      <b className="roller" style={spot(u)} />
    </div>
  );
}
