"use client";
import { useState } from "react";
import { clamp, Handle, useEased } from "../Plot";
import { Arrow, Plane, Play, useWon } from "../math/kit";
import { dot, Line, pair, px, same, times, type V } from "./kit";

const steps = ["1. Find the shadow", "2. Take it away", "3. Scale to length 1"], first: V = [3, 4], second: V = [10, 5];
/** Gram-Schmidt for two arrows, one step after the other. */
export function TakeShadow() {
  const [a, setA] = useState(first), [b, setB] = useState(second), [step, setStep] = useState(0), [own, setOwn] = useState(false), [live, setLive] = useState(false);
  const shadow = times(dot(a, b) / dot(a, a), a), rest: V = [b[0] - shadow[0], b[1] - shadow[1]], none = a[0] * b[1] === a[1] * b[0], left: V = none ? [0, 0] : rest, len = (v: V) => Math.hypot(...v) || 1;
  const goal: [V, V] = step < 2 ? [a, b] : step === 2 ? [a, left] : [times(1 / len(a), a), times(1 / len(left), left)], e = useEased([...goal[0], ...goal[1]], live), p: V = [e[0], e[1]], q: V = [e[2], e[3]];
  const [won, reset] = useWon(own && none && step === 2), angle = step < 2 ? Math.round((Math.acos(clamp(dot(a, b) / len(a) / len(b), -1, 1)) * 180) / Math.PI) : none ? null : 90;
  const put = (set: (v: V) => void, v: V, x: number, y: number) => { const w: V = [clamp(Math.round(x), -3, 11) + 0, clamp(Math.round(y), -5, 9) + 0]; if ((w[0] || w[1]) && !same(w, v)) { setLive(true); set(w); setStep(0); } };
  const next = () => { setLive(false); setStep(step + 1); }, over = step === 3 || (step === 2 && none);
  return (
    <Play task={own ? "Now choose two arrows for which nothing is left after step 2." : "Go through the three steps, and watch the second arrow."} won={won} again={() => { setLive(false); setA(first); setB(second); setStep(0); setOwn(false); reset(); }}
      tip={step === 0 ? (own ? "Drag the tips of both arrows. Then go through the steps again." : "The blue arrow keeps its direction. The other one has to change.") : step === 1 ? "The orange line is the part of the second arrow that the first one already has." : step === 2 ? (none ? "Nothing is left, so there is nothing to scale." : "Without its shadow, the second arrow stands at a right angle to the first.") : `Both arrows have the length 1 now.${own ? " Change the arrows, and try again." : ""}`}
      win={<><strong>If both arrows lie on one line, the second is all shadow, and nothing is left.</strong> So the method also tells you when a vector adds nothing new.</>}
      live={[["Shadow", step ? pair(shadow) : "not yet"], ["What is left", step > 1 ? pair(left) : "not yet"], ["Angle between the arrows", angle === null ? "none" : `${angle}°`]]}>
      <Plane label="Two arrows, and the shadow of the second on the first" x={[-4, 12]} y={[-6, 10]} max={480}>
        {(s) => { const o = px(s, [0, 0]), P = px(s, p), Q = px(s, q), t = px(s, shadow), u = (v: V) => { const n = len(v); return [(v[0] / n) * 12, (-v[1] / n) * 12]; }, m = u(p), n = u(q); return <>
          <Line s={s} of={[a[1], -a[0], 0]} className="guide" />
          {step === 3 && <circle className="lab-circle" cx={o[0]} cy={o[1]} r={s.x(1) - s.x(0)} />}
          {step === 1 && <><line className="lab-drop" x1={Q[0]} y1={Q[1]} x2={t[0]} y2={t[1]} /><line className="lab-len orange" style={{ strokeWidth: 12 }} x1={o[0]} y1={o[1]} x2={t[0]} y2={t[1]} /></>}
          {step === 2 && !none && <path className="lab-angle" d={`M${o[0] + m[0]} ${o[1] + m[1]}l${n.join(" ")}L${o[0] + n[0]} ${o[1] + n[1]}`} />}
          <Arrow from={o} to={P} /><Arrow from={o} to={Q} tone="ink" />
          <text className="lab-label" x={P[0] + 14 * Math.sign(a[0] || 1)} y={P[1] - 8} textAnchor="middle">{step === 3 ? "q₁" : "a₁"}</text>
          {!(step === 2 && none) && <text className="lab-label" x={Q[0] + 16} y={Q[1] + (left[1] < 0 && step > 1 ? 16 : -8)} textAnchor="middle">{step === 3 ? "q₂" : step === 2 ? "r" : "a₂"}</text>}
          {own && step < 2 && <><Handle cx={P[0]} cy={P[1]} small label="First arrow" value={a[0]} min={-3} max={11} text={pair(a)} onDrag={(x, y) => put(setA, a, s.ix(x), s.iy(y))} onKey={(dx, dy) => put(setA, a, a[0] + dx, a[1] + dy)} />
            <Handle cx={Q[0]} cy={Q[1]} small tone="data" label="Second arrow" value={b[0]} min={-3} max={11} text={pair(b)} onDrag={(x, y) => put(setB, b, s.ix(x), s.iy(y))} onKey={(dx, dy) => put(setB, b, b[0] + dx, b[1] + dy)} /></>}
        </>; }}
      </Plane>
      <div className="row mid">{over ? <button className="btn" onClick={() => { setOwn(true); setLive(false); setStep(0); }}>{own ? "Change the arrows" : "Try your own arrows"}</button> : <button className="btn" onClick={next}>{steps[step]}</button>}</div>
    </Play>
  );
}
