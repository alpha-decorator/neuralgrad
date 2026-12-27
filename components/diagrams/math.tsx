import { Arrow } from "./marks";
import { Dash, Dot, Fig, graph, Pane, path, plane, range, Right, Ruled, T, Vec, type V } from "./draw";

/* The diagrams of Basic math. */

const Oval = ({ x, h }: { x: number; h: number }) => <rect className="fig-box" x={x - 48} y={8} width={96} height={h - 16} rx={48} />;
/** A mapping diagram: one arrow from each input, or two from the same one. */
export function OneOutput() {
  const drinks: [string, number][] = [["tea", 45], ["lemonade", 85], ["coffee", 125]], prices: [string, number][] = [["15", 65], ["25", 125]], h = 170;
  return (
    <Fig label="Two mapping diagrams. On the left, each drink has one arrow to its price, and tea and lemonade share the price 15. On the right, the price 15 has two arrows, one to tea and one to lemonade."
      note="Suppose that lemonade costs 15 rupees, like tea. Count the arrows that **leave** each input. From a drink, there is always exactly one. That two of them arrive at 15 is allowed. In the second picture, two arrows leave 15, so it isn’t a function.">
      <Pane w={300} h={h} name="Drink → price: a function"><Oval x={54} h={h} /><Oval x={246} h={h} />
        {[0, 0, 1].map((to, i) => <Arrow key={i} from={[106, drinks[i][1]]} to={[212, prices[to][1] + (i === 0 ? -4 : i === 1 ? 4 : 0)]} />)}
        {drinks.map(([n, y]) => <T key={n} at={[54, y + 5]}>{n}</T>)}{prices.map(([n, y]) => <T key={n} at={[246, y + 5]}>{n}</T>)}</Pane>
      <Pane w={300} h={h} name="Price → drink: not a function"><Oval x={54} h={h} /><Oval x={246} h={h} />
        <Arrow from={[84, 62]} to={[194, 45]} tone="orange" /><Arrow from={[84, 66]} to={[194, 85]} tone="orange" /><Arrow from={[84, 125]} to={[194, 125]} />
        {prices.map(([n, y]) => <T key={n} at={[54, y + 5]}>{n}</T>)}{drinks.map(([n, y]) => <T key={n} at={[246, y + 5]}>{n}</T>)}</Pane>
    </Fig>
  );
}

/** Six kinds of functions, by the shape of their graphs. */
export function Shapes() {
  const all: [name: string, f: ((x: number) => number) | null, x: V, y: V][] = [
    ["Constant", () => 300, [0, 100], [0, 600]], ["Linear", (x) => 6 * x + 180, [0, 100], [0, 900]], ["Quadratic", (x) => x * x, [-3, 3], [-0.8, 9]],
    ["Polynomial", (x) => 2 * x ** 3 - x + 4, [-1.05, 1.05], [2.4, 5.6]], ["Step", null, [0, 160], [0, 4.4]], ["Exponential", (x) => 2 ** x, [-2, 4], [-1.2, 16]]];
  return (
    <Fig small label="Six small graphs: a flat line, a rising straight line, a parabola, a curve that turns twice, a staircase, and a curve that rises faster and faster."
      note="Look at how each one climbs. The line climbs evenly. The exponential function begins almost flat, and then it runs away.">
      {all.map(([name, f, x, y]) => { const s = plane(x, y, 180 / (x[1] - x[0]), 116 / (y[1] - y[0])); return (
        <Pane key={name} w={s.w} h={s.h} name={name}><Ruled s={s} bare />
          {f ? <path className="line" d={graph(s, f)} /> : [1, 2, 3].map((k) => { const a = s.p([(k - 1) * 50, k]), b = s.p([k * 50, k]), c = s.p([k * 50, k + 1]); return <g key={k}><path className="line" d={path([a, b])} />{k < 3 && <Dash from={b} to={c} />}</g>; })}</Pane>); })}
    </Fig>
  );
}

