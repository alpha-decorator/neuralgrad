import { Arrow } from "./marks";
import { Dash, Dot, eye, Fig, graph, Land, Pane, path, plane, range, T, type Eye, type V } from "./draw";

/* The diagrams of Calculus. */
const cups = (x: number, y: number) => (x - 5) ** 2 + 2 * (y - 3) ** 2 + 4;
/** One step of the height is drawn much smaller than one step of a dial. */
const flat = 0.1;
/** The points of a contour line of the tea machine that lie on the dials. */
const ring = (c: number, put: (x: number, y: number) => V) => { let on = false; return range(0, 2 * Math.PI, 90).map((t) => { const x = 5 + Math.sqrt(c - 4) * Math.cos(t), y = 3 + Math.sqrt((c - 4) / 2) * Math.sin(t), ok = x >= 0 && x <= 8 && y >= 0 && y <= 6, q = put(x, y), s = ok ? `${on ? "L" : "M"}${q[0]} ${q[1]}` : ""; on = ok; return s; }).join(""); };

/** The landscape of the tea machine, with its map on the floor below. */
export function Landscape() {
  const c = eye({ turn: -28, tilt: 34, k: 27, at: [36, 196] }), under = 5.6, floor = (x: number, y: number) => c.p(x, y, -under), up = (x: number, y: number) => c.p(x, y, cups(x, y) * flat), levels = [8, 13, 22];
  return (
    <Fig label="The surface of the complaints as a valley above the map of the two dials. Three rings of equal height on the surface, for 8, 13 and 22 complaints, are repeated on the flat map below."
      note="Above, the landscape: the height is the number of complaints. Below, its map. Each contour line is a ring of the landscape, seen from straight above. The green one is the ring for 13 complaints.">
      <Pane w={336} h={384}><path className="fig-box" d={path([floor(0, 0), floor(8, 0), floor(8, 6), floor(0, 6)], true)} />{levels.map((l) => <path key={l} className={l === 13 ? "ring-line on" : "ring-line"} d={ring(l, floor)} />)}
        <Dash from={up(5, 3)} to={floor(5, 3)} /><Land c={c} f={(x, y) => cups(x, y) * flat} x={[0, 8]} y={[0, 6]} n={14} />{levels.map((l) => <path key={l} className={l === 13 ? "ring-line on" : "ring-line top"} d={ring(l, (x, y) => c.p(x, y, l * flat))} />)}
        <Dot at={up(5, 3)} r={4} /><Dot at={floor(5, 3)} r={4} /><T at={[floor(4, 0)[0] - 14, floor(4, 0)[1] + 22]} to="end" soft>heat</T><T at={[floor(8, 3)[0] + 10, floor(8, 3)[1] + 18]} to="start" soft>time</T></Pane>
    </Fig>
  );
}

/** The landscape, cut open along the heat while the time stays at 1. */
export function CutOpen() {
  const c = eye({ turn: -14, tilt: 30, k: 31, at: [30, 250] }), at = (x: number, y = 1) => c.p(x, y, cups(x, y) * flat), low = (x: number) => c.p(x, 1, 0), m = -6 * flat, t = (x: number) => c.p(x, 1, 21 * flat + m * (x - 2));
  return (
    <Fig label="The landscape of the complaints, cut open where the time is 1. The cut shows a curve over the heat. At the heat 2, a straight line touches the curve and falls to the right."
      note="The time stays at 1, so you may move only along the cut. Its edge is an ordinary curve over the heat. The orange line touches it at the heat 2, and its slope, $-6$, is the partial derivative $\frac{\partial C}{\partial x}$ at $(2, 1)$.">
      <Pane w={330} h={292}><Land c={c} f={(x, y) => cups(x, y) * flat} x={[0, 8]} y={[1, 6]} /><path className="fig-cut" d={path([low(0), ...range(0, 8, 32).map((x) => at(x)), low(8)], true)} /><path className="line" d={path(range(0, 8, 32).map((x) => at(x)))} />
        <path className="lab-tangent" d={path([t(0.3), t(4)])} /><Dash from={at(2)} to={low(2)} /><Dot at={at(2)} /><T at={[low(2)[0], low(2)[1] + 19]}>2</T><T at={[low(5)[0], low(5)[1] + 19]} soft>heat, at the time 1</T><T at={[at(5)[0], at(5)[1] + 24]}>the slice</T></Pane>
    </Fig>
  );
}

