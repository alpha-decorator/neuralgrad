import type { ReactNode } from "react";
import { Arrow } from "./marks";
import { Dash, Dot, eye, graph, Pane, path, plane, range, Ruled, sign, T, type Area, type V } from "./draw";

/* Diagrams that belong to a question of Basic math, Linear algebra or Calculus. They show what is given, and never the answer.
   A question gets one only if it has to be read from a picture, or if words describe the situation badly. */
const Ask = ({ label, children }: { label: string; children: ReactNode }) => <div className="fig-ask" role="img" aria-label={label}>{children}</div>;

/** A grid whose lines all have a number on the left and below. */
const Grid = ({ s, xs, ys, x, y }: { s: Area; xs: number[]; ys: number[]; x: string; y: string }) => <><g className="axis">
  {ys.map((v) => { const p = s.p([s.x[0], v]), q = s.p([s.x[1], v]); return <g key={`y${v}`}><line style={v ? undefined : { strokeDasharray: "none" }} x1={p[0]} x2={q[0]} y1={p[1]} y2={p[1]} /><text x={p[0] - 8} y={p[1] + 4} textAnchor="end">{sign(v)}</text></g>; })}
  {xs.map((v) => { const p = s.p([v, s.y[0]]), q = s.p([v, s.y[1]]); return <g key={`x${v}`}><line x1={p[0]} x2={q[0]} y1={p[1]} y2={q[1]} /><text x={p[0]} y={p[1] + 18} textAnchor="middle">{v}</text></g>; })}</g>
  <T at={[s.p([s.x[1], 0])[0], s.p([0, s.y[0]])[1] + 38]} to="end" soft>{x}</T><T at={[s.p([s.x[0], 0])[0] - 24, s.p([0, s.y[1]])[1] - 14]} to="start" soft>{y}</T></>;

/** dr-read: the distance of a cart over time. */
export function CartCurve() {
  const s = plane([0, 8], [0, 100], 34, 1.9, 12);
  return <Ask label="A curve of the distance from the Station in meters over the minutes 0 to 8. It goes through 0 and 10, 2 and 70, 4 and 90, 6 and 70, and 8 and 10, and it is shaped like a hill."><Pane w={334} h={270}><g transform="translate(28 28)"><Grid s={s} xs={range(0, 8, 8)} ys={range(0, 100, 10)} x="Minutes" y="Meters from the Station" /><path className="line" d={graph(s, (t) => 90 - 5 * (t - 4) ** 2)} />{[0, 2, 8].map((t) => <Dot key={t} at={s.p([t, 90 - 5 * (t - 4) ** 2])} />)}</g></Pane></Ask>;
}

/** in-read: the speed of a cart, in straight pieces, at last below 0. */
export function SpeedLines() {
  const s = plane([0, 8], [-4, 8], 34, 17, 12), pts: V[] = [[0, 0], [2, 6], [4, 6], [6, 0], [8, -3]];
  return <Ask label="A graph of the speed in meters per second over the seconds 0 to 8, made of straight lines. It rises from 0 to 6 at second 2, stays at 6 until second 4, falls to 0 at second 6, and goes on down to minus 3 at second 8."><Pane w={334} h={284}><g transform="translate(28 28)"><Grid s={s} xs={range(0, 8, 8)} ys={range(-4, 8, 12)} x="Seconds" y="Speed in meters per second" /><path className="line" d={path(pts.map(s.p))} /></g></Pane></Ask>;
}

