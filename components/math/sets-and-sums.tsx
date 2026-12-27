"use client";
import { useEffect, useMemo, useState } from "react";
import { clamp, Handle, Plot, type Scale } from "../Plot";
import { Play, Range, useWon } from "./kit";

type P = [number, number];
/** The area that two circles share, for a distance d between their centers. */
function lens(d: number, a: number, b: number) {
  if (d >= a + b) return 0;
  if (d <= Math.abs(a - b)) return Math.PI * Math.min(a, b) ** 2;
  const p = Math.acos((d * d + a * a - b * b) / (2 * d * a)), q = Math.acos((d * d + b * b - a * a) / (2 * d * b));
  return a * a * (p - Math.sin(2 * p) / 2) + b * b * (q - Math.sin(2 * q) / 2);
}
/** Spreads n dots over the candidates: each new one is as far as possible from the others. */
function spread(from: P[], n: number) {
  const out: P[] = [], far = from.map(() => Infinity);
  let k = 0;
  while (out.length < n && from.length) { const p = from[k]; out.push(p); let best = -1; from.forEach((q, i) => { far[i] = Math.min(far[i], (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2); if (far[i] > best) { best = far[i]; k = i; } }); }
  return out;
}
/** Where the second circle stands and where the dots go. The area of the overlap fits its number of people. */
function venn(both: number, a: number) {
  const b = a * Math.sqrt(20 / 30), want = (both / 20) * Math.PI * b * b;
  let lo = a - b, hi = a + b;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (lens(m, a, b) > want) lo = m; else hi = m; }
  const d = both ? hi : a + b + 6, only: P[][] = [[], [], []], gap = a * 0.075, pad = both < 4 ? 0 : gap;
  for (let x = -a; x <= d + b; x += 3) for (let y = -a; y <= a; y += 3) {
    const p = Math.hypot(x, y) - a, q = Math.hypot(x - d, y) - b;
    if (p < -gap && q > pad) only[0].push([x, y]); else if (q < -gap && p > pad) only[1].push([x, y]); else if (p < -pad && q < -pad) only[2].push([x, y]);
  }
  return { b, d, dots: [spread(only[0], 30 - both), spread(only[1], 20 - both), spread(only[2], both)] };
}

/** The two circles and their people, as large as the page allows. */
function Venn({ s, k, onK }: { s: Scale; k: number; onK: (k: number) => void }) {
  const a = Math.round(clamp((s.r - s.l - 10) / 3.75, 50, 118)), v = useMemo(() => venn(k, a), [k, a]), end = useMemo(() => venn(20, a).d, [a]), start = a + v.b + 6;
  const x0 = (s.l + s.r - a - v.d - v.b) / 2 + a, y0 = (s.b + 22) / 2 + 6;
  return <>
    <circle className="venn blue" cx={x0} cy={y0} r={a} /><circle className="venn" cx={x0 + v.d} cy={y0} r={v.b} />
    <text className="lab-label" x={x0 - a * 0.5} y={y0 - a - 14} textAnchor="middle">Station</text><text className="lab-label" x={x0 + v.d + v.b * 0.5} y={y0 - a - 14} textAnchor="middle">Market</text>
    {v.dots.map((g, i) => g.map(([x, y], j) => <circle key={`${i}-${j}`} className={["venn-a", "venn-b", "venn-both"][i]} cx={x0 + x} cy={y0 + y} r={a * 0.052} />))}
    <Handle cx={x0 + v.d + v.b} cy={y0} label="Position of the Market" value={k} min={0} max={20} text={`${k} people at both stands`}
      onDrag={(x) => { const d = x - v.b - x0; onK(Math.round(clamp((start - d) / (start - end), 0, 1) * 20)); }} onKey={(dx, dy) => onK(clamp(k - dx + dy, 0, 20))} />
  </>;
}

