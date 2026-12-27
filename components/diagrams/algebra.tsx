import { Arrow, F } from "./marks";
import { Dash, Dot, eye, Fig, graph, Pane, path, plane, plus, range, Right, Ruled, T, times, Vec, type Area, type Eye, type V } from "./draw";

/* The diagrams of Linear algebra. A matrix is written as its two columns. */
type M = [V, V];
const move = (m: M, v: V): V => plus(times(v[0], m[0]), times(v[1], m[1])), one: M = [[1, 0], [0, 1]];

/** Each equation is a line, and the solution is where they cross. */
export function Crossing() {
  const s = plane([-0.9, 7], [-0.9, 8.6], 34, 28), at = s.p, dots: V[] = [[5, 0], [4, 1], [3, 2], [0, 5]];
  return (
    <Fig label="Two lines on a plane. The line x plus y equals 5 goes through 5, 0 and 0, 5. The steeper line 2x plus y equals 8 goes through 4, 0 and 0, 8. They cross at 3, 2."
      note="The dots on the blue line are the pairs from the text. All of them give the right amount of cardamom. Only $(3, 2)$ is on the ginger line as well.">
      <Pane w={s.w} h={s.h}><Ruled s={s} marks={2} /><path className="line" d={graph(s, (x) => 5 - x, -0.9, 5.9)} /><path className="lab-tangent ink" d={graph(s, (x) => 8 - 2 * x, -0.3, 4.45)} />
        {dots.map((d) => <Dot key={d[0]} at={at(d)} tone="blue" />)}<Dot at={at([4, 0])} /><Dot at={at([0, 8])} /><Dot at={at([3, 2])} tone="green" r={8} />
        <T at={[at([3, 2])[0] + 14, at([3, 2])[1] - 4]} to="start">(3, 2)</T><T at={[at([1, 6])[0] + 12, at([1, 6])[1] - 4]} to="start">ginger: 2x + y = 8</T><T at={[at([5, 0])[0] + 8, at([5, 0])[1] - 22]} to="start">cardamom:</T><T at={[at([5, 0])[0] + 8, at([5, 0])[1] - 6]} to="start">x + y = 5</T></Pane>
    </Fig>
  );
}

/** One, none or endless solutions. */
export function ThreeCases() {
  const all: [name: string, f: (x: number) => number, g: (x: number) => number][] = [["They cross: one", (x) => 5 - x, (x) => 8 - 2 * x], ["Parallel: none", (x) => (5 - x) / 2, (x) => (8 - 2 * x) / 4], ["The same line: endless", (x) => (4 - x) / 2, (x) => (4 - x) / 2]];
  return (
    <Fig small label="Three pairs of lines: two that cross at one point, two parallel ones, and two that lie on top of each other."
      note="The three systems of this lesson. In the third picture, the thin line lies exactly on the thick one, so every point of it is a solution.">
      {all.map(([name, f, g], i) => { const s = plane([-0.6, 5.6], [-0.7, 5.6], 30, 24); return <Pane key={name} w={s.w} h={s.h} name={name}><Ruled s={s} /><path className="line" d={graph(s, f)} style={i === 2 ? { strokeWidth: 8, opacity: 0.45 } : undefined} /><path className="lab-tangent ink" d={graph(s, g)} />{i === 0 && <Dot at={s.p([3, 2])} tone="green" r={7} />}</Pane>; })}
    </Fig>
  );
}

