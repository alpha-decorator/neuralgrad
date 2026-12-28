import type { ReactNode } from "react";
import { bell, bottles, means, student } from "@/lib/sample";
import { binomial } from "@/lib/chance";
import { random } from "@/lib/stats";
import { Arrow } from "./marks";
import { Dash, Dot, Fig, graph, Pane, path, plane, range, T, type Area, type V } from "./draw";

/* The diagrams of Inferential statistics, and at the end those that belong to a question. A question shows what is given, and never the answer. */

const Floor = ({ s }: { s: Area }) => <line className="lab-way" x1={s.p([s.x[0], 0])[0]} x2={s.p([s.x[1], 0])[0]} y1={s.p([0, 0])[1]} y2={s.p([0, 0])[1]} />;
const Ticks = ({ s, at, f = String }: { s: Area; at: number[]; f?: (v: number) => string }) => <>{at.map((v) => <T key={v} at={[s.p([v, 0])[0], s.p([0, 0])[1] + 18]} soft>{f(v)}</T>)}</>;
const Bar = ({ s, x, w = 0.76, h, css = "" }: { s: Area; x: number; w?: number; h: number; css?: string }) => { const p = s.p([x - w / 2, h]), q = s.p([x + w / 2, 0]); return h > 0 ? <rect className={`fig-bar ${css}`} x={p[0]} y={p[1]} width={Math.max(0.6, q[0] - p[0])} height={q[1] - p[1]} /> : null; };
const under = (s: Area, f: (x: number) => number, a: number, b: number) => path([s.p([a, 0]), ...range(a, b, 60).map((x): V => s.p([x, f(x)])), s.p([b, 0])], true);
const minus = (v: number) => (v < 0 ? `−${-v}` : `${v}`);

/** The town, and the circle that Esha can see from the stand. */
export function Town() {
  const { u } = random(50), at: V = [92, 104], dots = Array.from({ length: 128 }, (_, i) => { const x = 14 + (i % 16) * 20.8 + (u() - 0.5) * 9, y = 14 + Math.floor(i / 16) * 26 + (u() - 0.5) * 11, near = Math.hypot(x - at[0], y - at[1]) < 62; return { x, y, near, buys: u() < (near ? 0.62 : 0.2) }; })
    .filter((d) => !(d.x > 58 && d.x < 126 && d.y > 172 && d.y < 202) && Math.abs(Math.hypot(d.x - at[0], d.y - at[1]) - 62) > 6); // room for the name and the circle
  const inside = dots.filter((d) => d.near), all = dots.filter((d) => d.buys).length;
  return (
    <Fig label={`A map of ${dots.length} people. ${all} of them would buy, shown as filled dots. A circle around the tea stand holds ${inside.length} people, and ${inside.filter((d) => d.buys).length} of them would buy. Far from the stand, buyers are rare.`}
      note={`Filled dots would buy, hollow ones wouldn’t. Inside the circle, it is ${inside.filter((d) => d.buys).length} of ${inside.length}. On the whole map, it is ${all} of ${dots.length}. Whoever asks only inside the circle finds too many buyers.`}>
      <Pane w={340} h={216}><circle className="fig-ring on" cx={at[0]} cy={at[1]} r={62} />{dots.map((d, i) => d.buys ? <circle key={i} className="fig-dot blue" cx={d.x} cy={d.y} r={5} /> : <circle key={i} className="fig-ring" cx={d.x} cy={d.y} r={4} />)}<T at={[92, 192]}>the stand</T></Pane>
    </Fig>
  );
}