/** Two groups of customers. Push them together until the total is right. */
export function Overlap() {
  const [k, setK] = useState(0), [won, reset] = useWon(k === 12);
  return (
    <Play task="Push the Market until the two stands together have 38 different customers." won={won} again={() => { setK(0); reset(); }}
      tip="Each dot is one person. An orange dot has been at both stands."
      win={<><strong>12 people have been at both stands.</strong> In 30 + 20 they were counted twice, so 12 has to be taken away once. That leaves 38.</>}
      live={[["Station", 30], ["Market", 20], ["In both", k], ["Each counted once", `30 + 20 − ${k} = ${50 - k}`]]}>
      <Plot label="Two circles of customers that overlap" height={300} left={4} x={[0, 1]} y={[0, 1]}>{(s) => <Venn s={s} k={k} onK={setK} />}</Plot>
      <div className="lab-controls one"><Range name="People at both stands" value={k} min={0} max={20} onChange={setK} /></div>
    </Play>
  );
}

const cups = [40, 55, 50, 65, 90, 80, 60, 30];
/** Σ as a loop: two limits, one bar for each term, and a total that grows. */
export function SumSteps() {
  const [e, setE] = useState({ a: 1, b: 2 }), [at, setAt] = useState<number | null>(null);
  const terms = cups.slice(e.a - 1, e.b), shown = at === null ? terms : terms.slice(0, at), total = shown.reduce((x, y) => x + y, 0);
  const [won, reset] = useWon(at === null && e.a === 2 && e.b === 6);
  useEffect(() => { if (at === null) return; const id = setTimeout(() => setAt(at >= terms.length ? null : at + 1), at >= terms.length ? 900 : 520); return () => clearTimeout(id); }, [at, terms.length]);
  const move = (k: "a" | "b", v: number) => { setAt(null); setE((o) => (k === "a" ? { ...o, a: clamp(Math.round(v), 1, o.b) } : { ...o, b: clamp(Math.round(v), o.a, 8) })); };
  return (
    <Play task="Find the five days in a row that make 340 cups together." won={won} again={() => { setE({ a: 1, b: 2 }); setAt(null); reset(); }}
      tip="Drag the two points below the days. They are the limits of the sum."
      win={<><strong>From day 2 to day 6 there are 5 terms, and not 4, because both ends count: 6 − 2 + 1 = 5.</strong></>}
      live={[["Terms", terms.length], ["Total", total]]}>
      <div className="lab-sum" aria-label={`The sum of x i, for i from ${e.a} to ${e.b}`}><span className="sigma"><small>{e.b}</small>Σ<small><i>i</i> = {e.a}</small></span><span><i>x<sub>i</sub></i></span><span className="written">= {terms.map((t, i) => <span key={i} className={i < shown.length ? "" : "dim"}>{i ? " + " : ""}{t}</span>)}</span></div>
      <Plot label="Cups on eight days, with a lower and an upper limit" height={290} left={40} x={[0.4, 8.6]} y={[-18, 100]} yt={[0, 50, 100]} fy={(v) => `${v}`} yName="Cups">
        {(s) => { const w = (s.x(2) - s.x(1)) * 0.62, y = s.y(-15); return <>
          {cups.map((c, i) => { const on = i + 1 >= e.a && i + 1 <= e.b && i + 1 - e.a < shown.length; return <g key={i}><rect className={on ? "bar on" : "bar"} x={s.x(i + 1) - w / 2} width={w} y={s.y(c)} height={s.y(0) - s.y(c)} rx={4} /><text className="lab-label" x={s.x(i + 1)} y={s.y(c) - 7} textAnchor="middle">{c}</text><text className="lab-small" x={s.x(i + 1)} y={s.y(0) + 17} textAnchor="middle">{i + 1}</text></g>; })}
          <line className="lab-len blue" x1={s.x(e.a)} x2={s.x(e.b)} y1={y} y2={y} />
          {(["a", "b"] as const).map((k) => <Handle key={k} cx={s.x(e[k]) + (e.a === e.b ? (k === "a" ? -9 : 9) : 0)} cy={y} label={k === "a" ? "Lower limit" : "Upper limit"} value={e[k]} min={1} max={8} text={`Day ${e[k]}`} onDrag={(x) => move(k, s.ix(x))} onKey={(dx, dy) => move(k, e[k] + dx + dy)} />)}
        </>; }}
      </Plot>
      <div className="row mid"><button className="btn" disabled={at !== null} onClick={() => setAt(0)}>Run the sum</button></div>
    </Play>
  );
}