const Up = ({ c, from = [0, 0, 0], to, tone }: { c: Eye; from?: [number, number, number]; to: [number, number, number]; tone?: "blue" | "ink" | "orange" | "green" }) => <Arrow from={c.p(...from)} to={c.p(...to)} tone={tone} />;
/** Three arrows in space: the third one in the sheet of the others, or out of it. */
export function Sheet() {
  const pane = (name: string, w: [number, number, number], label: string) => { const c = eye({ turn: -30, tilt: 35, k: 80, at: [110, 208] }), at = (a: number, b: number) => c.p(a, b, a + b), tip = c.p(...w);
    return <Pane w={310} h={256} name={name}><path className="fig-sheet" d={path([at(-0.25, -0.25), at(1.3, -0.25), at(1.3, 1.3), at(-0.25, 1.3)], true)} />
      {[0, 0.5, 1].map((v) => <g key={v} className="axis"><path className="fig-thin" d={path([at(v, -0.25), at(v, 1.3)])} /><path className="fig-thin" d={path([at(-0.25, v), at(1.3, v)])} /></g>)}
      <Up c={c} to={[1, 0, 1]} /><Up c={c} to={[0, 1, 1]} tone="ink" /><Up c={c} to={w} tone="orange" />
      <T at={[at(1, 0)[0] + 10, at(1, 0)[1] + 14]} to="start">v₁</T><T at={[at(0, 1)[0] - 3, at(0, 1)[1] - 9]}>v₂</T><T at={[tip[0] + (label === "v₃" ? 10 : 0), tip[1] - 9]}>{label}</T></Pane>; };
  return (
    <Fig label="Two pictures of a flat, tilted sheet that two arrows span. In the first, the third arrow lies in the sheet. In the second, it sticks out of the sheet."
      note="The first picture has the three vectors from above. The third is $(1, 1, 2)$, the sum of the others, and it lies flat in their sheet. In the second picture, $(0, 0, 2)$ takes its place. It leaves the sheet, so now you can also reach places above and below it.">
      {pane("In the sheet: dependent", [1, 1, 2], "v₃")}{pane("Out of the sheet: independent", [0, 0, 2], "(0, 0, 2)")}
    </Fig>
  );
}

const Letter = ({ s, m, was }: { s: Area; m: M; was?: boolean }) => <path className={was ? "lab-sign was" : "lab-sign"} d={path(F.map((p) => s.p(move(m, p))), true)} />;
/** The five movements, each on the same letter. */
export function FiveSigns() {
  const all: [string, M][] = [["Scaling", [[2, 0], [0, 1]]], ["Reflection", [[-1, 0], [0, 1]]], ["Shear", [[1, 0], [1, 1]]], ["Quarter turn", [[0, 1], [-1, 0]]], ["Projection", [[1, 0], [0, 0]]]];
  return (
    <Fig small label="The letter F before and after five movements: twice as wide, mirrored, leaning to the right, turned to the left by a quarter, and pressed flat onto the horizontal axis."
      note="The gray F is the sign before the movement. The blue arrow is where $(1, 0)$ lands, and the second arrow is where $(0, 1)$ lands: the two columns of each matrix.">
      {all.map(([name, m]) => { const s = plane([-1.8, 2.8], [-0.5, 1.8], 38), flat = !m[1][0] && !m[1][1]; return <Pane key={name} w={s.w} h={s.h} name={name}><Ruled s={s} /><Letter s={s} m={one} was />
        {flat ? <line className="lab-len blue" x1={s.p([0, 0])[0]} y1={s.p([0, 0])[1]} x2={s.p([1, 0])[0]} y2={s.p([1, 0])[1]} style={{ opacity: 0.5 }} /> : <Letter s={s} m={m} />}<Vec s={s} to={m[0]} />{flat ? <Dot at={s.p([0, 0])} r={4} /> : <Vec s={s} to={m[1]} tone="ink" />}</Pane>; })}
    </Fig>
  );
}

