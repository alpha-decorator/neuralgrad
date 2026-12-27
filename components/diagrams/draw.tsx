import type { ReactNode } from "react";
import { rich } from "@/lib/say";
import { Arrow } from "./marks";

/* The tools for the diagrams inside the lessons. A diagram is a still picture, drawn on the server: it sends no code to the browser.
   One unit of a pane is one pixel, and a pane is at most 340 wide, so its labels keep their size on a phone. */
export type V = [number, number];
type Tone = "blue" | "ink" | "orange" | "green";
export const r1 = (v: number) => Math.round(v * 10) / 10 + 0;
export const path = (pts: V[], close = false) => pts.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("") + (close ? "Z" : "");
export const plus = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]], times = (k: number, a: V): V => [k * a[0], k * a[1]];
export const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

/** The frame of a diagram. `label` describes it to people who can’t see it, `note` says what to notice. `small` panes stand two in a row on a phone. */
export const Fig = ({ label, note, small, children }: { label: string; note: string; small?: boolean; children: ReactNode }) => (
  <figure className={small ? "fig small" : "fig"}><div role="img" aria-label={label}>{children}</div><figcaption dangerouslySetInnerHTML={{ __html: rich(note) }} /></figure>
);
export const Pane = ({ w, h, name, children }: { w: number; h: number; name?: string; children: ReactNode }) => (
  <div className="fig-pane" style={{ maxWidth: w }}>{name && <p dangerouslySetInnerHTML={{ __html: rich(name) }} />}<svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden>{children}</svg></div>
);
/** Text in a diagram. `i` is for the name of a variable. */
export const T = ({ at: [x, y], to = "middle", soft, i, children }: { at: V; to?: "start" | "middle" | "end"; soft?: boolean; i?: boolean; children: ReactNode }) => (
  <text className={`fig-text${soft ? " soft" : ""}${i ? " var" : ""}`} x={r1(x)} y={r1(y)} textAnchor={to}>{children}</text>
);

/** A part of the plane, with `u` pixels for one step to the right and `uy` for one step up. */
export function plane(x: V, y: V, u: number, uy = u, pad = 10) {
  const p = (v: V): V => [r1(pad + (v[0] - x[0]) * u), r1(pad + (y[1] - v[1]) * uy)];
  return { w: Math.ceil((x[1] - x[0]) * u + 2 * pad), h: Math.ceil((y[1] - y[0]) * uy + 2 * pad), x, y, u, uy, p };
}
export type Area = ReturnType<typeof plane>;
/** Dotted lines at whole steps, and the two axes. */
export function Ruled({ s, step = 1, marks, bare }: { s: Area; step?: number; marks?: number; bare?: boolean }) {
  const all = ([a, b]: V, by: number) => { const out: number[] = []; for (let v = Math.ceil(a / by) * by; v <= b; v += by) out.push(v + 0); return out; };
  const line = (a: V, b: V, axis: boolean) => { const p = s.p(a), q = s.p(b); return <line key={`${a}${b}`} style={{ strokeDasharray: axis ? "none" : undefined }} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />; };
  return <g className="axis">
    {!bare && <>{all(s.x, step).filter(Boolean).map((v) => line([v, s.y[0]], [v, s.y[1]], false))}{all(s.y, step).filter(Boolean).map((v) => line([s.x[0], v], [s.x[1], v], false))}</>}
    {s.y[0] <= 0 && line([s.x[0], 0], [s.x[1], 0], true)}{s.x[0] <= 0 && line([0, s.y[0]], [0, s.y[1]], true)}
    {marks && <>{all(s.x, marks).filter(Boolean).map((v) => { const p = s.p([v, 0]); return <text key={`x${v}`} x={p[0]} y={p[1] + 16} textAnchor="middle">{sign(v)}</text>; })}{all(s.y, marks).filter(Boolean).map((v) => { const p = s.p([0, v]); return <text key={`y${v}`} x={p[0] - 7} y={p[1] + 4} textAnchor="end">{sign(v)}</text>; })}</>}
  </g>;
}
export const sign = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
/** An arrow in the units of the plane. */
export const Vec = ({ s, from = [0, 0], to, tone, faint }: { s: Area; from?: V; to: V; tone?: Tone; faint?: boolean }) => <Arrow from={s.p(from)} to={s.p(to)} tone={tone} faint={faint} />;
export const Dot = ({ at: [x, y], tone = "ink", r = 5 }: { at: V; tone?: Tone; r?: number }) => <circle className={`fig-dot ${tone}`} cx={r1(x)} cy={r1(y)} r={r} />;
export const Dash = ({ from, to }: { from: V; to: V }) => <line className="lab-drop" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />;
/** The small square that marks a right angle at p, between the directions to a and b. */
export function Right({ p, a, b, size = 11 }: { p: V; a: V; b: V; size?: number }) {
  const to = (q: V): V => { const d: V = [q[0] - p[0], q[1] - p[1]], n = Math.hypot(...d); return times(size / n, d); }, u = to(a), v = to(b);
  return <path className="lab-angle" d={path([plus(p, u), plus(plus(p, u), v), plus(p, v)])} />;
}
/** The graph of f, cut off above and below the plane. */
export const graph = (s: Area, f: (x: number) => number, from = s.x[0], to = s.x[1], n = 60) => path(range(from, to, n).filter((x) => f(x) >= s.y[0] - 1e-9 && f(x) <= s.y[1] + 1e-9).map((x) => s.p([x, f(x)])));

/** A look at space from the outside: `turn` around the upright axis and `tilt` from above, in degrees. `k` is the size of one step. */
export function eye({ turn, tilt, k, at }: { turn: number; tilt: number; k: number; at: V }) {
  const a = (turn * Math.PI) / 180, e = (tilt * Math.PI) / 180, deep = (x: number, y: number) => x * Math.sin(a) + y * Math.cos(a);
  return { p: (x: number, y: number, z: number): V => [r1(at[0] + k * (x * Math.cos(a) - y * Math.sin(a))), r1(at[1] - k * (z * Math.cos(e) + deep(x, y) * Math.sin(e)))], deep };
}
export type Eye = ReturnType<typeof eye>;
/** A landscape as small tiles, painted from the back to the front. Higher tiles have a stronger color. */
export function Land({ c, f, x, y, n = 12 }: { c: Eye; f: (x: number, y: number) => number; x: V; y: V; n?: number }) {
  const xs = range(...x, n), ys = range(...y, n), zs = xs.flatMap((a) => ys.map((b) => f(a, b))), lo = Math.min(...zs), hi = Math.max(...zs), tiles: { far: number; html: string }[] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const mx = (xs[i] + xs[i + 1]) / 2, my = (ys[j] + ys[j + 1]) / 2, tone = Math.max(0, Math.min(5, Math.floor(((f(mx, my) - lo) / (hi - lo)) * 6)));
    tiles.push({ far: c.deep(mx, my), html: `<path class="t${tone}" d="${path([[xs[i], ys[j]], [xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]]].map(([a, b]) => c.p(a, b, f(a, b))), true)}"/>` });
  }
  return <g className="fig-land" dangerouslySetInnerHTML={{ __html: tiles.sort((a, b) => b.far - a.far).map((t) => t.html).join("") }} />;
}