/** Causes, what they move, and the result, with a slope on each link. */
function Links({ from, mid, to, a, b }: { from: string[]; mid: [string, string]; to: string; a: [string, string][]; b: [string, string] }) {
  const y = (i: number, n: number) => (n === 1 ? 100 : 44 + i * 112), X = [28, 166, 304];
  const link = (p: V, q: V, n: string, k: number, dy: number, tone: "blue" | "ink") => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return <g key={`${p}${q}`}><Arrow from={[p[0] + u[0] * 25, p[1] + u[1] * 25]} to={[q[0] - u[0] * 25, q[1] - u[1] * 25]} tone={tone} /><T at={[p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k + dy]}>{n}</T></g>; };
  const one = from.length === 1;
  return <Pane w={332} h={200}>{from.map((_, i) => mid.map((_, j) => link([X[0], y(i, from.length)], [X[1], y(j, 2)], a[i][j], one ? 0.5 : i === j ? 0.5 : 0.31, one ? (j ? 22 : -12) : i === j ? (i ? 20 : -9) : i ? 20 : -8, j ? "ink" : "blue")))}{mid.map((_, j) => link([X[1], y(j, 2)], [X[2], 100], b[j], 0.5, j ? 22 : -12, j ? "ink" : "blue"))}
    {[...from.map((n, i): [string, V] => [n, [X[0], y(i, from.length)]]), ...mid.map((n, j): [string, V] => [n, [X[1], y(j, 2)]]), [to, [X[2], 100]] as [string, V]].map(([n, p]) => <g key={n}><circle className="fig-node" cx={p[0]} cy={p[1]} r={22} /><T at={[p[0], p[1] + 5]} i>{n}</T></g>)}</Pane>;
}
export const WheelPaths = () => (
  <Fig label="A graph with one path from the wheel t over the heat x to the complaints C, with the slopes minus 1 and 2, and another path over the time y, with the slopes minus 2 and minus 4."
    note="The numbers are the slopes at $t = 2$. The upper path gives $-1 \cdot 2 = -2$, the lower one $-2 \cdot (-4) = 8$. Both arrive at $C$, so add them: $-2 + 8 = 6$.">
    <Links from={["t"]} mid={["x", "y"]} to="C" a={[["−1", "−2"]]} b={["2", "−4"]} />
  </Fig>
);
export const DialPaths = () => (
  <Fig label="A graph from the dials x and y over the meters S and B to the complaints K. The slopes are 2 from x to S, 1 from x to B, 3 from y to S, 4 from y to B, minus 4 from S to K and 2 from B to K."
    note="The four numbers on the left are $J_g$, and the two on the right are $J_f$. From $x$, two paths lead to $K$: $2 \cdot (-4) + 1 \cdot 2 = -6$. From $y$, two others: $3 \cdot (-4) + 4 \cdot 2 = -4$. The matrix product does exactly this.">
    <Links from={["x", "y"]} mid={["S", "B"]} to="K" a={[["2", "1"], ["3", "4"]]} b={["−4", "2"]} />
  </Fig>
);

/** The three shapes of the ground around a flat place. */
export function ThreeGrounds() {
  const all: [string, (x: number, y: number) => number, number][] = [["Minimum: a bowl", (x, y) => 0.62 * (x * x + y * y), 34], ["Maximum: a hill", (x, y) => 1.1 - 0.62 * (x * x + y * y), 26], ["Saddle point", (x, y) => 0.6 + 0.6 * (x * x - y * y), 26]];
  const over = (c: Eye, f: (x: number, y: number) => number, way: (t: number) => V) => path(range(-1, 1, 24).map((t) => { const [x, y] = way(t); return c.p(x, y, f(x, y)); }));
  return (
    <Fig small label="Three surfaces, each with a flat place in the middle. The bowl rises in all directions, the hill falls in all directions, and the saddle rises along one line and falls along another."
      note="The dot marks the flat place. In the bowl, every way leads up, and on the hill, every way leads down. On the saddle, the blue way rises on both sides of the dot, and the orange way falls on both sides.">
      {all.map(([name, f, tilt], i) => { const c = eye({ turn: 32, tilt, k: 62, at: [101, 116] }); return <Pane key={name} w={202} h={168} name={name}><Land c={c} f={f} x={[-1, 1]} y={[-1, 1]} n={10} />{i === 2 && <><path className="lab-tangent" d={over(c, f, (t) => [0, t])} /><path className="line" d={over(c, f, (t) => [t, 0])} /></>}<Dot at={c.p(0, 0, f(0, 0))} /></Pane>; })}
    </Fig>
  );
}