/** Where the two unit steps stand after a turn. */
export function TurnColumns() {
  const s = plane([-1.25, 1.35], [-0.3, 1.25], 120), at = s.p, a = (35 * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a), o = at([0, 0]), arc = (from: number, r: number) => path(range(from, from + a, 12).map((t) => at([r * Math.cos(t), r * Math.sin(t)])));
  return (
    <Fig label="Half of the unit circle. The arrow from 1, 0 has turned by the angle theta to the point cosine, sine. The arrow from 0, 1 has turned by the same angle to the point minus sine, cosine. The two dashed triangles have the same shape."
      note="Both arrows turn by the same angle, so the two triangles are equal, and one is a quarter turn ahead of the other. What was the way **across** in the first one, $\cos\theta$, is the way **up** in the second. And $\sin\theta$ goes to the left there, so it gets the minus.">
      <Pane w={s.w} h={s.h}><path className="lab-circle strong" d={path(range(-0.12, Math.PI + 0.12, 60).map((t) => at([Math.cos(t), Math.sin(t)])))} /><Ruled s={s} bare />
        <Vec s={s} to={[1, 0]} faint /><Vec s={s} to={[0, 1]} tone="ink" faint /><Dash from={at([c, n])} to={at([c, 0])} /><Dash from={at([-n, c])} to={at([0, c])} />
        <path className="lab-angle" d={arc(0, 0.34)} /><path className="lab-angle" d={arc(Math.PI / 2, 0.34)} /><T at={at([0.46, 0.1])} i>θ</T><T at={at([-0.14, 0.42])} i>θ</T>
        <Vec s={s} to={[c, n]} /><Vec s={s} to={[-n, c]} tone="ink" />
        <T at={[at([c, 0])[0] - 45, o[1] + 19]}>cos θ</T><T at={[at([c, n / 2])[0] + 7, at([c, n / 2])[1] + 5]} to="start">sin θ</T><T at={[at([-n / 2, c])[0], at([0, c])[1] - 7]}>sin θ</T><T at={[o[0] + 7, at([0, 0.52])[1]]} to="start">cos θ</T></Pane>
    </Fig>
  );
}

/** The line at a right angle to an arrow divides the plane by the sign of the dot product. */
export function SignSides() {
  const s = plane([-5.2, 5.4], [-4, 5.6], 30), at = s.p, who: [string, V, "start" | "middle" | "end", number, number][] = [["Asha: 24", [4, 3], "start", -14, 27], ["Ben: 0", [-4, 3], "middle", 6, -12], ["Chen: −17", [-3, -2], "middle", 4, 20]];
  return (
    <Fig label="The new customer’s arrow 3, 4 and a line at a right angle to it through the origin. Asha’s arrow lies on the same side as the new customer’s, Ben’s lies on the line, and Chen’s lies on the other side."
      note="The dashed line stands at a right angle to the orange arrow, the new customer. On the colored side, every dot product is positive. On the line it is 0, and on the other side it is negative.">
      <Pane w={s.w} h={s.h}><path className="lab-reach" d={path([at([-5.2, 3.9]), at([5.2, -3.9]), at([5.4, -4]), at([5.4, 5.6]), at([-5.2, 5.6])], true)} /><Ruled s={s} /><Dash from={at([-5.2, 3.9])} to={at([5.2, -3.9])} />
        <Vec s={s} to={[3, 4]} tone="orange" /><Right p={at([0, 0])} a={at([3, 4])} b={at([-4, 3])} />{who.map(([n, v, to, dx, dy]) => <g key={n}><Vec s={s} to={v} /><T at={[at(v)[0] + dx, at(v)[1] + dy]} to={to}>{n}</T></g>)}
        <T at={[at([3, 4])[0], at([3, 4])[1] - 9]}>new customer</T><T at={at([3.9, -1.4])} soft>positive</T><T at={at([-3.6, 0.7])} soft>negative</T></Pane>
    </Fig>
  );
}