/** Three ways to let chance choose. */
export function ThreeWays() {
  const cell = (i: number): V => [16 + (i % 8) * 18, 16 + Math.floor(i / 8) * 18 + (i >= 16 ? 8 : 0) + (i >= 32 ? 8 : 0)];
  const pane = (name: string, on: number[], extra?: ReactNode) => <Pane w={160} h={142} name={name}>{extra}{Array.from({ length: 48 }, (_, i) => { const [x, y] = cell(i); return on.includes(i) ? <circle key={i} className="fig-dot blue" cx={x} cy={y} r={6} /> : <circle key={i} className="fig-ring" cx={x} cy={y} r={4} />; })}</Pane>;
  const box = (y: number) => <rect key={y} className="fig-thin" x={3} y={y} width={152} height={42} rx={8} />, boxes = [4, 48, 92].map(box);
  return (
    <Fig small label="Three pictures of the same 48 people, of whom 12 are drawn. Simple random: 12 people anywhere. Stratified: three groups, and four people drawn from each. Cluster: eight blocks of six people, and two whole blocks are drawn."
      note="The same 48 people, and 12 of them are drawn each time. In the first picture, chance alone decides. In the second, every group must give 4 people. In the third, chance picks 2 whole blocks.">
      {pane("Simple random", [1, 6, 10, 15, 17, 19, 21, 28, 34, 39, 43, 45])}
      {pane("Stratified", [2, 5, 11, 14, 16, 22, 25, 31, 33, 36, 42, 47], boxes)}
      {pane("Cluster", [2, 10, 18, 26, 34, 42, 5, 13, 21, 29, 37, 45], range(0, 7, 7).map((c) => <rect key={c} className="fig-thin" x={7.5 + c * 18} y={4} width={17} height={130} rx={6} />))}
    </Fig>
  );
}

/** The population, one sample and all means: three different things with three different spreads. */
export function ThreeLevels() {
  const one = [4, 9, 5, 2, 2, 1, 1, 0, 1], m = means(25), s1 = plane([-0.6, 8.6], [0, 0.4], 33, 220, 10), s2 = plane([-0.6, 8.6], [0, 11], 33, 8, 10), s3 = plane([-0.6, 8.6], [0, 1.06], 33, 84, 10), at = range(0, 8, 8);
  return (
    <Fig label="Three pictures on the same scale from 0 to 8 bottles. The population: tall bars at 0 and 1, falling to the right. One sample of 25: a rough copy of it. The means of all samples of 25: a narrow bell around 2."
      note="All three have the same scale. The first two show **households**, and look alike. The third one shows **means**: each of its bars stands for whole samples. Its spread is the standard error, five times smaller than σ.">
      <Pane w={326} h={126} name="All households, $\sigma = 2$">{bottles.map((p, i) => <Bar key={i} s={s1} x={i} h={p} css="soft" />)}<Floor s={s1} /><Ticks s={s1} at={at} /></Pane>
      <Pane w={326} h={126} name="One sample of 25, $s \approx 2.0$">{one.map((c, i) => <Bar key={i} s={s2} x={i} h={c} css="soft" />)}<Floor s={s2} /><Ticks s={s2} at={at} /></Pane>
      <Pane w={326} h={126} name="Means of all samples, $\text{SE} = 0.4$">{m.map((v) => v.p > 1e-5 && <Bar key={v.mean} s={s3} x={v.mean} w={0.034} h={v.p * 25} />)}<Floor s={s3} /><Ticks s={s3} at={at} /></Pane>
    </Fig>
  );
}

/** Why the interval works in both directions: near is near. */
export function BothWays() {
  const s = plane([-4, 4], [0, 0.44], 39, 250, 14), y0 = s.p([0, 0])[1], net = (c: number, y: number, css: string, name: string) => { const a = s.p([c - 1.96, 0])[0], b = s.p([c + 1.96, 0])[0], m = s.p([c, 0])[0]; return <g><line className={css} x1={a} x2={b} y1={y} y2={y} /><line className={css} x1={a} x2={a} y1={y - 6} y2={y + 6} /><line className={css} x1={b} x2={b} y1={y - 6} y2={y + 6} /><Dot at={[m, y]} tone={css === "line" ? "blue" : "orange"} /><T at={[m, y + 22]} soft>{name}</T></g>; };
  return (
    <Fig label="A bell curve around the true share p, with its middle 95% filled. Below, two estimates with intervals of the same width. The first estimate lies in the filled part, and its interval contains p. The second one lies outside, and its interval misses p."
      note="95% of all estimates fall into the filled part. Each of them is at most 1.96 SE away from p. So p is at most 1.96 SE away from them, and their interval contains it.">
      <Pane w={340} h={272}><path className="lab-area" d={under(s, (x) => bell(x), -1.96, 1.96)} /><path className="line" d={graph(s, (x) => bell(x), -4, 4, 90)} /><Floor s={s} /><Dash from={s.p([0, 0.4])} to={[s.p([0, 0])[0], 262]} /><T at={[s.p([0, 0])[0], y0 + 20]}>p</T>{net(1.1, 168, "line", "a hit")}{net(-2.3, 222, "lab-tangent", "a miss")}</Pane>
    </Fig>
  );
}

