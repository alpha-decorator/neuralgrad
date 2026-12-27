"use client";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Plot, type Scale } from "../Plot";

/** A goal stays reached until the learner starts again, so the explanation doesn’t vanish while they go on playing. With `rest`, passing by isn’t enough: the goal has to hold for a moment. */
export function useWon(now: boolean, rest = false) {
  const [won, setWon] = useState(false);
  useEffect(() => { if (!now) return; if (!rest) { setWon(true); return; } const id = setTimeout(() => setWon(true), 500); return () => clearTimeout(id); }, [now, rest]);
  return [won || (now && !rest), () => setWon(false)] as const;
}

/** The frame of an interactive in a math lesson: what to do, the picture, the numbers of the moment, and what it showed. */
export function Play({ task, live = [], won, win, tip, again, children }: { task: ReactNode; live?: [name: string, value: ReactNode][]; won: boolean; win: ReactNode; tip?: ReactNode; again?: () => void; children: ReactNode }) {
  return (
    <figure className="panel small lab-play">
      <figcaption>{task}</figcaption>
      {children}
      {live.length > 0 && <dl className="lab-live">{live.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}</dl>}
      <div className="panel-foot">
        <p aria-live="polite">{won ? <span className="lab-win swap-in">{win}</span> : tip}</p>
        {again && <button className="btn quiet" onClick={again}>Start again</button>}
      </div>
    </figure>
  );
}

export function Range({ name, shown, value, min, max, step = 1, disabled, onChange }: { name: string; shown?: string; value: number; min: number; max: number; step?: number; disabled?: boolean; onChange: (v: number) => void }) {
  return (
    <div className="slider"><label><span>{name}</span><strong>{shown ?? value}</strong>
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} aria-valuetext={shown} onChange={(e) => onChange(+e.target.value)} style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties} /></label></div>
  );
}

/** A coordinate plane with equal units in both directions. Its height follows its width. */
export function Plane({ label, x, y, step = 1, marks = 2, max = 560, names, children }: { label: string; names?: [x: string, y: string]; x: [number, number]; y: [number, number]; step?: number; marks?: number; max?: number; children: (s: Scale) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null), [h, setH] = useState(400), ratio = (y[1] - y[0]) / (x[1] - x[0]);
  // Plot keeps 12 pixels free at the top and right, and 14 at the bottom.
  useLayoutEffect(() => {
    const fit = () => { const w = box.current!.clientWidth; if (w) setH(Math.round((Math.max(200, w) - 24) * ratio + 26)); };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, [ratio]);
  const ticks = ([a, b]: [number, number], by: number) => { const out: number[] = []; for (let v = Math.ceil(a / by - 1e-9) * by; v <= b + 1e-9; v += by) out.push(Math.abs(v) < 1e-9 ? 0 : +v.toFixed(6)); return out; };
  // On a narrow phone the numbers would touch, so every second one is left out.
  const thin = (s: Scale) => (((s.r - s.l) / (x[1] - x[0])) * marks < 22 ? marks * 2 : marks);
  const minus = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
  return (
    <div ref={box} className="plane" style={{ maxWidth: max }}>
      <Plot label={label} height={h} left={12} x={x} y={y}>
        {(s) => <>
          <g className="axis" aria-hidden>
            {ticks(x, step).map((v) => <line key={`x${v}`} style={{ strokeDasharray: v ? undefined : "none" }} x1={s.x(v)} x2={s.x(v)} y1={s.t} y2={s.b} />)}
            {ticks(y, step).map((v) => <line key={`y${v}`} style={{ strokeDasharray: v ? "0.5 6" : "none" }} x1={s.l} x2={s.r} y1={s.y(v)} y2={s.y(v)} />)}
            {ticks(x, thin(s)).map((v) => v !== 0 && <text key={`a${v}`} x={s.x(v)} y={s.y(0) + 16} textAnchor="middle">{minus(v)}</text>)}
            {ticks(y, thin(s)).map((v) => v !== 0 && <text key={`b${v}`} x={s.x(0) - 7} y={s.y(v) + 4} textAnchor="end">{minus(v)}</text>)}
            {names && <><text className="axis-name" x={s.r} y={s.y(0) - 9} textAnchor="end">{names[0]}</text><text className="axis-name" x={s.x(0) + 9} y={s.t + 10}>{names[1]}</text></>}
          </g>
          {children(s)}
        </>}
      </Plot>
    </div>
  );
}

/** An arrow from one point to another, in pixels. */
export function Arrow({ from, to, tone = "blue", faint }: { from: [number, number]; to: [number, number]; tone?: "blue" | "ink" | "orange" | "green"; faint?: boolean }) {
  const dx = to[0] - from[0], dy = to[1] - from[1], n = Math.hypot(dx, dy);
  if (n < 2) return <circle className={`vec ${tone}`} cx={from[0]} cy={from[1]} r={3} />;
  const u = dx / n, v = dy / n, k = Math.min(12, n * 0.6), bx = to[0] - u * k, by = to[1] - v * k;
  return <g className={`vec ${tone}${faint ? " faint" : ""}`}><line x1={from[0]} y1={from[1]} x2={bx} y2={by} /><path d={`M${to[0]} ${to[1]}L${bx - v * k * 0.45} ${by + u * k * 0.45}L${bx + v * k * 0.45} ${by - u * k * 0.45}Z`} /></g>;
}

export const signed = (v: number, d = 0) => { const t = Math.abs(v).toFixed(d); return v < 0 && +t ? `−${t}` : t; };
export const count = (v: number) => Math.round(v).toLocaleString("en-US");
export { type Scale };

/** The learner writes down a guess before the picture may move. */
export function Guess({ name, unit, onSet }: { name: string; unit?: string; onSet: (v: number) => void }) {
  const [text, setText] = useState("");
  return (
    <form className="lab-guess" onSubmit={(e) => { e.preventDefault(); const v = Number(text.trim().replace(",", ".").replace("−", "-")); if (text.trim() && Number.isFinite(v)) onSet(v); }}>
      <label>{name} <input value={text} inputMode="decimal" autoComplete="off" onChange={(e) => setText(e.target.value)} />{unit && ` ${unit}`}</label><button className="btn">Set my guess</button>
    </form>
  );
}