/** Shadows on perpendicular streets add up to the point. On crooked ones they don’t. */
export function TwoShadows() {
  const b: V = [2, 11], q: V = [0.6, 0.8], pane = (name: string, w: V, len: number) => { const s = plane([-5, 8], [-1, 18.8], 17), at = s.p, p = times(10, q), r = times(len, w), sum = plus(p, r), hit = Math.hypot(sum[0] - b[0], sum[1] - b[1]) < 0.01, far = (v: V): [V, V] => [at(times(-1.1, v)), at(times(12.5, v))];
    return <Pane w={s.w} h={s.h} name={name}>{[q, w].map((v, i) => <line key={i} className="lab-way" style={{ opacity: 0.5 }} x1={far(v)[0][0]} y1={far(v)[0][1]} x2={far(v)[1][0]} y2={far(v)[1][1]} />)}
      <Dash from={at(b)} to={at(p)} /><Dash from={at(b)} to={at(r)} /><Vec s={s} to={p} /><Vec s={s} to={r} tone="ink" />{!hit && <><Vec s={s} from={p} to={sum} tone="ink" faint /><Vec s={s} from={r} to={sum} faint /><Dot at={at(sum)} tone="orange" r={7} /><T at={[at(sum)[0] + 12, at(sum)[1] + 5]} to="start">the sum</T></>}
      <Dot at={at(b)} tone={hit ? "green" : "ink"} r={7} /><T at={[at(b)[0] + 12, at(b)[1] + 3]} to="start" i>b</T><T at={[at(times(5, q))[0] + 12, at(times(5, q))[1] + 8]} to="start">10</T><T at={[at(times(len / 2, w))[0] - 10, at(times(len / 2, w))[1] + (hit ? 16 : 4)]} to="end">{len}</T></Pane>; };
  return (
    <Fig label="A point b and its shadows on two streets. If the streets are perpendicular, the two shadows add up to b. If the streets are crooked, their sum lies far above b."
      note="The perpendicular streets are $q_1$ and $q_2$. Their shadows are 10 and 5 long, and together they lead exactly to $b$. In the second picture, one street is crooked: both shadows run upward and share a part of the way. It is counted twice, and the sum misses $b$.">
      {pane("Perpendicular streets", [-0.8, 0.6], 5)}{pane("Crooked streets", [-0.28, 0.96], 10)}
    </Fig>
  );
}

/** Least squares in space: the sales, the nearest point of the column space, and the error. */
export function NearestInSpace() {
  // True lengths. In the sheet, the first direction runs along the column of ones, and the second at a right angle to it.
  const c = eye({ turn: 18, tilt: 27, k: 36, at: [54, 196] }), at = (x: number, y: number, z = 0) => c.p(x, y, z), a = Math.sqrt(3), d = Math.SQRT2, p: V = [3 * a, 2 * d], e = Math.sqrt(6), top = at(...p, e), foot = at(...p);
  return (
    <Fig label="A flat sheet, the column space of A, with the two columns as arrows in it. The arrow b sticks out of the sheet. Straight below its tip lies the point Aw in the sheet, and the error stands at a right angle to the sheet."
      note="Every choice of $w$ gives a point $Aw$ in the sheet. The sales $b$ lie outside of it. The nearest point is straight below, at $w = (1, 2)$, and there the error $e = b - Aw$ is perpendicular to both columns. For these sales, $Aw = (1, 3, 5)$ and $e = (1, -2, 1)$.">
      <Pane w={336} h={236}><path className="fig-sheet" d={path([at(-0.8, -1), at(6.9, -1), at(6.9, 4.4), at(-0.8, 4.4)], true)} /><Up c={c} to={[p[0], p[1], 0]} /><Up c={c} to={[a, 0, 0]} tone="ink" /><Up c={c} to={[a, d, 0]} tone="ink" />
        <Up c={c} to={[p[0], p[1], e]} tone="green" /><Up c={c} from={[p[0], p[1], 0]} to={[p[0], p[1], e]} tone="orange" /><Right p={foot} a={top} b={at(0, 0)} />
        <T at={[top[0] - 4, top[1] - 9]} i>b</T><T at={[top[0] + 11, (top[1] + foot[1]) / 2 + 5]} to="start" i>e</T><T at={[foot[0] + 9, foot[1] + 10]} to="start" i>Aw</T><T at={[at(a, 0)[0] + 6, at(a, 0)[1] + 16]}>ones</T><T at={[at(a, d)[0] - 4, at(a, d)[1] - 9]}>weeks</T><T at={[at(4.9, -0.62)[0], at(4.9, -0.62)[1]]} soft>column space</T></Pane>
    </Fig>
  );
}

