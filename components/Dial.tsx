"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useEased } from "./Plot";

const TICKS = 61, FROM = 135, TURN = 270;
const at = (v: number, r: number) => { const a = ((FROM + v * TURN) * Math.PI) / 180; return [(100 + r * Math.cos(a)).toFixed(2), (100 + r * Math.sin(a)).toFixed(2)]; };
const arc = (to: number) => { const [x, y] = at(0, 84), [u, v] = at(to, 84); return `M${x} ${y}A84 84 0 ${to * TURN > 180 ? 1 : 0} 1 ${u} ${v}`; };

/** A dial from 0 to 1, with the ball of the logo as its hand. The large one has fine marks and room for a number, the small one is a thin line. */
export function Dial({ value, small = false, children }: { value: number; small?: boolean; children?: ReactNode }) {
  const [to, setTo] = useState(0), [v] = useEased([to], false, 1100), [x, y] = at(v, 84);
  useEffect(() => setTo(Math.max(0, Math.min(1, value))), [value]);
  return (
    <div className={small ? "dial small" : "dial"}>
      <svg viewBox="0 0 200 200" aria-hidden>
        {small ? <><path className="track" d={arc(0.9999)} />{v > 0.002 && <path className="run" d={arc(Math.min(v, 0.9999))} />}</>
          : Array.from({ length: TICKS }, (_, i) => { const p = i / (TICKS - 1), long = i % 15 === 0, [a, b] = at(p, long ? 74 : 79), [c, d] = at(p, 89); return <line key={i} className={v > 0.002 && p <= v ? "run" : "track"} x1={a} y1={b} x2={c} y2={d} />; })}
        <circle className="ball" cx={x} cy={y} r={small ? 17 : 7.5} />
      </svg>
      {children && <div>{children}</div>}
    </div>
  );
}