/** Difference and complement, with the cards from the text. */
export function LeftOver() {
  const S: V = [112, 88], Tc: V = [196, 88], put = (list: [number, number, number][], on: number[]) => list.map(([n, x, y]) => <T key={n} at={[x, y]} soft={!on.includes(n)}>{n}</T>);
  return (
    <Fig label="Two Venn diagrams. In the first, the part of circle S outside circle T is shaded and holds 1, 2 and 5. In the second, everything outside of circle S is shaded and holds 4, 6, 7, 8, 9 and 10."
      note="The colored part is the result. For the difference, 3 falls out, because it is in $T$ as well. The complement needs the frame: it only makes sense if you know which cards exist at all.">
      <Pane w={290} h={176} name="Difference, $S \setminus T$">
        <mask id="fig-not-t"><rect width={290} height={176} fill="#fff" /><circle cx={Tc[0]} cy={Tc[1]} r={64} fill="#000" /></mask>
        <circle className="fig-fill" mask="url(#fig-not-t)" cx={S[0]} cy={S[1]} r={72} /><circle className="fig-ring" cx={S[0]} cy={S[1]} r={72} /><circle className="fig-ring" cx={Tc[0]} cy={Tc[1]} r={64} />
        <T at={[50, 24]} i>S</T><T at={[262, 34]} i>T</T>{put([[1, 72, 72], [2, 104, 58], [5, 90, 122], [3, 158, 93], [9, 222, 93]], [1, 2, 5])}</Pane>
      <Pane w={290} h={176} name="Complement of $S$">
        <mask id="fig-not-s"><rect width={290} height={176} fill="#fff" /><circle cx={118} cy={90} r={60} fill="#000" /></mask>
        <rect className="fig-fill" mask="url(#fig-not-s)" x={4} y={4} width={282} height={168} rx={14} /><rect className="fig-ring" x={4} y={4} width={282} height={168} rx={14} /><circle className="fig-ring" cx={118} cy={90} r={60} />
        <T at={[118, 52]} i>S</T>{put([[1, 88, 88], [2, 120, 82], [3, 148, 100], [5, 108, 122], [4, 32, 40], [6, 34, 148], [7, 204, 38], [8, 246, 76], [9, 208, 112], [10, 250, 148]], [4, 6, 7, 8, 9, 10])}</Pane>
    </Fig>
  );
}

/** The three stands on the plane with its quadrants. */
export function TownMap() {
  const s = plane([-4, 9.4], [-3.4, 6], 23.5), at = s.p, name = (v: V, n: string, c: string, dx = 0) => <><Dot at={at(v)} /><T at={[at(v)[0] + dx, at(v)[1] - 25]}>{n}</T><T at={[at(v)[0] + dx, at(v)[1] - 10]} soft>{c}</T></>;
  return (
    <Fig label="A coordinate plane with the Station at 0, 0, the Market at 8, 4 and the Park at minus 2, 4. The way to the Market goes 8 to the right and then 4 up. The four quadrants are named."
      note="Follow the orange way to the Market: first **across**, then **up**. The Park is as high, but on the other side, so its first number has a minus.">
      <Pane w={s.w} h={s.h}><Ruled s={s} marks={2} />
        <T at={at([4.6, 5.3])} soft>First</T><T at={at([-2.9, 1.2])} soft>Second</T><T at={at([-2.4, -2.4])} soft>Third</T><T at={at([5, -2.4])} soft>Fourth</T>
        <path className="lab-step" d={path([at([0, 0]), at([8, 0]), at([8, 4])])} /><T at={at([3.9, 0.35])}>8</T><T at={[at([8, 2])[0] + 8, at([8, 2])[1] + 5]} to="start">4</T>
        {name([8, 4], "Market", "(8, 4)", -4)}{name([-2, 4], "Park", "(−2, 4)")}<Dot at={at([0, 0])} /><T at={[at([0, 0])[0] - 8, at([0, 0])[1] + 18]} to="end">Station</T></Pane>
    </Fig>
  );
}