/** Who stays and who changes the stand. */
export function StandFlow() {
  const y = 106, a = 92, b = 244, loop = (x: number, k: number) => `M${x + k * 14} ${y - 35}C${x + k * 46} ${y - 96} ${x - k * 46} ${y - 96} ${x - k * 14} ${y - 38}`;
  const Tip = ({ to, from }: { from: V; to: V }) => <Arrow from={from} to={to} tone="ink" />;
  return (
    <Fig label="Two circles, the Station and the new stand. From the Station, an arrow back to itself says 0.9 and an arrow to the new stand 0.1. From the new stand, an arrow back to itself says 0.8 and an arrow to the Station 0.2."
      note="The arrows that leave one stand are one column of the matrix. For the Station, that is 0.9 back to itself and 0.1 to the other side. Together they make 1.">
      <Pane w={336} h={186}><path className="fig-flow" d={loop(a, 1)} /><Tip from={[a - 20, y - 52]} to={[a - 13, y - 36]} /><path className="fig-flow" d={loop(b, 1)} /><Tip from={[b - 20, y - 52]} to={[b - 13, y - 36]} />
        <path className="fig-flow" d={`M${a + 36} ${y - 14}Q${(a + b) / 2} ${y - 36} ${b - 46} ${y - 17}`} /><Tip from={[b - 52, y - 19]} to={[b - 36, y - 12]} /><path className="fig-flow" d={`M${b - 36} ${y + 14}Q${(a + b) / 2} ${y + 36} ${a + 46} ${y + 17}`} /><Tip from={[a + 52, y + 19]} to={[a + 36, y + 12]} />
        <circle className="fig-node blue" cx={a} cy={y} r={36} /><circle className="fig-node" cx={b} cy={y} r={36} /><T at={[a, y + 5]}>Station</T><T at={[b, y - 3]}>new</T><T at={[b, y + 14]}>stand</T>
        <T at={[a, 14]}>0.9</T><T at={[b, 14]}>0.8</T><T at={[(a + b) / 2, y - 34]}>0.1</T><T at={[(a + b) / 2, y + 45]}>0.2</T></Pane>
    </Fig>
  );
}

/** An arrow as two parts along the eigenvectors, before and after the matrix. */
export function OwnParts() {
  const pane = (name: string, x: V, p: V, q: V, says: [string, string, string]) => { const s = plane(x, [-5, 11], 20), at = s.p, sum = plus(p, q), line = (v: V, a: number, b: number) => <line className="lab-way" style={{ opacity: 0.5 }} x1={at(times(a, v))[0]} y1={at(times(a, v))[1]} x2={at(times(b, v))[0]} y2={at(times(b, v))[1]} />;
    return <Pane w={s.w} h={s.h} name={name}>{line([1, 1], -1, Math.min(11, x[1]))}{line([1, -2], -1, 2.5)}<Dash from={at(p)} to={at(sum)} /><Dash from={at(q)} to={at(sum)} /><Vec s={s} to={p} /><Vec s={s} to={q} tone="ink" /><Vec s={s} to={sum} tone="orange" />
      <T at={[at(p)[0] - 6, at(p)[1] - 9]} to={p[0] > 5 ? "end" : "middle"}>{says[0]}</T><T at={[at(q)[0] + 9, at(q)[1] + 9]} to="start">{says[1]}</T><T at={[at(sum)[0] + 8, at(sum)[1] + (p[0] > 5 ? 26 : -5)]} to={p[0] > 5 ? "middle" : "start"}>{says[2]}</T></Pane>; };
  return (
    <Fig label="On the left, the arrow 3, 0 as the sum of 2, 2 and 1, minus 2. On the right, the first part has become 10, 10 and the second 2, minus 4, and their sum is 12, 6."
      note="Both pictures have the same scale. Each part stays on its own line: the first becomes 5 times as long, and the second twice as long. The orange arrow is their sum. It turns, because its parts grow unequally.">
      {pane("Before", [-1.5, 6], [2, 2], [1, -2], ["(2, 2)", "(1, −2)", "(3, 0)"])}{pane("After the matrix", [-1.5, 13.6], [10, 10], [2, -4], ["5 · (2, 2)", "2 · (1, −2)", "(12, 6)"])}
    </Fig>
  );
}