/** The loss of the tea machine for four learning rates, as it really runs. */
export function FourRates() {
  const s = plane([0, 12], [0, 40], 20, 5.6, 16), run = (rate: number) => { let x = 1, y = 1; const out: V[] = [[0, cups(x, y)]]; for (let i = 1; i <= 12; i++) { x -= rate * 2 * (x - 5); y -= rate * 4 * (y - 3); out.push([i, cups(x, y)]); } return out; };
  const all: [number, string, string, V][] = [[0.02, "0.02", "line", [8.4, 18]], [0.2, "0.2", "line-best", [3.4, 5.4]], [0.5, "0.5", "lab-tangent ink", [10.6, 13.2]], [0.53, "0.53", "lab-tangent", [5.9, 33]]];
  return (
    <Fig label="Four curves of the complaints over 12 steps, all starting at 28. With the rate 0.02 the curve falls slowly, with 0.2 it falls quickly to 4, with 0.5 it stays at 12, and with 0.53 it rises again and leaves the picture."
      note="The tea machine, four times from the same start $(1, 1)$. The rate 0.02 is too small, and 0.2 is right. With 0.5, the time dial jumps from side to side forever, and the curve stays at 12. With 0.53, it runs away.">
      <Pane w={s.w + 34} h={s.h + 40}><g transform="translate(26 18)"><g className="axis">{[0, 10, 20, 30, 40].map((v) => { const p = s.p([0, v]), q = s.p([12, v]); return <g key={v}><line x1={p[0]} x2={q[0]} y1={p[1]} y2={p[1]} /><text x={p[0] - 9} y={p[1] + 4} textAnchor="end">{v}</text></g>; })}{[0, 4, 8, 12].map((v) => <text key={v} x={s.p([v, 0])[0]} y={s.p([0, 0])[1] + 19} textAnchor="middle">{v}</text>)}</g>
        {all.map(([rate, n, css, p]) => { const way = run(rate).filter((v) => v[1] <= 40.5); return <g key={n}><path className={css} d={path(way.map(s.p))} /><T at={s.p(p)}>{n}</T></g>; })}</g><T at={[4, 13]} to="start" soft>Complaints</T><T at={[s.w + 14, s.h + 36]} to="end" soft>Steps</T></Pane>
    </Fig>
  );
}

/** Two walks on one curve, with the same rate and a different start. */
export function TwoStarts() {
  const f = (x: number) => 0.1 * (x * x - 4) ** 2 + 0.3 * x + 1.2, slope = (x: number) => 0.4 * x * (x * x - 4) + 0.3, s = plane([-3.05, 3.05], [0, 4.6], 51, 44), at = s.p, walk = (x: number) => { const out = [x]; for (let i = 0; i < 14; i++) out.push(out[i] - 0.16 * slope(out[i])); return out; };
  const A = walk(-0.35), B = walk(0.55), end = (w: number[]) => at([w[14], f(w[14])]);
  return (
    <Fig label="A curve with two valleys and a hill between them. Two walks start close to each other, on both sides of the hilltop. One ends in the lower valley on the left, the other in the higher valley on the right."
      note="Two starts, close together on both sides of the hilltop, and the same rule. One walk ends in the global minimum. The other one stops in a local minimum, because the slope there is 0 as well.">
      <Pane w={s.w} h={s.h + 24}><path className="line" d={graph(s, f)} />{A.map((x, i) => <Dot key={`a${i}`} at={at([x, f(x)])} tone="green" r={i ? 4 : 7} />)}{B.map((x, i) => <Dot key={`b${i}`} at={at([x, f(x)])} tone="orange" r={i ? 4 : 7} />)}
        <T at={[at([A[0], f(A[0])])[0] - 8, at([0, f(A[0])])[1] - 14]} to="end">start 1</T><T at={[at([B[0], f(B[0])])[0] + 8, at([0, f(B[0])])[1] - 14]} to="start">start 2</T><T at={[end(A)[0], end(A)[1] + 24]}>global minimum</T><T at={[end(B)[0], end(B)[1] + 24]}>local minimum</T></Pane>
    </Fig>
  );
}

