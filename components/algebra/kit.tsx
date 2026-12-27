"use client";
import { useState } from "react";
import { clamp, Handle } from "../Plot";
import { signed, type Scale } from "../math/kit";

export type V = [number, number];
/** A 2 × 2 matrix as its two columns: where (1, 0) and (0, 1) land. */
export type M = [V, V];

export const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]], times = (k: number, a: V): V => [k * a[0], k * a[1]], dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
export const same = (a: V, b: V) => a[0] === b[0] && a[1] === b[1], det = ([a, b]: M) => a[0] * b[1] - b[0] * a[1];
export const move = (m: M, v: V): V => add(times(v[0], m[0]), times(v[1], m[1])), mul = (a: M, b: M): M => [move(a, b[0]), move(a, b[1])];
/** How much of each column leads to v. Only if the determinant isn’t 0. */
export const solve = (m: M, v: V): V => [det([v, m[1]]) / det(m), det([m[0], v]) / det(m)];
export const px = (s: Scale, v: V): V => [s.x(v[0]), s.y(v[1])];
/** A number without needless zeros, with a real minus sign. */
export const num = (v: number, d = 2) => signed(+v.toFixed(d), 0 + (String(+Math.abs(v).toFixed(d)).split(".")[1]?.length ?? 0));
export const pair = (v: V, d = 2) => `(${num(v[0], d)}, ${num(v[1], d)})`;

/** The tip of an arrow: snaps to whole numbers from −most to most, and never becomes (0, 0). */
export function Tip({ s, v, name, most, tone = "line", onMove }: { s: Scale; v: V; name: string; most: number; tone?: "line" | "data" | "error"; onMove: (v: V) => void }) {
  const go = (x: number, y: number) => { const w: V = [clamp(Math.round(x), -most, most) + 0, clamp(Math.round(y), -most, most) + 0]; if ((w[0] || w[1]) && !same(w, v)) onMove(w); };
  // Skip (0, 0) with the arrow keys, or an arrow could never cross to the other side.
  const key = (dx: number, dy: number) => go(v[0] + dx || v[1] + dy ? v[0] + dx : 2 * dx + v[0], v[0] + dx || v[1] + dy ? v[1] + dy : 2 * dy + v[1]);
  return <Handle cx={s.x(v[0])} cy={s.y(v[1])} small tone={tone} label={name} value={v[0]} min={-most} max={most} text={pair(v)} onDrag={(x, y) => go(s.ix(x), s.iy(y))} onKey={key} />;
}

/** The line a·x + b·y = c. */
export function Line({ s, of: [a, b, c], className }: { s: Scale; of: [number, number, number]; className: string }) {
  const n = a * a + b * b;
  if (!n) return null;
  const p: V = [(a * c) / n, (b * c) / n], k = 60 / Math.sqrt(n);
  return <line className={className} clipPath={s.clip} x1={s.x(p[0] - b * k)} y1={s.y(p[1] + a * k)} x2={s.x(p[0] + b * k)} y2={s.y(p[1] - a * k)} />;
}

/** The grid of whole numbers after a matrix has moved it, inside a window that reaches from −w to w. */
export function Grid({ s, m, w }: { s: Scale; m: M; w: number }) {
  const d = Math.abs(det(m)), out: [V, V][] = [];
  if (d < 1e-6) return <g clipPath={s.clip} className="lab-grid">{m.map((v, i) => { const n = Math.hypot(...v); return n > 0 && <line key={i} x1={s.x((-3 * w * v[0]) / n)} y1={s.y((-3 * w * v[1]) / n)} x2={s.x((3 * w * v[0]) / n)} y2={s.y((3 * w * v[1]) / n)} />; })}</g>;
  for (const [a, b] of [m, [m[1], m[0]] as M]) {
    const n = Math.hypot(...b), most = Math.min(60, Math.floor((w * (Math.abs(b[0]) + Math.abs(b[1]))) / d));
    for (let k = -most; k <= most; k++) { const c = times(k, a), t = -dot(c, b) / (n * n), r = (2 * w) / n; out.push([add(c, times(t - r, b)), add(c, times(t + r, b))]); }
  }
  return <g clipPath={s.clip} className="lab-grid">{out.map(([p, q], i) => <line key={i} x1={s.x(p[0])} y1={s.y(p[1])} x2={s.x(q[0])} y2={s.y(q[1])} />)}</g>;
}

const F: V[] = [[0, 0], [0.3, 0], [0.3, 0.6], [0.75, 0.6], [0.75, 0.9], [0.3, 0.9], [0.3, 1.2], [1, 1.2], [1, 1.5], [0, 1.5]];
/** The letter F of the shop sign, moved by a matrix. */
export const Sign = ({ s, m, className }: { s: Scale; m: M; className: string }) => <path className={`lab-sign ${className}`} clipPath={s.clip} d={`M${F.map((p) => px(s, move(m, p)).map((v) => v.toFixed(1)).join(" ")).join("L")}Z`} />;

/** A matrix written as its columns. */
export function Cols({ m, names = ["First column", "Second column"] }: { m: M; names?: [string, string] }) {
  return <div className="columns">{m.map((v, i) => <div key={i} className={`column ${i ? "ink" : "blue"}`}><i>{names[i]}</i><span><b>{num(v[0])}</b><b>{num(v[1])}</b></span></div>)}</div>;
}

/** A guess of two numbers before the picture may move. */
export function GuessPair({ name, labels, onSet }: { name: string; labels: [string, string]; onSet: (v: V) => void }) {
  const [text, setText] = useState(["", ""]), v = text.map((t) => (t.trim() ? Number(t.trim().replace(",", ".").replace("−", "-")) : NaN));
  return (
    <form className="lab-guess" onSubmit={(e) => { e.preventDefault(); if (v.every(Number.isFinite)) onSet(v as V); }}>
      <span>{name}</span><span className="lab-boxes-row">{labels.map((l, i) => <label key={l}>{l} <input value={text[i]} autoComplete="off" onChange={(e) => setText(text.map((t, k) => (k === i ? e.target.value : t)))} /></label>)}</span><button className="btn">Set my guess</button>
    </form>
  );
}