/** The names of the sides depend on the angle. */
export function Sides() {
  const tri = (turned: boolean) => { const A: V = [30, 150], C: V = [240, 150], B: V = [240, 30], on = turned ? B : A, a = Math.atan2(120, 210), r = 40;
    const arc = turned ? `M${B[0]} ${B[1] + r}A${r} ${r} 0 0 1 ${B[0] - r * Math.cos(a)} ${B[1] + r * Math.sin(a)}` : `M${A[0] + r} ${A[1]}A${r} ${r} 0 0 0 ${A[0] + r * Math.cos(a)} ${A[1] - r * Math.sin(a)}`;
    return <><line className="lab-len blue" x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} style={{ stroke: turned ? "var(--orange)" : undefined }} /><line className="lab-len orange" x1={C[0]} y1={C[1]} x2={B[0]} y2={B[1]} style={{ stroke: turned ? "var(--blue)" : undefined }} />
      <line className="lab-ink" x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} /><Right p={C} a={A} b={B} size={14} /><path className="lab-angle" d={arc} /><T at={turned ? [B[0] - 17, B[1] + 34] : [A[0] + 54, A[1] - 8]} i>θ</T><Dot at={on} />
      <T at={[122, 74]} to="end">hypotenuse</T><T at={[135, 175]}>{turned ? "opposite" : "adjacent"}</T><T at={[252, 95]} to="start">{turned ? "adjacent" : "opposite"}</T></>; };
  return (
    <Fig label="The same right triangle twice. With the angle at the lower left, the lower side is adjacent and the upright side is opposite. With the angle at the top, these two names change places."
      note="Both pictures show the same triangle. Only the angle that you look from has changed, and with it **opposite** and **adjacent** have changed places. The hypotenuse always lies across from the right angle.">
      <Pane w={326} h={186} name="Seen from the lower angle">{tri(false)}</Pane><Pane w={326} h={186} name="Seen from the upper angle">{tri(true)}</Pane>
    </Fig>
  );
}

/** 23:00 and 1:00 on a line and on a circle. */
export function DayCircle() {
  const o: V = [150, 128], r = 88, on = (h: number, k = r): V => { const a = (h * 15 * Math.PI) / 180; return [o[0] + k * Math.cos(a), o[1] - k * Math.sin(a)]; }, x = (h: number) => 24 + (h / 24) * 262;
  return (
    <Fig label="On a line from 0 to 24, the hours 1 and 23 lie at opposite ends. On a circle of 24 hours, they are neighbors on both sides of 0."
      note="The same two moments, 23:00 and 1:00. On the line they are 22 hours apart, and on the circle only 2. As in the lesson, 0 lies on the right, and the hours run against the clock, so $(\cos, \sin)$ gives the place.">
      <Pane w={310} h={170} name="As a number"><line className="lab-way" x1={x(0)} x2={x(24)} y1={128} y2={128} />{range(0, 24, 4).map((h) => <g key={h}><line className="lab-way" x1={x(h)} x2={x(h)} y1={123} y2={133} /><T at={[x(h), 154]} soft>{h}</T></g>)}
        <path className="lab-step" d={`M${x(1)} 112C${x(5)} 62 ${x(19)} 62 ${x(23)} 112`} /><T at={[x(12), 62]}>22 apart</T><Dot at={[x(1), 128]} tone="blue" r={7} /><Dot at={[x(23), 128]} tone="blue" r={7} /></Pane>
      <Pane w={310} h={256} name="On a circle"><circle className="lab-circle strong" cx={o[0]} cy={o[1]} r={r} />{range(0, 23, 23).map((h) => <Dot key={h} at={on(h)} r={2} />)}
        {[6, 12, 18].map((h) => <T key={h} at={[on(h, r + 18)[0], on(h, r + 18)[1] + 5]} soft>{h}</T>)}<T at={[on(0, r - 14)[0], on(0)[1] + 5]} soft>0</T>
        <path className="lab-step" d={`M${on(-1, r + 13).join(" ")}A${r + 13} ${r + 13} 0 0 0 ${on(1, r + 13).join(" ")}`} /><T at={[on(0, r + 20)[0], on(0)[1] + 5]} to="start">2</T>
        <Dot at={on(1)} tone="blue" r={7} /><Dot at={on(23)} tone="blue" r={7} /><T at={[on(1, r - 16)[0], on(1)[1] + 1]} to="end">1:00</T><T at={[on(23, r - 16)[0], on(23)[1] + 9]} to="end">23:00</T></Pane>
    </Fig>
  );
}

