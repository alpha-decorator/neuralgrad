import type { ReactNode } from "react";
import { correlation, dry, dryUmbrellas, mean, quantile, rainy, rainyUmbrellas, sd, season } from "@/lib/season";
import { Arrow } from "./marks";
import { Dash, Dot, Fig, Pane, path, plane, range, T, type Area, type V } from "./draw";

/* The diagrams of Descriptive statistics. Most of them draw the real numbers of the season from lib/season.ts. */

/** How many values fall into each bin of the width w, from a on. */
const bins = (of: number[], a: number, w: number, n: number) => Array.from({ length: n }, (_, i) => of.filter((v) => v >= a + i * w && v < a + (i + 1) * w).length);
/** Numbers below and beside a plane. */
const Scale = ({ s, xs = [], ys = [], x, y }: { s: Area; xs?: number[]; ys?: number[]; x?: string; y?: string }) => <>
  <g className="axis">{ys.map((v) => { const p = s.p([s.x[0], v]), q = s.p([s.x[1], v]); return <g key={v}><line style={v === s.y[0] ? { strokeDasharray: "none" } : undefined} x1={p[0]} x2={q[0]} y1={p[1]} y2={p[1]} /><text x={p[0] - 8} y={p[1] + 4} textAnchor="end">{v}</text></g>; })}{xs.map((v) => { const p = s.p([v, s.y[0]]); return <text key={v} x={p[0]} y={p[1] + 18} textAnchor="middle">{v}</text>; })}</g>
  {x && <T at={[s.p([s.x[1], 0])[0], s.p([0, s.y[0]])[1] + 36]} to="end" soft>{x}</T>}{y && <T at={[s.p([s.x[0], 0])[0] - 22, s.p([0, s.y[1]])[1] - 12]} to="start" soft>{y}</T>}
</>;
const Bar = ({ s, a, b, from = 0, to, css = "" }: { s: Area; a: number; b: number; from?: number; to: number; css?: string }) => { const p = s.p([a, to]), q = s.p([b, from]); return to > from ? <rect className={`fig-bar ${css}`} x={p[0] + 0.7} y={p[1]} width={q[0] - p[0] - 1.4} height={q[1] - p[1]} /> : null; };

/** Two questions that lead to the type of a column. */
export function KindTree() {
  const box = (x: number, y: number, w: number, name: string, css = "") => <g key={name}><rect className={`fig-box ${css}`} x={x - w / 2} y={y - 18} width={w} height={36} rx={10} /><T at={[x, y + 5]}>{name}</T></g>, way = (a: V, b: V, n: string, side: number) => <g key={`${a}${b}`}><Arrow from={a} to={b} tone="ink" faint /><T at={[(a[0] + b[0]) / 2 + side * 9, (a[1] + b[1]) / 2 + 3]} to={side > 0 ? "start" : "end"} soft>{n}</T></g>;
  return (
    <Fig label="A tree with two questions. Is a difference a real amount? If yes, the data is numeric: discrete if it is counted, such as cups, and continuous if it is measured, such as minutes. If no, is there an order? If yes, it is ordinal, such as grades. If no, it is categorical, such as the weather."
      note="Begin at the top. The last line shows an example from the notebook or the cards.">
      <Pane w={340} h={272}>{way([140, 44], [96, 98], "yes", -1)}{way([200, 44], [240, 98], "no", 1)}{way([66, 136], [40, 192], "counted", -1)}{way([92, 136], [112, 192], "measured", 1)}{way([228, 136], [206, 192], "yes", -1)}{way([262, 136], [284, 192], "no", 1)}
        {box(170, 24, 236, "Is a difference a real amount?")}{box(82, 118, 88, "Numeric", "blue")}{box(246, 118, 152, "Is there an order?")}{box(38, 212, 72, "Discrete", "blue")}{box(122, 212, 90, "Continuous", "blue")}{box(206, 212, 68, "Ordinal", "blue")}{box(292, 212, 94, "Categorical", "blue")}
        <T at={[38, 254]} soft>cups</T><T at={[122, 254]} soft>minutes</T><T at={[206, 254]} soft>grades</T><T at={[292, 254]} soft>weather</T></Pane>
    </Fig>
  );
}