/** t with 4 degrees of freedom beside the normal curve. */
export function Tails() {
  const s = plane([-5, 5], [0, 0.42], 31, 380, 14);
  return (
    <Fig label="Two bells around 0. The normal curve is higher in the middle and close to 0 beyond 3. The t-curve with 4 degrees of freedom is lower in the middle and higher in the tails. The outer 5% begin at 1.96 for the normal curve and at 2.78 for the t-curve."
      note="The line is the normal curve, and the dashed one is t with 4 degrees of freedom. Its tails are fatter. So you have to go farther out until only 5% are left: to 2.78 instead of 1.96.">
      <Pane w={338} h={214}><path className="line" d={graph(s, (x) => bell(x), -5, 5, 90)} /><path className="lab-tangent" strokeDasharray="6 5" d={graph(s, (x) => student(x, 4), -5, 5, 90)} /><path className="lab-area minus" d={under(s, (x) => student(x, 4), 2.776, 5)} /><path className="lab-area minus" d={under(s, (x) => student(x, 4), -5, -2.776)} /><Floor s={s} /><Ticks s={s} at={[-4, -2, 0, 2, 4]} f={minus} /><T at={[s.p([1.25, 0])[0], 40]} to="start">normal</T><T at={[s.p([2.5, 0])[0], 132]} to="start">t, df = 4</T></Pane>
    </Fig>
  );
}

/** What a guesser would do with ten cups. */
export function Guesser() {
  const s = plane([-0.6, 10.6], [0, 0.27], 28, 620, 12);
  return (
    <Fig label="Bars for 0 to 10 right cups, if somebody only guesses. The highest bar is at 5 with 24.6%. The bars at 9 and 10 are marked. Together they are 1.1%."
      note="This is the world of the null hypothesis: nobody tastes anything. Gita’s 9 lies far to the right. The marked bars at 9 and 10 are the p-value. The one at 10 is so small that you hardly see it.">
      <Pane w={338} h={220}>{range(0, 10, 10).map((k) => <Bar key={k} s={s} x={k} h={binomial(10, 0.5, k)} css={k > 8 ? "over" : ""} />)}<Floor s={s} /><Ticks s={s} at={range(0, 10, 10)} /><Arrow from={[284, 104]} to={[284, 164]} tone="ink" /><T at={[276, 94]}>Gita: 9</T></Pane>
    </Fig>
  );
}

/** Of 1,000 ideas, 100 work. What does "significant" tell you? */
export function Ideas() {
  const u = 8.2, cells = Array.from({ length: 1000 }, (_, i) => { const c = Math.floor(i / 25), r = i % 25, works = i < 100, on = works ? i < 80 : i >= 100 && i < 145; return on ? <rect key={i} className={`fig-cell ${works ? "blue" : "orange"}`} style={{ opacity: 1, fill: works ? "var(--blue)" : "var(--orange)" }} x={5 + c * u} y={6 + r * u} width={u - 1.6} height={u - 1.6} rx={1.5} /> : <rect key={i} className="fig-cell" style={{ opacity: works ? 1 : 0.6 }} x={5 + c * u} y={6 + r * u} width={u - 1.6} height={u - 1.6} rx={1.5} />; });
  return (
    <Fig label="1,000 small squares, one for each idea. The first 100 work. 80 of them are found and 20 are missed. Of the 900 that don’t work, 45 are significant all the same."
      note="Left of the line are the 100 ideas that work: 80 are found (blue), and 20 are missed. To the right are 900 useless ones, and 45 of them give a false alarm (orange). So 45 of the 125 significant results are wrong: 36%.">
      <Pane w={338} h={236}>{cells}<line className="lab-tangent ink" x1={5 + 4 * u - 0.8} x2={5 + 4 * u - 0.8} y1={0} y2={214} /><T at={[4, 230]} to="start">100 work</T><T at={[334, 230]} to="end">900 don’t</T></Pane>
    </Fig>
  );
}