/** A product as an area: two strips are added when both sides grow. */
export function ProductArea() {
  const x = 44, y = 74, w = 176, h = 112, a = 42, b = 32;
  return (
    <Fig label="A rectangle with the sides u and v. Its width grows by a small du and its height by a small dv. This adds an upright strip v times du, a flat strip u times dv, and a tiny corner."
      note="The product $u \cdot v$ is the area of the large rectangle. If both sides grow a little, two strips are added: $v \, du$ on the right and $u \, dv$ at the top. The strips are the two parts of the rule. The corner, $du \cdot dv$, is small times small. If the steps shrink, it disappears much faster than the strips.">
      <Pane w={330} h={222}><rect className="fig-box" x={x} y={y} width={w} height={h} /><rect className="lab-area" x={x + w} y={y} width={a} height={h} /><rect className="lab-area minus" x={x} y={y - b} width={w} height={b} /><rect className="fig-ring" x={x + w} y={y - b} width={a} height={b} />
        <rect className="fig-ring" x={x} y={y} width={w} height={h} /><rect className="fig-ring" x={x} y={y - b} width={w + a} height={h + b} />
        <T at={[x + w / 2, y + h / 2 + 5]} i>u · v</T><T at={[x + w / 2, y - b / 2 + 5]} i>u · dv</T><T at={[x + w + a / 2, y + h / 2 + 5]} i>v·du</T>
        <T at={[x + w / 2, y + h + 21]} i>u</T><T at={[x + w + a / 2, y + h + 21]} i>du</T><T at={[x - 16, y + h / 2 + 5]} i>v</T><T at={[x - 18, y - b / 2 + 5]} i>dv</T>
        <path className="lab-way" d={`M${x + w + a / 2} ${y - b / 2}L${x + w + a + 14} ${y - b - 12}`} /><T at={[x + w + a + 6, y - b - 18]}>tiny corner</T></Pane>
    </Fig>
  );
}

/** The sign of the slope on both sides of a flat place. */
export function FlatThree() {
  const all: [name: string, f: (x: number) => number, left: string, right: string][] = [["Maximum", (x) => 1 - x * x, "+", "−"], ["Minimum", (x) => x * x - 1, "−", "+"], ["Neither", (x) => x ** 3, "+", "+"]];
  return (
    <Fig small label="Three curves that are flat in the middle: a hill with the slopes plus and minus, a valley with minus and plus, and a curve that climbs, is flat for a moment, and climbs again."
      note="The orange line has the slope 0 in all three. Only the signs on the left and on the right tell you what kind of place it is.">
      {all.map(([name, f, a, b]) => { const s = plane([-1.35, 1.35], [-1.25, 1.25], 66, 48), o = s.p([0, f(0)]); return (
        <Pane key={name} w={s.w} h={s.h + 22} name={name}><path className="line" d={graph(s, f)} /><line className="lab-tangent" x1={o[0] - 38} x2={o[0] + 38} y1={o[1]} y2={o[1]} /><Dot at={o} />
          <T at={[s.p([-0.85, 0])[0], s.h + 14]}>{a}</T><T at={[o[0], s.h + 14]}>0</T><T at={[s.p([0.85, 0])[0], s.h + 14]}>{b}</T></Pane>); })}
    </Fig>
  );
}

/** One piece under a curve, with a straight top. */
export function Slanted() {
  const s = plane([0, 9.6], [0, 8.4], 30, 21, 16), pts: V[] = [[0.4, 1.6], [3, 4], [6, 6], [9, 6.6]], at = s.p, f = (x: number) => 1.6 + 0.93 * (x - 0.4) - 0.0425 * (x - 0.4) ** 2;
  return (
    <Fig label="Four known points, joined by straight lines. The piece in the middle has the heights 4 and 6 and the width 3. A dashed line at the height 5 cuts off as much at the top right as is missing at the top left."
      note="The colored piece has the heights 4 and 6. Cut it off at the mean, 5: the corner that is left over on the right fills the gap on the left. So its area is that of a rectangle, $5 \cdot 3 = 15$.">
      <Pane w={s.w} h={s.h + 24}><path className="lab-area" d={path([at([3, 0]), at([3, 4]), at([6, 6]), at([6, 0])], true)} /><line className="lab-way" x1={at([0, 0])[0]} x2={at([9.6, 0])[0]} y1={at([0, 0])[1]} y2={at([0, 0])[1]} />
        {pts.map((p) => <Dash key={p[0]} from={at(p)} to={at([p[0], 0])} />)}<path className="line" d={path(pts.map(at))} /><line className="lab-tangent" x1={at([3, 5])[0]} x2={at([6, 5])[0]} y1={at([3, 5])[1]} y2={at([6, 5])[1]} strokeDasharray="6 5" />
        {pts.map((p) => <Dot key={p[0]} at={at(p)} />)}<T at={[at([3, 2])[0] - 9, at([3, 2])[1] + 5]} to="end">4</T><T at={[at([6, 3])[0] + 9, at([6, 3])[1] + 5]} to="start">6</T><T at={[at([4.5, 5])[0] + 14, at([4.5, 5])[1] + 18]}>mean 5</T><T at={[at([4.5, 0])[0], at([4.5, 0])[1] + 20]}>width 3</T></Pane>
    </Fig>
  );
}