/** Four shapes with their mean (blue) and median (green). */
export function FourShapes() {
  const g = (x: number, m: number, w: number) => Math.exp(-(((x - m) / w) ** 2) / 2), all: [string, (x: number) => number][] = [["Symmetric", (x) => g(x, 5, 1.5)], ["Skewed to the right", (x) => (x < 0.6 ? 0 : 3.4 * (x - 0.6) ** 1.2 * Math.exp(-(x - 0.6) / 1.35))], ["Skewed to the left", (x) => (x > 9.4 ? 0 : 3.4 * (9.4 - x) ** 1.2 * Math.exp(-(9.4 - x) / 1.35))], ["Two peaks", (x) => g(x, 2.5, 0.95) + g(x, 7.5, 0.95)]];
  return (
    <Fig small label="Four curves. In the symmetric one, mean and median stand together in the middle. If the tail is on the right, the mean stands to the right of the median, and if it is on the left, to the left. With two peaks, both stand in the valley between them."
      note="**Blue** is the mean and **green** the median. In the skewed shapes, the mean stands on the side of the tail. With two peaks, both stand where hardly any values are.">
      {all.map(([name, f]) => { const xs = range(0, 10, 200), ys = xs.map(f), total = ys.reduce((a, b) => a + b, 0), m = xs.reduce((a, x, i) => a + x * ys[i], 0) / total, top = Math.max(...ys); let run = 0; const mid = xs.find((_, i) => (run += ys[i]) >= total / 2)!, s = plane([0, 10], [0, 1.12], 21, 88, 14), same = Math.abs(m - mid) < 0.12, line = (v: number, css: string, d: number) => <line className={css} x1={s.p([v, 0])[0] + d} x2={s.p([v, 0])[0] + d} y1={s.p([0, 0])[1]} y2={s.p([0, 1.1])[1]} />;
        return <Pane key={name} w={s.w} h={s.h} name={name}><path className="fig-fill" d={path([[0, 0], ...xs.map((x, i): V => [x, ys[i] / top]), [10, 0]].map((p) => s.p(p as V)), true)} />{line(same ? 5 : mid, "lab-tangent good", same ? 2 : 0)}{line(same ? 5 : m, "lab-tangent mean", same ? -2 : 0)}<line className="lab-way" x1={s.p([0, 0])[0]} x2={s.p([10, 0])[0]} y1={s.p([0, 0])[1]} y2={s.p([0, 0])[1]} /></Pane>; })}
    </Fig>
  );
}

/** The two hills of the season are two kinds of days. */
export function RainHills() {
  const s = plane([10, 70], [0, 18], 5, 10, 14), a = bins(rainy, 10, 5, 12), b = bins(dry, 10, 5, 12), m = s.p([mean(season), 17.2]);
  return (
    <Fig label="Histogram of the season. The left hill, around 25 cups, consists of rainy days. The right hill, around 52 cups, consists of dry days. The mean of all days, 43.9, stands in the gap between them."
      note="The blue parts are the dry days, and the others the rainy days. The line is the mean of all days, 43.9 cups. The festival, with 135 cups, lies outside of the picture.">
      <Pane w={338} h={252}><g transform="translate(20 22)"><Scale s={s} xs={[10, 20, 30, 40, 50, 60, 70]} ys={[0, 5, 10, 15]} x="Cups" y="Days" />{a.map((n, i) => <g key={i}><Bar s={s} a={10 + i * 5} b={15 + i * 5} to={n} css="rain" /><Bar s={s} a={10 + i * 5} b={15 + i * 5} from={n} to={n + b[i]} /></g>)}
        <line className="lab-tangent ink" x1={m[0]} x2={m[0]} y1={m[1]} y2={s.p([0, 0])[1]} /><T at={[m[0] - 6, m[1] + 2]} to="end">mean 43.9</T><T at={[s.p([26, 0])[0], s.p([0, 14.6])[1]]}>rainy</T><T at={[s.p([60.5, 0])[0], s.p([0, 17.2])[1]]} to="start">dry</T></g></Pane>
    </Fig>
  );
}