/** la-read: a square and what a matrix has made of it. */
export function MovedSquare() {
  const s = plane([-2, 3], [-1, 3], 58), at = s.p, name = (v: V, n: string, dx: number, dy: number, tone: "blue" | "orange") => <><Dot at={at(v)} tone={tone} r={6} /><T at={[at(v)[0] + dx, at(v)[1] + dy]}>{n}</T></>;
  return <Ask label="A plane with a gray square with the corners 0, 0 and 1, 0 and 1, 1 and 0, 1. The corner P is at 1, 0 and the corner Q at 0, 1. A blue parallelogram shows it after the movement: P has gone to 2, 1 and Q to minus 1, 1. The corner at the origin has stayed."><Pane w={s.w} h={s.h + 8}><Ruled s={s} marks={1} />
    <path className="lab-sign was" d={path([at([0, 0]), at([1, 0]), at([1, 1]), at([0, 1])], true)} /><path className="lab-area" d={path([at([0, 0]), at([2, 1]), at([1, 2]), at([-1, 1])], true)} />
    {name([1, 0], "P", 13, -8, "blue")}{name([0, 1], "Q", 13, -9, "orange")}{name([2, 1], "P after", 34, 5, "blue")}{name([-1, 1], "Q after", -2, -12, "orange")}</Pane></Ask>;
}

/** ca-c1-read: a contour map with numbers. */
export function MapWithNumbers() {
  const s = plane([0, 6], [0, 4], 45, 45, 12), at = s.p;
  const line = (h: number): V[] => [[0, h / 10], [6, h / 10 - 3], [h / 5, 0], [h / 5 - 8, 4]].filter(([x, y]) => x >= 0 && x <= 6 && y >= 0 && y <= 4).sort((a, b) => a[0] - b[0]) as V[];
  return <Ask label="A contour map with x from 0 to 6 and y from 0 to 4. The contour lines are straight, parallel and evenly spaced, and they fall to the right. The line for 30 goes through 2, 2. The line for 40 goes through 4, 2 and through 2, 3. Farther to the upper right the numbers grow. The point P is at 2, 2."><Pane w={334} h={260}><g transform="translate(28 24)"><Grid s={s} xs={range(0, 6, 6)} ys={range(0, 4, 4)} x="x" y="y" />
    {[10, 20, 30, 40, 50, 60].map((h) => { const l = line(h), a = l[0], b = l[l.length - 1], m: V = [a[0] + (b[0] - a[0]) * 0.8, a[1] + (b[1] - a[1]) * 0.8]; return <g key={h}><path className="ring-line on" d={path([at(a), at(b)])} /><T at={[at(m)[0], at(m)[1] + 5]}>{h}</T></g>; })}
    <Dot at={at([2, 2])} r={6} /><T at={[at([2, 2])[0] - 11, at([2, 2])[1] + 18]}>P</T></g></Pane></Ask>;
}

/** co-fair: the road, two customers and the stand. */
export function RoadStand() {
  const u = 30, o: V = [30, 122], p = (x: number, y: number): V => [o[0] + x * u, o[1] - y * u], stand = p(4, 0), one = p(0, 3), two = p(9, 0);
  return <Ask label="A road along the x axis. One customer lives 3 above the start of the road, at 0, 3. The other one lives on the road at 9, 0. Between them, the stand is on the road at x, 0. Two dashed lines lead from the stand to the customers, both with a question mark."><Pane w={334} h={166}><line className="lab-way" x1={8} x2={326} y1={o[1]} y2={o[1]} /><line className="lab-way" x1={o[0]} x2={o[0]} y1={12} y2={o[1] + 8} />
    <Dash from={one} to={stand} /><Dash from={stand} to={[two[0], two[1]]} /><Dot at={one} r={6} /><Dot at={two} r={6} /><Dot at={stand} tone="blue" r={7} />
    <T at={[one[0] + 12, one[1] + 4]} to="start">(0, 3)</T><T at={[two[0], two[1] + 24]}>(9, 0)</T><T at={[stand[0], stand[1] + 24]}>stand (x, 0)</T><T at={[(one[0] + stand[0]) / 2 + 12, (one[1] + stand[1]) / 2 - 6]}>?</T><T at={[(stand[0] + two[0]) / 2, stand[1] - 10]}>?</T><T at={[o[0] - 4, o[1] + 24]} soft>road</T></Pane></Ask>;
}