/** The tangent plane as a board that leans against the landscape. */
export function LeaningBoard() {
  const c = eye({ turn: 48, tilt: 8, k: 28, at: [142, 212] }), T2 = (x: number, y: number) => (15 - 6 * (x - 2) - 4 * (y - 2)) * 0.13, f = (x: number, y: number) => cups(x, y) * 0.13, at = (x: number, y: number) => c.p(x, y, T2(x, y)), o = c.p(2, 2, f(2, 2));
  return (
    <Fig label="The landscape of the complaints, seen from outside and from low down. A flat board leans against its slope and touches it at one point, the setting 2, 2."
      note="Here you look at the valley from outside. The board touches the landscape at $(2, 2)$ and has the same slope there in every direction. Around that point, the two are almost the same. Farther away, the ground bends off, and the board doesn’t.">
      <Pane w={320} h={216}><Land c={c} f={f} x={[0, 8]} y={[0, 6]} n={14} /><path className="fig-board" d={path([at(0.5, 0.7), at(3.5, 0.7), at(3.5, 3.3), at(0.5, 3.3)], true)} />{[1.5, 2.5].map((v) => <path key={v} className="fig-thin" d={path([at(v, 0.7), at(v, 3.3)])} />)}<Dot at={o} /><T at={[o[0] + 11, o[1] - 5]} to="start">(2, 2)</T></Pane>
    </Fig>
  );
}

/** Newton’s step on one slice: go to the bottom of the parabola that fits here. */
export function Parabola() {
  const f = (t: number) => t ** 3 - 3 * t, a = 0.5, g = 3 * a * a - 3, b = 6 * a, q = (t: number) => f(a) + g * (t - a) + 0.5 * b * (t - a) ** 2, to = a - g / b, s = plane([-0.35, 2.2], [-2.9, 1.2], 120, 58), at = s.p, line = (t: number) => f(a) + g * (t - a);
  return (
    <Fig label="The curve t cubed minus 3t with a point at 0.5. A parabola touches the curve there and has the same bend. Its lowest place lies at 1.25, near the real minimum at 1."
      note="This is $f(t) = t^3 - 3t$, the part of the hotel machine that belongs to one dial. Gradient descent knows only the straight line. Newton’s method fits a parabola with the same slope and the same bend, and leaps to its lowest place: from 0.5 to 1.25. The real minimum is at 1, so the next leap starts much closer.">
      <Pane w={s.w} h={s.h + 22}><path className="line" d={graph(s, f)} /><path className="lab-tangent" d={graph(s, q)} strokeDasharray="7 6" /><path className="lab-way" d={graph(s, line, 0.02, 1.15)} strokeDasharray="2 4" /><line className="lab-way" x1={at([-0.35, 0])[0]} x2={at([2.2, 0])[0]} y1={at([0, -2.9])[1]} y2={at([0, -2.9])[1]} />
        <Dash from={at([a, f(a)])} to={at([a, -2.9])} /><Dash from={at([to, q(to)])} to={at([to, -2.9])} /><Dot at={at([a, f(a)])} r={6} /><Dot at={at([to, q(to)])} tone="orange" r={6} /><Dot at={at([1, -2])} tone="green" r={6} />
        <T at={[at([a, 0])[0], at([0, -2.9])[1] + 19]}>0.5</T><T at={[at([1, 0])[0], at([0, -2.9])[1] + 19]} soft>1</T><T at={[at([to, 0])[0], at([0, -2.9])[1] + 19]}>1.25</T><T at={[at([1.72, f(1.72)])[0] + 14, at([0, f(1.72)])[1] + 8]} to="start">curve</T><T at={[at([0, q(-0.2)])[0] + 24, at([0, q(-0.2)])[1] - 8]} to="start">parabola</T></Pane>
    </Fig>
  );
}

/** What flows through each side of the box from the text. */
export function BoxFlow() {
  const x = 106, y = 62, w = 118, k = 86, m = w / 2;
  return (
    <Fig label="A square box with an arrow on each side. On the right, 0.5625 flows out. On the left, 0.0625 flows in. At the top and at the bottom, 0.25 flows out."
      note="The arrows are as long as the flow is strong. Only the left one points into the box. More goes out than in, and the difference, 1, is the divergence.">
      <Pane w={330} h={242}><rect className="fig-box" x={x} y={y} width={w} height={w} rx={4} /><Arrow from={[x + w, y + m]} to={[x + w + 0.5625 * k, y + m]} tone="orange" /><Arrow from={[x - 14, y + m]} to={[x + 2, y + m]} /><Arrow from={[x + m, y]} to={[x + m, y - 0.25 * k - 4]} tone="orange" /><Arrow from={[x + m, y + w]} to={[x + m, y + w + 0.25 * k + 4]} tone="orange" />
        <T at={[x + w + 26, y + m - 14]} to="start">0.5625 out</T><T at={[x - 18, y + m - 14]} to="end">0.0625 in</T><T at={[x + m + 14, y - 12]} to="start">0.25 out</T><T at={[x + m + 14, y + w + 22]} to="start">0.25 out</T><T at={[x + m, y + m + 5]}>net: 1 out</T></Pane>
    </Fig>
  );
}