/** From the position to the quartile, for the six days of the text. */
export function QuarterWalk() {
  const v = [40, 44, 50, 52, 60, 70], x = (h: number) => 30 + (h - 1) * 56, mark = (h: number, q: string, n: string) => <g key={q}><Arrow from={[x(h), 44]} to={[x(h), 104]} tone="orange" /><T at={[x(h), 18]}>{q}</T><T at={[x(h), 36]} soft>{`h = ${h}`}</T><T at={[x(h), 158]}>{n}</T></g>;
  return (
    <Fig label="Six values in a row at the positions 1 to 6: 40, 44, 50, 52, 60, 70. An arrow for Q1 points to the position 2.25, a quarter of the way from 44 to 50. An arrow for Q3 points to 4.75, three quarters of the way from 52 to 60."
      note="The positions 1 to 6 stand below the line, and the values above them in the circles. $Q_1$ lies a quarter of the way from 44 to 50, at 45.5. $Q_3$ lies three quarters of the way from 52 to 60, at 58.">
      <Pane w={340} h={168}><line className="lab-way" x1={x(1)} x2={x(6)} y1={106} y2={106} />{v.map((n, i) => <g key={n}><circle className="fig-node" cx={x(i + 1)} cy={106} r={13} /><T at={[x(i + 1), 111]}>{n}</T><T at={[x(i + 1), 140]} soft>{i + 1}</T></g>)}{mark(2.25, "Q₁", "45.5")}{mark(4.75, "Q₃", "58")}</Pane>
    </Fig>
  );
}

/** One horizontal box plot, with whiskers to the lowest and the highest value. */
function Box({ s, y, five, h = 17 }: { s: Area; y: number; five: number[]; h?: number }) {
  const [a, q1, m, q3, b] = five.map((v) => s.p([v, 0])[0]);
  return <g><line className="lab-way" x1={a} x2={q1} y1={y} y2={y} /><line className="lab-way" x1={q3} x2={b} y1={y} y2={y} />{[a, b].map((x) => <line key={x} className="lab-way" x1={x} x2={x} y1={y - 8} y2={y + 8} />)}<rect className="fig-box blue" x={q1} y={y - h} width={q3 - q1} height={2 * h} rx={3} /><line className="line" x1={m} x2={m} y1={y - h} y2={y + h} /></g>;
}
const five = (a: number[]) => [0, 0.25, 0.5, 0.75, 1].map((p) => quantile(a, p));
/** The histogram of the season, and below it the box plot of the same days. */
export function BoxUnder() {
  const s = plane([10, 140], [0, 18], 2.36, 7, 14), all = bins(season, 10, 5, 26), f = five(season), y = 206, x = f.map((v) => s.p([v, 0])[0]), base = s.p([0, 0])[1];
  return (
    <Fig label="Above, the histogram of the 90 days with two hills and a single day at 135. Below it, on the same scale, the box plot: lowest value 17, first quartile 28, median 48, third quartile 54, highest value 135."
      note="Same days, same scale. The dashed lines carry the three quartiles up to the histogram. Each of the four parts holds about a quarter of the days. The box doesn’t show that there are two hills.">
      <Pane w={340} h={262}>{all.map((n, i) => <Bar key={i} s={s} a={10 + i * 5} b={15 + i * 5} to={n} css="soft" />)}<line className="lab-way" x1={14} x2={s.p([140, 0])[0]} y1={base} y2={base} />{[1, 2, 3].map((i) => <Dash key={i} from={[x[i], 8]} to={[x[i], y - 17]} />)}
        <Box s={s} y={y} five={f} /><T at={[x[1] - 5, y - 24]} to="end">Q₁ 28</T><T at={[x[3] + 5, y - 24]} to="start">Q₃ 54</T><T at={[x[2], y + 36]}>48</T><T at={[x[2], y + 52]} soft>median</T><T at={[x[0] + 4, y + 36]}>17</T><T at={[x[0] + 4, y + 52]} soft>lowest</T><T at={[x[4], y + 36]}>135</T><T at={[x[4], y + 52]} soft>highest</T></Pane>
    </Fig>
  );
}
/** One box for the dry days and one for the rainy ones. */
export function TwoBoxes() {
  const s = plane([10, 140], [0, 1], 2.1, 1, 14), row = (y: number, name: string, f: number[]) => <g key={name}><T at={[0, y + 5]} to="start">{name}</T><g transform="translate(40 0)"><Box s={s} y={y} five={f} h={14} /></g></g>;
  return (
    <Fig label="Two box plots on one scale. Dry days: lowest 22, box from 48 to 56 with the median 52, highest 135. Rainy days: lowest 17, box from 23.25 to 30.75 with the median 26, highest 37."
      note="Upper box: 60 dry days. Lower box: 30 rainy days. The boxes don’t even touch, so the weather says a lot about the cups.">
      <Pane w={340} h={148}>{row(28, "Dry", five(dry))}{row(82, "Rainy", five(rainy))}<g className="axis" transform="translate(40 0)">{[20, 40, 60, 80, 100, 120, 140].map((v) => <text key={v} x={s.p([v, 0])[0]} y={128} textAnchor="middle">{v}</text>)}</g><T at={[334, 146]} to="end" soft>Cups</T></Pane>
    </Fig>
  );
}