/** The same difference of means, once with little spread and once with much. */
export function SameGap() {
  const s = plane([10, 40], [0, 2.6], 10.4, 40, 12), row = (v: number[], y: number, css: "blue" | "orange") => { const m = v.reduce((a, b) => a + b) / v.length; return <g>{v.map((x, i) => <Dot key={i} at={s.p([x, y])} tone={css} r={5} />)}<line className="lab-tangent ink" x1={s.p([m, 0])[0]} x2={s.p([m, 0])[0]} y1={s.p([0, y])[1] - 15} y2={s.p([0, y])[1] + 15} /></g>; };
  const pane = (name: string, a: number[], b: number[]) => <Pane w={336} h={156} name={name}>{row(a, 2, "orange")}{row(b, 1, "blue")}<Floor s={s} /><Ticks s={s} at={[10, 20, 30, 40]} /></Pane>;
  return (
    <Fig label="Two pictures with two rows of six dots each. In both, the mean of the first row is 22 and that of the second row is 27. In the first picture, the rows hardly overlap. In the second one, the dots are spread from 11 to 38, and the rows overlap almost completely."
      note="The short lines are the means: 22 and 27 in both pictures, so the gap is 5. In the first one, you see it at once. In the second one, it disappears among the ups and downs of the days.">
      {pane("Small spread, large $d$", [20, 21, 22, 22, 23, 24], [25, 26, 27, 27, 28, 29])}
      {pane("Large spread, small $d$", [11, 16, 20, 24, 28, 33], [16, 21, 25, 29, 33, 38])}
    </Fig>
  );
}

/** Five shops before and after: as two groups, and as pairs. */
export function Pairs() {
  const a = [20, 35, 28, 41, 26], b = [23, 37, 33, 43, 29], s = plane([0, 3], [16, 46], 88, 5, 14);
  const pane = (name: string, lines: boolean) => <Pane w={292} h={204} name={name}><g>{lines && a.map((v, i) => { const p = s.p([0.8, v]), q = s.p([2.2, b[i]]); return <line key={i} className="lab-way" x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />; })}{a.map((v, i) => <Dot key={i} at={s.p([0.8, v])} />)}{b.map((v, i) => <Dot key={i} at={s.p([2.2, v])} tone="blue" />)}<T at={[s.p([0.8, 0])[0], 194]} soft>before</T><T at={[s.p([2.2, 0])[0], 194]} soft>after</T></g></Pane>;
  return (
    <Fig label="The sales of five shops before and after. In the first picture, they are two clouds of dots that overlap. In the second picture, a line joins the two dots of each shop, and all five lines rise."
      note="The same ten numbers twice. As two clouds, before and after look much alike. With a line for each shop, you see that all five have risen.">
      {pane("Two groups", false)}{pane("Pairs", true)}
    </Fig>
  );
}

/** Chi-square curves for 1, 2 and 4 degrees of freedom. */
export function ChiCurve() {
  const s = plane([0, 13], [0, 0.52], 24, 330, 12), f = (x: number) => Math.exp(-x / 2) / 2;
  return (
    <Fig label="The chi-square curve for 2 degrees of freedom. It starts at 0.5 and falls. The area beyond 5.99 is 5% and marked. The value 8.59 lies in it."
      note="If the taste had nothing to do with the stand, χ² would follow this curve. Only 5% of its area lie beyond 5.99. Our 8.59 is out there.">
      <Pane w={338} h={222}><path className="lab-area minus" d={under(s, f, 5.99, 13)} /><path className="line" d={graph(s, f, 0, 13, 80)} /><Floor s={s} /><Ticks s={s} at={[0, 2, 4, 10, 12]} /><T at={[s.p([5.99, 0])[0], s.p([0, 0])[1] + 18]}>5.99</T><Arrow from={[s.p([8.59, 0])[0], 118]} to={[s.p([8.59, 0])[0], 176]} tone="ink" /><T at={[s.p([8.59, 0])[0], 108]}>8.59</T></Pane>
    </Fig>
  );
}