/** The bus: all of the area is 1, and a part of it is a probability. */
export function BusArea() {
  const s = plane([-0.06, 0.62], [0, 2.4], 440, 72, 16), at = s.p, a = at([0, 2]), b = at([0.1, 0]), c = at([0.5, 0]);
  return (
    <Fig label="A rectangle from 0 to 0.5 hours with the height 2. The part from 0 to 0.1 hours is colored, and its area is 0.2."
      note="The whole rectangle has the area $0.5 \cdot 2 = 1$: the bus surely comes. The colored part, $0.1 \cdot 2 = 0.2$, is the chance for the first 0.1 hours.">
      <Pane w={s.w} h={s.h + 26}><rect className="fig-box" x={a[0]} y={a[1]} width={c[0] - a[0]} height={c[1] - a[1]} /><rect className="lab-area" x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} style={{ fill: "var(--blue)", fillOpacity: 0.45 }} />
        <line className="lab-way" x1={at([-0.06, 0])[0]} x2={at([0.62, 0])[0]} y1={c[1]} y2={c[1]} /><line className="line" x1={a[0]} x2={c[0]} y1={a[1]} y2={a[1]} />
        <T at={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 5]}>0.2</T><T at={[(b[0] + c[0]) / 2, (a[1] + b[1]) / 2 + 5]}>0.8</T><T at={[a[0] - 10, a[1] + 5]} to="end">2</T>{[0, 0.1, 0.5].map((v) => <T key={v} at={[at([v, 0])[0], c[1] + 20]} soft>{v}</T>)}<T at={[at([0.6, 0])[0], c[1] - 8]} soft>hours</T></Pane>
    </Fig>
  );
}

/** From 1 to 4 is what is left if you take 0 to 1 away from 0 to 4. */
export function AreaMinus() {
  const all: [name: string, a: number, b: number, n: string][] = [["$F(4) = 16$", 0, 4, "16"], ["$F(1) = 1$", 0, 1, "1"], ["$16 - 1 = 15$", 1, 4, "15"]];
  return (
    <Fig small label="The line v equals 2t, three times. First the area from 0 to 4 is colored, 16. Then the area from 0 to 1, which is 1. Then the area from 1 to 4, which is 15."
      note="$F(b)$, here $F(4)$, counts the whole area from 0 up to the end. $F(a)$, here $F(1)$, is the part before your start. Take it away, and only the area that you want is left.">
      {all.map(([name, a, b, n], i) => { const s = plane([-0.3, 4.5], [-0.4, 8.8], 38, 13.5), at = s.p; return (
        <Pane key={name} w={s.w} h={s.h + 18} name={name}><path className={i === 1 ? "lab-area minus" : "lab-area"} d={path([at([a, 0]), at([a, 2 * a]), at([b, 2 * b]), at([b, 0])], true)} /><Ruled s={s} bare /><path className="line" d={path([at([0, 0]), at([4.35, 8.7])])} />
          <T at={i === 1 ? [at([1, 0])[0] + 14, at([0, 1])[1] + 5] : [at([2.9, 0])[0], at([0, 2.2])[1]]}>{n}</T>{[1, 4].map((v) => <T key={v} at={[at([v, 0])[0], at([0, 0])[1] + 18]} soft>{v}</T>)}</Pane>); })}
    </Fig>
  );
}