/** The same mean at two stands, and two very different ranges. */
export function TwoStands() {
  const s = plane([32, 68], [0, 1], 8.6, 1, 15), x = (v: number) => s.p([v, 0])[0], row = (y: number, name: string, days: number[]) => { const a = x(days[0]), b = x(days[4]); return <g key={name}><T at={[2, y - 26]} to="start">{name}</T><line className="lab-way" x1={x(32)} x2={x(68)} y1={y} y2={y} />{days.map((v) => <Dot key={v} at={[x(v), y]} r={4.2} />)}<path className="lab-step" d={`M${a} ${y + 14}V${y + 22}H${b}V${y + 14}`} /><T at={[(a + b) / 2, y + 40]}>{`range ${days[4] - days[0]}`}</T></g>; };
  return (
    <Fig label="Two rows of five dots on one scale of cups. At the fourth stand, the dots lie close together, from 47 to 53. At the Park, they lie from 35 to 65. The mean of both rows is 50."
      note="Each dot is one day. The dashed line is the mean, 50 cups at both stands. The brackets show the range.">
      <Pane w={340} h={214}><Dash from={[x(50), 24]} to={[x(50), 176]} />{row(50, "Fourth stand", [47, 49, 50, 51, 53])}{row(134, "Park", [35, 45, 50, 55, 65])}<T at={[x(50), 16]} soft>mean 50</T><g className="axis">{[35, 40, 45, 50, 55, 60, 65].map((v) => <text key={v} x={x(v)} y={194} textAnchor="middle">{v}</text>)}</g><T at={[x(68), 212]} to="end" soft>Cups</T></Pane>
    </Fig>
  );
}

/** The ordinary dry days with bands of one and two standard deviations. */
export function Bands() {
  const a = dry.filter((v) => v >= 40 && v < 100), m = mean(a), d = sd(a), s = plane([36, 69], [0, 15], 9.2, 10, 14), all = bins(a, 36, 3, 11), at = (k: number) => s.p([m + k * d, 0])[0], base = s.p([0, 0])[1], arm = (k: number, y: number, n: string) => <g key={n}><Arrow from={[at(0), y]} to={[at(k), y]} tone="ink" /><Arrow from={[at(0), y]} to={[at(-k), y]} tone="ink" /><T at={[at(0), y - 7]}>{n}</T></g>;
  return (
    <Fig label="Histogram of the 56 ordinary dry days, one hill with its mean at 52.3. A band of one standard deviation to each side, from 47.2 to 57.5, holds 38 days. A band of two, from 42.1 to 62.6, holds 52 days."
      note="The narrow band reaches one standard deviation to each side of the mean, and the wide one reaches two. Real data is never a perfect bell. The rule still fits quite well.">
      <Pane w={338} h={270}><g transform="translate(0 62)"><rect className="fig-band wide" x={at(-2)} width={at(2) - at(-2)} y={-26} height={base + 26} /><rect className="fig-band" x={at(-1)} width={at(1) - at(-1)} y={-26} height={base + 26} />{all.map((n, i) => <Bar key={i} s={s} a={36 + i * 3} b={39 + i * 3} to={n} />)}<line className="lab-way" x1={14} x2={s.p([69, 0])[0]} y1={base} y2={base} />
        <Dash from={[at(0), -26]} to={[at(0), base]} />{arm(1, -4, "68%: 38 days")}{arm(2, -36, "93%: 52 days")}{[-2, -1, 0, 1, 2].map((k) => <T key={k} at={[at(k), base + 18]} soft>{(m + k * d).toFixed(1)}</T>)}<T at={[s.p([69, 0])[0], base + 38]} to="end" soft>Cups</T></g></Pane>
    </Fig>
  );
}