/* Pictures of questions. */
const Ask = ({ label, children }: { label: string; children: ReactNode }) => <div className="fig-ask" role="img" aria-label={label}>{children}</div>;
/** is-c2-which */
export function ThreeHills() {
  const s = (top: number) => plane([-0.6, 8.6], [0, top], 33, 84 / top, 10), at = range(0, 8, 8);
  return <Ask label="Three pictures from 0 to 8. A: a hill around 2 with a longer tail to the right, from about 0 to 5. B: tall bars at 0 and 1 that fall to the right until 8. C: a narrow bell around 2, from about 1 to 3.">{([["A", 4], ["B", 1], ["C", 25]] as const).map(([name, n]) => { const d = means(n), p = s(Math.max(...d.map((v) => v.p * n)) * 1.05); return <Pane key={name} w={326} h={126} name={name}>{d.map((v) => v.p > 1e-5 && <Bar key={v.mean} s={p} x={v.mean} w={0.84 / n} h={v.p * n} />)}<Floor s={p} /><Ticks s={p} at={at} /></Pane>; })}</Ask>;
}
/** is-c3-forest */
export function Forest() {
  const rows: [number, number][] = [[22, 34], [31, 41], [27, 33], [18, 32], [24, 38], [16, 28], [29, 43], [25, 31]], s = plane([12, 46], [0, 8], 9, 25, 14);
  return <Ask label={`Eight intervals, and a dashed line at 30. ${rows.map(([a, b], i) => `Survey ${i + 1}: from ${a} to ${b}`).join(". ")}.`}><Pane w={336} h={262}><Dash from={s.p([30, 8.2])} to={s.p([30, 0])} />{rows.map(([a, b], i) => { const p = s.p([a, 7.5 - i]), q = s.p([b, 7.5 - i]); return <g key={i}><line className="line" x1={p[0]} x2={q[0]} y1={p[1]} y2={p[1]} /><Dot at={[(p[0] + q[0]) / 2, p[1]]} tone="blue" r={4} /></g>; })}<Floor s={s} />{[20, 30, 40].map((v) => <T key={v} at={[s.p([v, 0])[0], s.p([0, 0])[1] + 20]} soft>{v}%</T>)}</Pane></Ask>;
}
/** is-c4-bars */
export function NullBars() {
  const p = [5, 20, 35, 25, 10, 4, 1], s = plane([-0.6, 6.6], [0, 38], 43, 4.4, 12);
  return <Ask label={`Bars for 0 to 6 broken bottles, if the machine works well: ${p.map((v, i) => `${i} with ${v}%`).join(", ")}.`}><Pane w={334} h={228}><g transform="translate(0 8)">{p.map((v, i) => <g key={i}><Bar s={s} x={i} h={v} /><T at={[s.p([i, 0])[0], s.p([0, v])[1] - 7]}>{v}%</T></g>)}<Floor s={s} /><Ticks s={s} at={range(0, 6, 6)} /></g></Pane></Ask>;
}
/** is-c5-hundred */
export function Hundred() {
  const c = [2, 9, 23, 32, 22, 9, 3], s = plane([-7.2, 7.2], [0, 35], 21.5, 4.6, 12);
  return <Ask label={`Bars for the differences of 100 shuffles: ${c.map((v, i) => `${v} times ${minus(i * 2 - 6)}`).join(", ")}.`}><Pane w={336} h={222}><g transform="translate(0 6)">{c.map((v, i) => <g key={i}><Bar s={s} x={i * 2 - 6} w={1.5} h={v} /><T at={[s.p([i * 2 - 6, 0])[0], s.p([0, v])[1] - 7]}>{v}</T></g>)}<Floor s={s} /><Ticks s={s} at={range(-6, 6, 6)} f={minus} /></g></Pane></Ask>;
}