/** dr-rope: a wall and a rope around three sides. The shape isn’t the best one. */
export function WallYard() {
  const l = 86, r = 246, top = 34, low = 146;
  return <Ask label="A yard seen from above. A wall runs along the top. The rope goes out from the wall by x meters, then along, and back to the wall by x meters. The side along has a question mark."><Pane w={334} h={186}><rect className="fig-box" x={l} y={top} width={r - l} height={low - top} /><rect className="fig-cell" x={30} y={top - 14} width={274} height={14} /><T at={[167, top - 20]} soft>wall</T>
    <path className="lab-step" d={path([[l, top], [l, low], [r, low], [r, top]])} /><T at={[l - 14, 95]} i>x</T><T at={[r + 14, 95]} i>x</T><T at={[166, low + 22]}>?</T><T at={[166, 95]} soft>tables</T><T at={[r + 12, low + 22]} to="start">rope: 20 m</T></Pane></Ask>;
}

/** ca-pr-box: a box without a lid. */
export function OpenBox() {
  const c = eye({ turn: -32, tilt: 28, k: 36, at: [82, 158] }), h = 2.6, a = 3, p = c.p, face = (pts: [number, number, number][], css: string) => <path className={css} d={path(pts.map((v) => p(...v)), true)} />, mid = (v: [number, number, number], w: [number, number, number]): V => { const q = p(...v), r = p(...w); return [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]; };
  return <Ask label="An open box, seen from above and from the side. Its bottom is a square, and both of its sides are labeled s. The height has a question mark. The box has no lid."><Pane w={300} h={226}>
    {face([[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0]], "fig-sheet")}{face([[0, a, 0], [a, a, 0], [a, a, h], [0, a, h]], "fig-sheet")}{face([[0, 0, 0], [0, a, 0], [0, a, h], [0, 0, h]], "fig-sheet")}{face([[a, 0, 0], [a, a, 0], [a, a, h], [a, 0, h]], "fig-sheet")}{face([[0, 0, 0], [a, 0, 0], [a, 0, h], [0, 0, h]], "fig-sheet")}
    <path className="fig-ring" d={path([p(0, 0, h), p(a, 0, h), p(a, a, h), p(0, a, h)], true)} />
    <T at={[mid([0, 0, 0], [a, 0, 0])[0] - 6, mid([0, 0, 0], [a, 0, 0])[1] + 20]} i>s</T><T at={[mid([a, 0, 0], [a, a, 0])[0] + 13, mid([a, 0, 0], [a, a, 0])[1] + 15]} i>s</T><T at={[p(0, 0, h / 2)[0] - 14, p(0, 0, h / 2)[1] + 5]}>?</T></Pane></Ask>;
}

/** la-pr-pages: three pages and their links. */
export function ThreePages() {
  const at: Record<string, V> = { A: [60, 40], B: [260, 40], C: [160, 156] };
  const link = (from: string, to: string) => { const p = at[from], q = at[to], n = Math.hypot(q[0] - p[0], q[1] - p[1]), u: V = [(q[0] - p[0]) / n, (q[1] - p[1]) / n], side = from === "C" || (from === "A" && to === "C") ? 8 : 0; const o: V = [-u[1] * side, u[0] * side]; return <Arrow key={from + to} from={[p[0] + u[0] * 28 + o[0], p[1] + u[1] * 28 + o[1]]} to={[q[0] - u[0] * 28 + o[0], q[1] - u[1] * 28 + o[1]]} tone="ink" />; };
  return <Ask label="Three web pages as circles, with an arrow for each link: from A to B, from A to C, from B to C, and from C to A."><Pane w={320} h={190}>{["AB", "AC", "BC", "CA"].map((l) => link(l[0], l[1]))}{Object.entries(at).map(([n, p]) => <g key={n}><circle className="fig-node" cx={p[0]} cy={p[1]} r={24} /><T at={[p[0], p[1] + 5]} i>{n}</T></g>)}</Pane></Ask>;
}