/** One cell and three different wholes. */
export function OneCell() {
  const all: [string, string, (r: number, c: number) => boolean][] = [["Of all days", "21 of 90 = 23%", () => true], ["Of the rainy days", "21 of 30 = 70%", (r) => r === 0], ["Of the unpaid days", "21 of 24 = 88%", (_, c) => c === 1]], n = [[9, 21], [57, 3]];
  return (
    <Fig small label="The same table three times, with the cell of the 21 rainy days that didn’t pay. The whole is marked: first all four cells, 90 days, which gives 23 percent. Then the row of the 30 rainy days, 70 percent. Then the column of the 24 days that didn’t pay, 88 percent."
      note="The blue cells are the whole, and the ring marks the 21 days that are counted. The upper row is the rainy days, and the right column the days that didn’t pay.">
      {all.map(([name, share, on]) => <Pane key={name} w={196} h={146} name={name}>{n.map((row, r) => row.map((v, c) => <g key={`${r}${c}`}><rect className={on(r, c) ? "fig-cell blue" : "fig-box"} x={22 + c * 78} y={4 + r * 52} width={74} height={48} rx={8} /><T at={[59 + c * 78, 33 + r * 52]}>{v}</T></g>))}<rect className="fig-ring on" x={102} y={6} width={70} height={44} rx={7} /><T at={[98, 136]}>{share}</T></Pane>)}
    </Fig>
  );
}

const cloud: V[] = [...dry.map((v, i): V => [dryUmbrellas[i], v]), ...rainy.map((v, i): V => [rainyUmbrellas[i], v])];
/** The dots of the season. With `rain`, the rainy days have a color of their own. */
function Cloud({ rain }: { rain?: boolean }) {
  const s = plane([-0.5, 12], [0, 140], 23, 1.45, 10);
  return <Pane w={338} h={268}><g transform="translate(26 24)"><Scale s={s} xs={[0, 2, 4, 6, 8, 10, 12]} ys={[0, 40, 80, 120]} x="Umbrellas" y="Cups" />{cloud.map((p, i) => <g key={i} opacity={0.75}><Dot at={s.p(p)} r={4} tone={rain && i < dry.length ? "blue" : "ink"} /></g>)}{rain && <><T at={s.p([2, 84])}>60 dry days</T><T at={s.p([8.4, 56])}>30 rainy days</T></>}</g></Pane>;
}
export const SeasonCloud = () => (
  <Fig label="Scatterplot of 90 days. Days with 0 to 4 umbrellas mostly have between 40 and 65 cups. Days with 6 to 10 umbrellas have between 17 and 37 cups. One day with 1 umbrella has 135 cups."
    note="Each dot is one day of the season. Where several days have the same two numbers, their dots lie on top of each other.">
    <Cloud />
  </Fig>
);
export const RainInside = () => (
  <Fig label="The same scatterplot with two colors. The dry days form a group on the left, higher up, and the rainy days a group on the right, lower down. Inside each group, the dots neither rise nor fall."
    note="The same dots as before. The step from one group to the other is large. Inside each group, the cloud is level: more umbrellas don’t mean fewer cups.">
    <Cloud rain />
  </Fig>
);

/** Four pictures and their r. */
export function WhatRMisses() {
  const flat = [-0.6, 0.1, 0.5, -0.4, 0.3, -0.1, 0.6, -0.5, 0.1], all: [string, V[]][] = [["Steep line", [1, 2, 3, 4, 5, 6, 7].map((x) => [x + 1, x + 1])], ["Flat line", [1, 2, 3, 4, 5, 6, 7].map((x) => [x + 1, 4 + x * 0.25])], ["Curve", [1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => [x, 8.6 - ((x - 5) ** 2) * 0.42])], ["One far dot", [...flat.map((d, i): V => [1.4 + (i % 3) * 0.8, 2 + d]), [9, 8.6]]]];
  return (
    <Fig small label="Four small scatterplots. A steep line and a flat line both have r equal to 1. A curve that rises and falls again has r equal to 0. A round cloud without any relation has a large r because of a single far dot."
      note="$r$ doesn’t see how steep a line is. It doesn’t see a curve that rises and falls. And one far dot can make it large, although the other dots show no relation at all.">
      {all.map(([name, pts]) => { const s = plane([0, 10], [0, 10], 20, 11, 14), r = correlation(pts.map((p) => p[0]), pts.map((p) => p[1])); return <Pane key={name} w={s.w} h={s.h} name={`${name}, $r = ${(Math.abs(r) < 0.005 ? 0 : r).toFixed(Math.abs(r) < 0.005 || r > 0.999 ? 0 : 2)}$`}><path className="lab-way" fill="none" d={path([s.p([0, 10]), s.p([0, 0]), s.p([10, 0])])} />{pts.map((p, i) => <Dot key={i} at={s.p(p)} r={4.5} tone={name === "One far dot" && i === pts.length - 1 ? "orange" : "ink"} />)}</Pane>; })}
    </Fig>
  );
}