/** The same instruction from two places. */
export function SameArrow() {
  const s = plane([-3, 11.6], [-1, 9], 21.5), at = s.p, trip = (a: V) => { const e: V = [a[0] + 3, a[1] + 4]; return <><Dash from={at(a)} to={at([e[0], a[1]])} /><Dash from={at([e[0], a[1]])} to={at(e)} /><Vec s={s} from={a} to={e} /><Dot at={at(a)} /><T at={[at([a[0] + 1.5, 0])[0], at(a)[1] + 17]}>3</T><T at={[at(e)[0] + 8, at([0, a[1] + 2])[1] + 5]} to="start">4</T></>; };
  return (
    <Fig label="The arrow 3 to the right and 4 up, drawn twice: from the Station at 0, 0 to the new stand at 3, 4, and from the Market at 8, 4 to the point 11, 8."
      note="Both arrows are the vector $(3, 4)$: 3 to the right, 4 up. They start in different places, and still they are the same vector.">
      <Pane w={s.w} h={s.h + 6}><Ruled s={s} />{trip([0, 0])}{trip([8, 4])}
        <T at={[at([0, 0])[0] - 8, at([0, 0])[1] + 18]} to="end">Station</T><T at={[at([8, 4])[0] - 10, at([8, 4])[1] + 5]} to="end">Market</T><T at={[at([3, 4])[0], at([3, 4])[1] - 9]}>new stand</T><T at={[at([11, 8])[0] - 8, at([11, 8])[1] - 9]}>(11, 8)</T></Pane>
    </Fig>
  );
}

/** Two arrows from one start, and the way from one tip to the other. */
export function TipToTip() {
  const s = plane([-0.8, 5.4], [-0.8, 4.2], 44), u: V = [4, 1], v: V = [1, 3], at = s.p;
  return (
    <Fig label="The arrows u, 4 and 1, and v, 1 and 3, start at the origin. The arrow u minus v goes from the tip of v to the tip of u: 3 to the right and 2 down."
      note="Here $u = (4, 1)$ and $v = (1, 3)$. The orange arrow begins at the tip of $v$ and ends at the tip of $u$: $u - v = (3, -2)$. Check it with the sum: first $v$, then the orange arrow, and you arrive at $u$.">
      <Pane w={s.w} h={s.h}><Ruled s={s} /><Vec s={s} to={u} /><Vec s={s} to={v} tone="ink" /><Vec s={s} from={v} to={u} tone="orange" />
        <T at={[at([2.4, 0.6])[0], at([2.4, 0.6])[1] + 20]} i>u</T><T at={[at([0.5, 1.5])[0] - 14, at([0.5, 1.5])[1]]} i>v</T><T at={[at([2.5, 2])[0] + 12, at([2.5, 2])[1] - 6]} to="start" i>u − v</T></Pane>
    </Fig>
  );
}

/** The shapes of a matrix product as blocks. */
export function ShapeRule() {
  const c = 21, block = (x: number, rows: number, cols: number, tone: string) => { const y = 92 - (rows * c) / 2; return <g>{range(0, rows - 1, rows - 1).flatMap((i) => range(0, cols - 1, cols - 1).map((j) => <rect key={`${i}${j}`} className={`fig-cell ${tone}`} x={x + j * c} y={y + i * c} width={c - 2} height={c - 2} rx={3} />))}</g>; };
  const y = 176, n = (x: number, t: string, soft?: boolean) => <T at={[x, y]} soft={soft}>{t}</T>;
  return (
    <Fig label="Three blocks of cells: 4 rows and 3 columns, times 3 rows and 2 columns, gives 4 rows and 2 columns. The two inner numbers, 3 and 3, are joined by a line, and the outer ones, 4 and 2, lead to the result."
      note="The row of the left block runs along the 3 drinks, and the column of the right block runs down the same 3 drinks. That is why the inner numbers must agree. They disappear, and the outer ones, 4 and 2, stay.">
      <Pane w={330} h={226}>{block(14, 4, 3, "blue")}<T at={[96, 97]}>·</T>{block(120, 3, 2, "ink")}<T at={[196, 97]}>=</T>{block(236, 4, 2, "green")}
        {[14, 14 + c, 14 + 2 * c].map((x) => <rect key={x} className="fig-ring on" x={x} y={50} width={c - 2} height={c - 2} rx={3} />)}{[0, 1, 2].map((i) => <rect key={i} className="fig-ring on" x={120} y={60.5 + i * c} width={c - 2} height={c - 2} rx={3} />)}<rect className="fig-ring on" x={236} y={50} width={c - 2} height={c - 2} rx={3} />
        {n(28, "4")}{n(45, "×", true)}{n(62, "3")}{n(124, "3")}{n(141, "×", true)}{n(158, "2")}{n(240, "4")}{n(257, "×", true)}{n(274, "2")}
        <path className="lab-step" d="M62 184v10H124v-10" /><T at={[93, 214]}>must be equal</T><T at={[45, 22]} soft>stands · drinks</T><T at={[141, 36]} soft>drinks · money</T><T at={[257, 22]} soft>stands · money</T></Pane>
    </Fig>
  );
}
