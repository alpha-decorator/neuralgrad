"use client";
import { useId, type ReactNode } from "react";
import { Plane, type Scale } from "../math/kit";
import type { V } from "../algebra/kit";

/** The tea machine: complaints by heat x and time y, with the best cup at (5, 3). */
export const cups = ([x, y]: V) => (x - 5) ** 2 + 2 * (y - 3) ** 2 + 4;
export const slopes = ([x, y]: V): V => [2 * (x - 5), 4 * (y - 3)];
export const unit = (s: Scale) => s.x(1) - s.x(0);

/** Contour lines of a·(x − 5)² + b·(y − 3)² + 4. These are ellipses, so no search is needed. */
export function Rings({ s, levels, of: [a, b] = [1, 2], marked, names }: { s: Scale; levels: number[]; of?: V; marked?: number; names?: boolean }) {
  const u = unit(s);
  return <>
    {levels.map((c) => <ellipse key={c} className={c === marked ? "ring-line on" : "ring-line"} cx={s.x(5)} cy={s.y(3)} rx={Math.sqrt((c - 4) / a) * u} ry={Math.sqrt((c - 4) / b) * u} />)}
    {names && levels.map((c) => { const x = 5 - Math.sqrt((c - 4) / a); return x > 0.3 && <text key={c} className="lab-small" x={s.x(x)} y={s.y(3) + 4} textAnchor="middle">{c}</text>; })}
  </>;
}

/** The map of all settings: heat to the right, time upward. `ground` is cut off at the ends of the dials. */
export function DialMap({ label, names = ["Heat", "Time"], ground, children }: { label: string; names?: [string, string]; ground: (s: Scale) => ReactNode; children: (s: Scale) => ReactNode }) {
  const id = useId();
  return (
    <Plane label={label} names={names} x={[-0.6, 8.3]} y={[-0.6, 6.5]} max={480}>
      {(s) => { const box = { x: s.x(0), y: s.y(6), width: s.x(8) - s.x(0), height: s.y(0) - s.y(6) }; return <>
        <clipPath id={id}><rect {...box} /></clipPath>
        <rect className="lab-circle" {...box} />
        <g clipPath={`url(#${id})`}>{ground(s)}</g>
        {children(s)}
      </>; }}
    </Plane>
  );
}

/** The places after each step of gradient descent. Stops early if it runs away. */
export function walk(from: V, slope: (v: V) => V, rate: number, steps: number) {
  const way = [from];
  for (let i = 0; i < steps; i++) { const v = way[i], g = slope(v), to: V = [v[0] - rate * g[0], v[1] - rate * g[1]]; way.push(to); if (Math.hypot(...to) > 60) break; }
  return way;
}
export const trail = (s: Scale, way: V[]) => way.map((v, i) => `${i ? "L" : "M"}${s.x(v[0]).toFixed(1)} ${s.y(v[1]).toFixed(1)}`).join("");
export const away = ([x, y]: V) => Math.hypot(x - 5, y - 3);