/** The three steps of the SVD, one after the other. */
export function TurnStretchTurn() {
  const k = Math.sqrt(5), v: M = [[2 / k, 1 / k], [-1 / k, 2 / k]], u: M = [[1 / k, 2 / k], [-2 / k, 1 / k]];
  const all: [string, M][] = [["The circle", v], ["After $V^T$: turned", one], ["After $\\Sigma$: stretched", [[3, 0], [0, 2]]], ["After $U$: turned", [times(3, u[0]), times(2, u[1])]]];
  return (
    <Fig small label="Four pictures. A circle with two perpendicular arrows. The same circle, turned so that the arrows lie on the axes. An ellipse, 3 wide and 2 high from its center. The same ellipse, turned."
      note="Follow the two arrows. A turn doesn’t change the shape of the circle, only the place of the arrows. All the stretching happens in the middle step, straight along the axes, by 3 and by 2.">
      {all.map(([name, m]) => { const s = plane([-3.2, 3.2], [-3.1, 3.1], 20, 20, 8); return <Pane key={name} w={s.w} h={s.h} name={name}><Ruled s={s} /><path className="lab-area" d={path(range(0, 2 * Math.PI, 48).map((t) => s.p(move(m, [Math.cos(t), Math.sin(t)]))), true)} /><Vec s={s} to={m[0]} /><Vec s={s} to={m[1]} tone="ink" /></Pane>; })}
    </Fig>
  );
}

/** The null space, the same line moved, and the point of it that is nearest to the origin. */
export function MovedLine() {
  const s = plane([-3.6, 6.4], [-3.6, 5.6], 32), at = s.p;
  return (
    <Fig label="Two parallel lines. The null space goes through the origin. The solutions form the same line, moved to 4, 0. The arrow from the origin to 2, 2 meets the line of the solutions at a right angle."
      note="Take the null space and move it by $p = (4, 0)$, and you have all solutions. The green point, $(2, 2)$, is the smallest one: the arrow to it stands at a right angle to both lines.">
      <Pane w={s.w} h={s.h}><Ruled s={s} marks={2} /><path className="lab-tangent ink" d={graph(s, (x) => -x)} /><path className="line" d={graph(s, (x) => 4 - x)} />
        <Vec s={s} from={[-2, 2]} to={[2, 2]} tone="ink" faint /><Vec s={s} to={[4, 0]} tone="orange" /><Vec s={s} to={[2, 2]} tone="green" /><Right p={at([2, 2])} a={at([0, 0])} b={at([4, 0])} /><Dot at={at([2, 2])} tone="green" r={6} />
        <T at={[at([4, 0])[0] + 6, at([4, 0])[1] - 9]} to="start">p = (4, 0)</T><T at={[at([2, 2])[0] + 11, at([2, 2])[1] - 3]} to="start">(2, 2)</T><T at={[at([-0.4, 4.4])[0] + 14, at([-0.4, 4.4])[1] - 8]} to="start">all solutions</T><T at={[at([2.2, -2.2])[0] + 13, at([2.2, -2.2])[1] + 4]} to="start">null space</T></Pane>
    </Fig>
  );
}