/** Four stories behind one correlation. */
export function FourReasons() {
  const node = ([x, y]: V, n: string, on?: boolean, w = 74) => <g key={n}><rect className={on ? "fig-node blue" : "fig-node"} x={x - w / 2} y={y - 17} width={w} height={34} rx={17} /><T at={[x, y + 5]}>{n}</T></g>, u: V = [57, 104], c: V = [177, 104], all: [string, ReactNode][] = [["Umbrellas cause it", <Arrow key="a" from={[110, 104]} to={[138, 104]} />], ["The other direction", <Arrow key="a" from={[139, 104]} to={[111, 104]} />], ["A common cause", <g key="a"><Arrow from={[102, 46]} to={[70, 84]} /><Arrow from={[132, 46]} to={[164, 84]} />{node([117, 28], "Rain", true)}</g>], ["Chance", <T key="a" at={[115, 70]} soft>no arrow at all</T>]];
  return (
    <Fig small label="Four small drawings with the words umbrellas and cups. In the first, an arrow goes from umbrellas to cups. In the second, from cups to umbrellas. In the third, rain has an arrow to each of them. In the fourth, there is no arrow."
      note="An arrow means “causes”. All four stories can produce the same scatterplot. In the third one, umbrellas and cups go together, although neither changes the other.">
      {all.map(([name, arrows], i) => <Pane key={name} w={216} h={i < 2 ? 54 : 130} name={name}><g transform={i < 2 ? "translate(0 -80)" : undefined}>{arrows}{node(u, "Umbrellas", false, 104)}{node(c, "Cups")}</g></Pane>)}
    </Fig>
  );
}

/** The eight days of the Deep dive with the category as 0 and 1. */
export function ZeroOne() {
  const s = plane([-0.4, 1.4], [0, 70], 154, 2.8, 12), d = [37, 55, 55, 61], r = [19, 25, 25, 43], put = (v: number, i: number, a: number[], x: number): V => s.p([x + (a.indexOf(v) !== i ? 0.045 : 0), v]);
  return (
    <Fig label="Scatterplot with only two places on the horizontal axis: 0 for dry and 1 for rainy. The dots of the dry days lie around 52 and those of the rainy days around 28. The line of regression goes through both means."
      note="The best line goes exactly through the two means, because there are only two places on the axis. From 0 to 1 it falls by 24 cups, the difference between the groups.">
      <Pane w={334} h={256}><g transform="translate(26 22)"><Scale s={s} ys={[0, 20, 40, 60]} y="Cups" /><line className="line" x1={s.p([-0.25, 0])[0]} x2={s.p([1.25, 0])[0]} y1={s.p([0, 58])[1]} y2={s.p([0, 22])[1]} />{d.map((v, i) => <Dot key={`d${i}`} at={put(v, i, d, 0)} />)}{r.map((v, i) => <Dot key={`r${i}`} at={put(v, i, r, 1)} />)}<Dot at={s.p([0, 52])} tone="green" r={7} /><Dot at={s.p([1, 28])} tone="green" r={7} /><T at={[s.p([0, 0])[0] - 14, s.p([0, 50])[1] + 6]} to="end">52</T><T at={[s.p([1, 0])[0] + 13, s.p([0, 28])[1] - 4]} to="start">28</T><T at={[s.p([0, 0])[0], s.p([0, 0])[1] + 20]}>0 (dry)</T><T at={[s.p([1, 0])[0], s.p([0, 0])[1] + 20]}>1 (rainy)</T></g></Pane>
    </Fig>
  );
}