/** The third vector loses its shadow on the sheet of the first two. */
export function ThirdArrow() {
  const c = eye({ turn: 26, tilt: 24, k: 46, at: [96, 220] }), at = c.p, top = at(3, 3, 3), foot = at(3, 3, 0);
  return (
    <Fig label="Two perpendicular directions on a flat sheet. A third arrow sticks out of the sheet. Its two shadows along the directions add up to the point below its tip. What is left stands upright on the sheet."
      note="The numbers are those of the example: $a_3$ has a shadow of 3 on $q_1$ and another one of 3 on $q_2$. Take away only one, and the rest still leans over the sheet. Take away both, and what is left, $r_3$, stands upright.">
      <Pane w={330} h={264}><path className="fig-sheet" d={path([at(-0.6, -0.6, 0), at(4.1, -0.6, 0), at(4.1, 4.1, 0), at(-0.6, 4.1, 0)], true)} /><Dash from={at(3, 0, 0)} to={foot} /><Dash from={at(0, 3, 0)} to={foot} /><Dash from={at(0, 0, 0)} to={foot} />
        <Up c={c} to={[3, 0, 0]} /><Up c={c} to={[0, 3, 0]} tone="ink" /><Up c={c} to={[3, 3, 3]} tone="green" /><Up c={c} from={[3, 3, 0]} to={[3, 3, 3]} tone="orange" /><Right p={foot} a={top} b={at(0, 0, 0)} />
        <T at={[at(3, 0, 0)[0] + 6, at(3, 0, 0)[1] + 18]}>3 · q₁</T><T at={[at(0, 3, 0)[0] - 4, at(0, 3, 0)[1] - 9]} to="end">3 · q₂</T><T at={[top[0], top[1] - 8]}>a₃</T><T at={[top[0] + 10, (top[1] + foot[1]) / 2 + 5]} to="start">r₃</T></Pane>
    </Fig>
  );
}

type Corner = [name: string, value: string];
/** Four stations and four arrows: the direct way, and the way around over the other map. */
function Around({ from, to, down, over, up, direct, corners }: { from: string; to: string; down: string; over: string; up: string; direct: string; corners: [Corner, Corner, Corner, Corner] }) {
  const spot: V[] = [[66, 36], [270, 36], [66, 176], [270, 176]];
  return <Pane w={336} h={212}>{spot.map(([x, y], i) => <g key={i}><rect className={i < 2 ? "fig-box blue" : "fig-box"} x={x - 60} y={y - 28} width={120} height={56} rx={14} /><T at={[x, corners[i][1] ? y - 4 : y + 5]} soft>{corners[i][0]}</T><T at={[x, y + 15]}>{corners[i][1]}</T></g>)}
    <Arrow from={[132, 36]} to={[204, 36]} tone="orange" /><Arrow from={[66, 68]} to={[66, 144]} tone="ink" /><Arrow from={[132, 176]} to={[204, 176]} /><Arrow from={[270, 144]} to={[270, 68]} tone="ink" />
    <T at={[168, 26]} i>{direct}</T><T at={[80, 111]} to="start" i>{down}</T><T at={[168, 166]} i>{over}</T><T at={[256, 111]} to="end" i>{up}</T><T at={[168, 60]} soft>{from}</T><T at={[168, 200]} soft>{to}</T></Pane>;
}
export const OtherWay = () => (
  <Fig label="A square of four boxes. At the top, the matrix B leads from the old address 3, 2 to the old address 3, minus 2. Below, P leads down to the usual coordinates 4, 7, then A leads to 8, minus 1, and P inverse leads up again."
    note="The fountain at $(3, 2)$ is mirrored. You can take the direct way, $B$. Or you go down with $P$, across with $A$ and up with $P^{-1}$. Both ways end in the same box, so $B = P^{-1} A P$. The matrix that you use first stands on the right.">
    <Around from="old map" to="new map" down="P" over="A" up="P⁻¹" direct="B" corners={[["fountain", "(3, 2)"], ["mirror image", "(3, −2)"], ["fountain", "(4, 7)"], ["mirror image", "(8, −1)"]]} />
  </Fig>
);
export const TwoMaps = () => (
  <Fig label="A square of four boxes. At the top, B leads from the inputs to the outputs on the new maps. Below, S leads down to the old inputs, A leads to the old outputs, and T inverse leads up."
    note="The same square as for similar matrices, but the left and the right side are now two different worlds. So each side has its own change of basis: $S$ for the inputs and $T$ for the outputs. For similar matrices, both are $P$.">
    <Around from="new maps" to="old maps" down="S" over="A" up="T⁻¹" direct="B" corners={[["inputs", "3 spices"], ["outputs", "2 tastes"], ["inputs", "3 spices"], ["outputs", "2 tastes"]]} />
  </Fig>
);