/** For each day of three groups: from the common mean to the group mean, and from there to the day. */
export function SplitSquares() {
  const s = plane([0, 3], [15, 65], 96, 4.4, 10), all: [string, number, V][] = [["Sun", 52, [46, 58]], ["Clouds", 40, [40, 40]], ["Rain", 28, [22, 34]]];
  return (
    <Fig label="Six days in three columns: sun with 46 and 58 cups, clouds with 40 and 40, rain with 22 and 34. A dashed line shows the common mean, 40. Short lines show the group means 52, 40 and 28. Blue arrows go from the common mean to the group means, 12 up for sun and 12 down for rain. Orange arrows go from each group mean to its days, 6 up and 6 down. For clouds, there are no arrows."
      note="**Blue** is the part between the groups: from the common mean to the mean of a group. **Orange** is the part within them: from there to the single day. The days with clouds lie exactly on both means.">
      <Pane w={338} h={272}><g transform="translate(26 14)"><Scale s={s} ys={[20, 30, 40, 50, 60]} /><Dash from={s.p([0, 40])} to={s.p([3, 40])} /><T at={[s.p([3, 0])[0], s.p([0, 40])[1] - 9]} to="end" soft>all days: 40</T>
        {all.map(([name, m, days], i) => <g key={name}><line className="line" x1={s.p([i + 0.16, 0])[0]} x2={s.p([i + 0.84, 0])[0]} y1={s.p([0, m])[1]} y2={s.p([0, m])[1]} />{m !== 40 && <Arrow from={s.p([i + 0.5, 40])} to={s.p([i + 0.5, m])} />}{days.map((v, k) => { const x = i + (k ? 0.7 : 0.3); return <g key={k}>{v !== m && <Arrow from={s.p([x, m])} to={s.p([x, v])} tone="orange" />}<Dot at={s.p([x, v])} r={5.5} /></g>; })}
          {m !== 40 && <T at={[s.p([i + 0.88, 0])[0], s.p([0, m])[1] + 5]} to="start">{m}</T>}<T at={[s.p([i + 0.5, 0])[0], s.p([0, 15])[1] + 20]}>{name}</T></g>)}</g></Pane>
    </Fig>
  );
}

/* Diagrams that belong to a question. They show what is given, and never the answer. */
const Ask = ({ label, children }: { label: string; children: ReactNode }) => <div className="fig-ask" role="img" aria-label={label}>{children}</div>;
export function WaitBars() {
  const s = plane([0, 30], [0, 10], 9.4, 15, 12), n = [6, 9, 4, 0, 0, 1];
  return <Ask label="Histogram of waiting times in minutes, with bins of 5 minutes. From 0 to under 5: 6 guests. From 5 to under 10: 9 guests. From 10 to under 15: 4 guests. From 15 to under 25: none. From 25 to under 30: 1 guest."><Pane w={338} h={236}><g transform="translate(24 22)"><Scale s={s} xs={[0, 5, 10, 15, 20, 25, 30]} ys={[0, 2, 4, 6, 8, 10]} x="Minutes" y="Guests" />{n.map((v, i) => <Bar key={i} s={s} a={i * 5} b={i * 5 + 5} to={v} />)}</g></Pane></Ask>;
}
export function ParkBox() {
  const s = plane([0, 100], [0, 1], 2.9, 1, 22);
  return <Ask label="A box plot on a scale from 0 to 100 cups. The lowest value is 20, the box goes from 30 to 60 with a line at 40, and the highest value is 90."><Pane w={338} h={112}><Box s={s} y={36} five={[20, 30, 40, 60, 90]} h={20} /><g className="axis">{[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => { const x = s.p([v, 0])[0]; return <g key={v}><line style={{ strokeDasharray: "none" }} x1={x} x2={x} y1={70} y2={76} />{v % 20 === 0 && <text x={x} y={92} textAnchor="middle">{v}</text>}</g>; })}</g><line className="lab-way" x1={22} x2={312} y1={70} y2={70} /><T at={[312, 110]} to="end" soft>Cups</T></Pane></Ask>;
}
export function TeaCloud() {
  const s = plane([0, 6], [0, 10], 47, 17, 12), pts: V[] = [[1, 8], [2, 9], [3, 5], [4, 6], [5, 2]];
  return <Ask label="Scatterplot with five dots: 1 and 8, 2 and 9, 3 and 5, 4 and 6, 5 and 2."><Pane w={338} h={256}><g transform="translate(24 22)"><Scale s={s} xs={[0, 1, 2, 3, 4, 5, 6]} ys={[0, 2, 4, 6, 8, 10]} x="x" y="y" />{pts.map((p) => <Dot key={p[0]} at={s.p(p)} r={6} />)}</g></Pane></Ask>;
}
