import type { ReactNode } from "react";
import { bell, binomial, choose, table } from "@/lib/chance";
import { random } from "@/lib/stats";
import { Arrow } from "./marks";
import { Dash, Dot, Fig, graph, Pane, path, plane, range, T, type Area, type V } from "./draw";

/* The diagrams of Probability, and at the end those that belong to a question. A question shows what is given, and never the answer. */

/** Numbers below and beside a plane. */
const Scale = ({ s, xs = [], ys = [], fy = String, x, y }: { s: Area; xs?: number[]; ys?: number[]; fy?: (v: number) => string; x?: string; y?: string }) => <>
  <g className="axis">{ys.map((v) => { const p = s.p([s.x[0], v]), q = s.p([s.x[1], v]); return <g key={v}><line style={v === s.y[0] ? { strokeDasharray: "none" } : undefined} x1={p[0]} x2={q[0]} y1={p[1]} y2={p[1]} /><text x={p[0] - 8} y={p[1] + 4} textAnchor="end">{fy(v)}</text></g>; })}{xs.map((v) => { const p = s.p([v, s.y[0]]); return <text key={v} x={p[0]} y={p[1] + 18} textAnchor="middle">{v}</text>; })}</g>
  {x && <T at={[s.p([s.x[1], 0])[0], s.p([0, s.y[0]])[1] + 36]} to="end" soft>{x}</T>}{y && <T at={[s.p([s.x[0], 0])[0] - 22, s.p([0, s.y[1]])[1] - 12]} to="start" soft>{y}</T>}
</>;
const Floor = ({ s }: { s: Area }) => <line className="lab-way" x1={s.p([s.x[0], 0])[0]} x2={s.p([s.x[1], 0])[0]} y1={s.p([0, s.y[0]])[1]} y2={s.p([0, s.y[0]])[1]} />;
const Bar = ({ s, x, w = 0.76, h, css = "" }: { s: Area; x: number; w?: number; h: number; css?: string }) => { const p = s.p([x - w / 2, h]), q = s.p([x + w / 2, 0]); return h > 0 ? <rect className={`fig-bar ${css}`} x={p[0]} y={p[1]} width={q[0] - p[0]} height={q[1] - p[1]} /> : null; };
const under = (s: Area, f: (x: number) => number, a: number, b: number) => path([s.p([a, 0]), ...range(a, b, 60).map((x): V => s.p([x, f(x)])), s.p([b, 0])], true);
/** A branch of a tree: a line with its label on a small gap in the middle. */
const Way = ({ from, to, n, at = 0.5, on }: { from: V; to: V; n: string; at?: number; on?: boolean }) => <g><line className={on ? "fig-flow" : "lab-way"} style={on ? { stroke: "var(--blue)" } : undefined} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} /><T at={[from[0] + (to[0] - from[0]) * at, from[1] + (to[1] - from[1]) * at - 5]}>{n}</T></g>;
const Box = ({ at: [x, y], w, n, css = "" }: { at: V; w: number; n: ReactNode; css?: string }) => <g><rect className={`fig-box ${css}`} x={x - w / 2} y={y - 16} width={w} height={32} rx={9} /><T at={[x, y + 5]}>{n}</T></g>;

/** All 36 outcomes, with the sum in each field. */
function Grid({ on, sum = true }: { on: (a: number, b: number) => string; sum?: boolean }) {
  const u = 42, x0 = 46, y0 = 28;
  return <>{range(1, 6, 5).map((a) => range(1, 6, 5).map((b) => { const x = x0 + (a - 1) * u, y = y0 + (6 - b) * u; return <g key={`${a}${b}`}><rect className={`fig-cell ${on(a, b)}`} style={on(a, b) ? undefined : { opacity: 0.32 }} x={x + 1.5} y={y + 1.5} width={u - 3} height={u - 3} rx={6} />{sum && <T at={[x + u / 2, y + u / 2 + 5]} soft={!on(a, b)}>{a + b}</T>}</g>; }))}
    {range(1, 6, 5).map((v) => <g key={v}><T at={[x0 + (v - 0.5) * u, y0 + 6 * u + 20]} soft>{v}</T><T at={[x0 - 12, y0 + (6.5 - v) * u + 5]} soft>{v}</T></g>)}<T at={[x0 + 6 * u, y0 + 6 * u + 42]} to="end" soft>First die</T><T at={[x0 - 22, 14]} to="start" soft>Second die</T></>;
}
export const DiceGrid = () => (
  <Fig label="A grid of 6 columns for the first die and 6 rows for the second one. Each of the 36 fields holds the sum. The six fields with the sum 7 form a diagonal from the upper left to the lower right. The sum 2 and the sum 12 each stand in one corner only."
    note="Each field is one outcome, and the number in it is the sum. The six sevens form the longest diagonal. The sums 2 and 12 have only one field each.">
    <Pane w={304} h={326}><Grid on={(a, b) => (a + b === 7 ? "blue" : "")} /></Pane>
  </Fig>
);
export const SixOverlap = () => (
  <Fig label="The same grid of 36 outcomes. The column in which the first die shows a six has 6 fields, and the row in which the second die shows a six has 6 fields. They cross in one field, 6 and 6."
    note="The column holds “the first die shows a 6”, and the row “the second die shows a 6”. The field where they cross, with the 12, belongs to both. Together they cover 11 fields.">
    <Pane w={304} h={326}><Grid on={(a, b) => (a === 6 && b === 6 ? "orange" : a === 6 || b === 6 ? "blue" : "")} /></Pane>
  </Fig>
);

/** The 90 days, and then only the rainy ones. */
export function SmallerWorld() {
  const days = (n: number, bad: number, x0: number, cols: number, faint = false) => Array.from({ length: n }, (_, i) => <rect key={i} className={`fig-cell ${i < bad ? "orange" : ""}`} style={i < bad || faint ? { opacity: faint ? 0.18 : 1 } : { opacity: 0.45 }} x={x0 + (i % cols) * 21} y={34 + Math.floor(i / cols) * 21} width={17} height={17} rx={4} />);
  return (
    <Fig label="Two pictures of the season. In the first one, there are 90 days: 30 rainy ones, of which 21 didn’t pay the rent, and 60 dry ones, of which 3 didn’t. In the second one, only the 30 rainy days are left, with the same 21."
      note="Orange days didn’t pay the rent. In the first picture, they are 24 of 90. In the second one, the dry days are gone. The 21 orange days are still the same, but now they are 21 of 30.">
      <Pane w={324} h={172} name="All 90 days"><T at={[52, 22]} soft>30 rainy</T><T at={[222, 22]} soft>60 dry</T>{days(30, 21, 2, 5)}{days(60, 3, 118, 10)}</Pane>
      <Pane w={324} h={172} name="If it rains"><T at={[52, 22]} soft>30 rainy</T>{days(30, 21, 2, 5)}{days(60, 3, 118, 10, true)}<rect className="fig-ring on" x={-4} y={28} width={113} height={134} rx={9} /></Pane>
    </Fig>
  );
}

/** Two bottles out of ten, two of them sour. */
export const BottleTree = () => (
  <Fig label="A tree. The first bottle is good with 8 of 10 and sour with 2 of 10. After a good one, the second is good with 7 of 9 and sour with 2 of 9. After a sour one, the second is good with 8 of 9 and sour with 1 of 9. The four ends have the probabilities 56, 16, 16 and 2 of 90."
    note="Read from left to right. Look at the second step: it always has 9 below the line, but what stands above depends on the first bottle. The marked way is “both good”.">
    <Pane w={340} h={262}><Way on from={[30, 131]} to={[101, 66]} n="8/10" at={0.42} /><Way from={[30, 131]} to={[101, 196]} n="2/10" at={0.56} /><Way on from={[155, 66]} to={[213, 32]} n="7/9" at={0.42} /><Way from={[155, 66]} to={[213, 98]} n="2/9" at={0.6} /><Way from={[155, 196]} to={[213, 164]} n="8/9" at={0.42} /><Way from={[155, 196]} to={[213, 230]} n="1/9" at={0.6} />
      <Dot at={[30, 131]} />{([[128, 66, "good"], [128, 196, "sour"], [240, 32, "good"], [240, 98, "sour"], [240, 164, "good"], [240, 230, "sour"]] as const).map(([x, y, n]) => <Box key={y} at={[x, y]} w={54} n={n} css={n === "good" ? "blue" : ""} />)}
      {["56/90", "16/90", "16/90", "2/90"].map((n, i) => <T key={i} at={[336, 37 + i * 66]} to="end">{n}</T>)}</Pane>
  </Fig>
);

/** The law of total probability as an area. */
export function RainArea() {
  const s = plane([0, 1], [0, 1], 270, 200, 12), box = (a: number, b: number, h0: number, h1: number, css: string) => { const p = s.p([a, h1]), q = s.p([b, h0]); return <rect className={css} x={p[0]} y={p[1]} width={q[0] - p[0]} height={q[1] - p[1]} />; };
  return (
    <Fig label="A square whose area is 1. A narrow column, one third wide, stands for rain, and 0.7 of its height is filled. A wide column, two thirds wide, stands for dry days, and only 0.05 of its height is filled. The filled areas are 0.233 and 0.033."
      note="The whole square is 1. The width of a column is the probability of the weather, and its filled height the probability of an unpaid day in this weather. The filled area is $0.233 + 0.033 = 0.267$.">
      <Pane w={330} h={262}><g transform="translate(30 4)">{box(0, 1 / 3, 0, 1, "fig-thin")}{box(1 / 3, 1, 0, 1, "fig-thin")}{box(0, 1 / 3, 0, 0.7, "fig-cell orange")}{box(1 / 3, 1, 0, 0.05, "fig-cell orange")}
        <T at={s.p([1 / 6, 0.32])}>0.233</T><T at={s.p([2 / 3, 0.11])}>0.033</T><T at={[s.p([0, 0])[0] - 7, s.p([0, 0.7])[1] + 5]} to="end">0.7</T><T at={[s.p([0, 0])[0] - 7, s.p([0, 1])[1] + 8]} to="end" soft>1</T><T at={[s.p([0.98, 0])[0], s.p([0, 0.05])[1] - 8]} to="end">0.05</T>
        <T at={[s.p([1 / 6, 0])[0], 231]}>rain, 1/3</T><T at={[s.p([2 / 3, 0])[0], 231]}>dry, 2/3</T></g></Pane>
    </Fig>
  );
}

/** The bank notes as a tree with counts. */
export const NoteTree = () => (
  <Fig label="A tree with counts. 1,000 notes split into 20 fake and 980 real ones. Of the fake ones, 18 cause a beep and 2 don’t. Of the real ones, 49 cause a beep and 931 don’t. The two groups with a beep are marked: 18 and 49."
    note="All numbers are notes, not percentages. The machine beeps for the two marked groups together: $18 + 49 = 67$ notes, and only 18 of them are fake.">
    <Pane w={340} h={248}><Arrow from={[150, 40]} to={[92, 90]} tone="ink" faint /><Arrow from={[190, 40]} to={[244, 90]} tone="ink" faint /><Arrow from={[72, 126]} to={[42, 176]} tone="ink" faint /><Arrow from={[92, 126]} to={[120, 176]} tone="ink" faint /><Arrow from={[238, 126]} to={[212, 176]} tone="ink" faint /><Arrow from={[260, 126]} to={[290, 176]} tone="ink" faint />
      <Box at={[170, 22]} w={112} n="1,000 notes" /><Box at={[82, 108]} w={84} n="20 fake" /><Box at={[250, 108]} w={90} n="980 real" /><Box at={[40, 194]} w={56} n="18" css="blue" /><Box at={[122, 194]} w={56} n="2" /><Box at={[210, 194]} w={56} n="49" css="blue" /><Box at={[292, 194]} w={64} n="931" />
      <T at={[40, 232]}>beep</T><T at={[122, 232]} soft>quiet</T><T at={[210, 232]}>beep</T><T at={[292, 232]} soft>quiet</T></Pane>
  </Fig>
);

/** Outcomes on the left, numbers on the right. */
export const WinnerMap = () => (
  <Fig label="The four outcomes of two games: both win, only the first wins, only the second wins, nobody wins. Arrows lead to the numbers 2, 1, 1 and 0. Two arrows meet at the number 1."
    note="On the left are the outcomes, on the right the numbers. Two different outcomes lead to the 1. This is allowed, but one outcome never leads to two numbers.">
    <Pane w={330} h={206}><T at={[80, 14]} soft>Outcome</T><T at={[290, 14]} soft>W</T>{([[40, "win, win", 50], [84, "win, lose", 106], [128, "lose, win", 106], [172, "lose, lose", 162]] as const).map(([y, n, to]) => <g key={n}><Arrow from={[136, y]} to={[268, to]} tone="ink" faint /><Box at={[80, y]} w={106} n={n} /></g>)}{[2, 1, 0].map((v, i) => <g key={v}><circle className="fig-node blue" cx={290} cy={50 + 56 * i} r={18} /><T at={[290, 55 + 56 * i]}>{v}</T></g>)}</Pane>
  </Fig>
);

/** The CDF of the sum of two dice. */
export function DiceStairs() {
  const s = plane([1.2, 13], [0, 1.05], 24, 170, 12), F = range(2, 12, 10).map((x) => [x, (x <= 7 ? ((x - 1) * x) / 2 : 36 - ((12 - x) * (13 - x)) / 2) / 36]);
  return (
    <Fig label="The CDF of the sum of two dice as stairs. It is 0 before the 2, reaches 6 of 36 at the 4, and 1 at the 12. The highest step is at 7, from 15 of 36 to 21 of 36."
      note="Each step is as high as the probability of its sum. The highest one, in orange, belongs to the 7: $\frac{6}{36}$. Between two sums, nothing is added, so the line is flat. A blue dot marks the value that counts at the step itself.">
      <Pane w={344} h={256}><g transform="translate(34 20)"><Scale s={s} xs={[2, 4, 6, 8, 10, 12]} ys={[0, 0.5, 1]} x="Sum of the two dice" y="F(x)" />{F.map(([x, h], i) => <g key={x}><path className="line" d={path([s.p([x, h]), s.p([x + 1, h])])} />{x === 7 ? <line className="lab-tangent" x1={s.p([x, 0])[0]} x2={s.p([x, 0])[0]} y1={s.p([x, F[i - 1][1]])[1]} y2={s.p([x, h])[1]} /> : <Dash from={s.p([x, i ? F[i - 1][1] : 0])} to={s.p([x, h])} />}<Dot at={s.p([x, h])} tone="blue" r={4} /></g>)}<T at={[s.p([4.1, 0])[0], s.p([0, 6 / 36])[1] - 12]} to="end">F(4) = 6/36</T></g></Pane>
    </Fig>
  );
}

/** The cost of a game on a board: the expected value holds it in balance. */
export function CostBoard() {
  const x = (v: number) => 26 + v * 9.2;
  return (
    <Fig label="A board from 0 to 30 rupees. At 0 lies a heavy block with five sixths of the weight, at 30 a light one with one sixth. The board is in balance on a support at 5."
      note="The size of each block is its probability: $\frac{5}{6}$ at 0 rupees, and $\frac{1}{6}$ at 30. The board balances at 5. No single game ever costs 5 rupees.">
      <Pane w={330} h={156}><rect className="fig-cell blue" x={x(0) - 24} y={36} width={48} height={60} rx={6} /><rect className="fig-cell blue" x={x(30) - 11} y={71} width={22} height={25} rx={4} /><line className="fig-flow" x1={x(0) - 24} x2={x(30) + 14} y1={98} y2={98} /><path className="fig-board" d={path([[x(5), 100], [x(5) - 13, 122], [x(5) + 13, 122]], true)} />
        <T at={[x(0), 26]}>5/6</T><T at={[x(30), 60]}>1/6</T><T at={[x(0) - 4, 142]} soft>0</T><T at={[x(5) + 2, 142]}>5</T><T at={[x(30), 142]} soft>30 rupees</T></Pane>
    </Fig>
  );
}

/** Three games with the same mean. */
export function SameMean() {
  const x = (v: number) => 20 + v * 0.55, game = (name: string, bars: [number, number, string][], sd: string) => <Pane key={name} w={330} h={104} name={name}><line className="lab-way" x1={10} x2={322} y1={72} y2={72} />{bars.map(([v, p, n]) => <g key={v}><rect className="fig-bar" x={x(v) - 6} width={12} y={72 - p * 52} height={Math.max(2.5, p * 52)} /><T at={[x(v) + (v < 100 ? 12 : 0), 72 - (v < 10 ? 34 : p * 52 + 8)]} to={v < 100 ? "start" : "middle"}>{n}</T><T at={[x(v), 92]} soft>{v}</T></g>)}<T at={[322, 20]} to="end" soft>{sd}</T></Pane>;
  return (
    <Fig label="Three games on a scale from 0 to 500 rupees. The first one always costs 5. The second costs 30 in one of six cases. The third costs 500 in one of a hundred cases. All three have the expected value 5, and the standard deviations are 0, 11.2 and 49.7."
      note="The numbers below the lines are the costs in rupees. All three games cost 5 rupees on average. In the last one, the tiny bar at 500 carries the whole risk.">
      {game("A gift for everyone", [[5, 1, "always"]], "σ = 0")}{game("Dice: 30 rupees", [[0, 5 / 6, ""], [30, 1 / 6, "1/6"]], "σ ≈ 11.2")}{game("Lottery: 500 rupees", [[0, 0.99, "99/100"], [500, 0.01, "1/100"]], "σ ≈ 49.7")}
    </Fig>
  );
}

/** What μ and σ do to a bell. */
export function TwoKnobs() {
  const one = (name: string, all: [number, number, string][]) => { const s = plane([10, 70], [0, 0.145], 5, 950, 12), same = all[0][0] === all[1][0]; return <Pane key={name} w={330} h={196} name={name}><g transform="translate(2 0)">{all.map(([m, d, css], i) => <path key={i} className={css} d={graph(s, (x) => bell(x, m, d), 10, 70, 140)} />)}<Floor s={s} />{all.map(([m, d], i) => <T key={i} at={[s.p([m, 0])[0] + (i && same ? 58 : 0), s.p([0, i && same ? 0.03 : bell(m, m, d)])[1] - 8]}>{same ? `σ = ${d}` : `μ = ${m}`}</T>)}{[20, 30, 40, 50, 60].map((v) => <T key={v} at={[s.p([v, 0])[0], 170]} soft>{v}</T>)}</g></Pane>; };
  return (
    <Fig label="Two pictures. In the first one, two bells of the same shape stand at 25 and at 52. In the second one, both have their middle at 40. The one with the standard deviation 3 is narrow and high, and the one with 8 is wide and low."
      note="Changing μ moves the bell. Changing σ makes it wider and lower, because the area below it must stay 1.">{one("Another μ, same σ", [[25, 4, "lab-tangent"], [52, 4, "line"]])}{one("Same μ, another σ", [[40, 3, "line"], [40, 8, "lab-tangent"]])}</Fig>
  );
}

/** The joint table with its totals in the margin. */
export function Margins() {
  const x = (c: number) => 74 + c * 58, y = (r: number) => 34 + r * 54, cols = [0, 1, 2].map((c) => table[0][c] + table[1][c]), rows = table.map((r) => r.reduce((a, b) => a + b, 0)), f = (v: number) => v.toFixed(2);
  return (
    <Fig label="A table with two rows for 1 and 2 teas and three columns for 0, 1 and 2 samosas. The cells are 0.30, 0.25, 0.05 and 0.05, 0.15, 0.20. In the right margin stand the row totals 0.60 and 0.40, and in the lower margin the column totals 0.35, 0.40 and 0.25."
      note="The six cells in the middle are the joint distribution. To the right, each row is added up: that is the distribution of the teas. Below, each column is added up: that is the distribution of the samosas.">
      <Pane w={330} h={210}>{table.map((r, i) => r.map((v, j) => <g key={`${i}${j}`}><rect className="fig-cell blue" style={{ opacity: 0.3 + v * 2.3 }} x={x(j) + 2} y={y(i) + 2} width={54} height={50} rx={7} /><T at={[x(j) + 29, y(i) + 32]}>{f(v)}</T></g>))}
        {rows.map((v, i) => <g key={i}><Arrow from={[x(3) + 2, y(i) + 27]} to={[x(3) + 22, y(i) + 27]} tone="orange" /><T at={[x(3) + 48, y(i) + 32]}>{f(v)}</T><T at={[64, y(i) + 32]} to="end" soft>{i ? "2 teas" : "1 tea"}</T></g>)}{cols.map((v, j) => <g key={j}><Arrow from={[x(j) + 29, y(2) + 4]} to={[x(j) + 29, y(2) + 24]} tone="orange" /><T at={[x(j) + 29, y(2) + 44]}>{f(v)}</T><T at={[x(j) + 29, 22]} soft>{j}</T></g>)}<T at={[64, 22]} to="end" soft>Samosas</T></Pane>
    </Fig>
  );
}

/** One row of the table, blown up to a distribution. */
export const TwoSlices = () => (
  <Fig label="Three bar charts of the number of samosas. For guests with 1 tea: 0.50, 0.42, 0.08. For guests with 2 teas: 0.125, 0.375, 0.5. For all guests: 0.35, 0.40, 0.25." small
    note="After one tea, most guests eat nothing. After two teas, half of them take two samosas. The third picture mixes both groups, and describes neither of them.">
    {([["1 tea", table[0].map((v) => v / 0.6)], ["2 teas", table[1].map((v) => v / 0.4)], ["All guests", [0.35, 0.4, 0.25]]] as [string, number[]][]).map(([n, v]) => { const s = plane([-0.6, 2.6], [0, 0.62], 48, 170, 8); return <Pane key={n} w={s.w} h={s.h + 24} name={n}>{v.map((h, i) => <g key={i}><Bar s={s} x={i} h={h} css={n === "All guests" ? "soft" : ""} /><T at={[s.p([i, 0])[0], s.p([0, h])[1] - 7]}>{n === "2 teas" ? +h.toFixed(3) : (h + 1e-9).toFixed(2)}</T><T at={[s.p([i, 0])[0], s.p([0, 0])[1] + 18]} soft>{i}</T></g>)}<Floor s={s} /></Pane>; })}
  </Fig>
);

/** The likelihood and its logarithm have their top at the same place. */
export function SameTop() {
  const f = (p: number) => p ** 7 * (1 - p) ** 3 * 1000, g = (p: number) => 7 * Math.log(p) + 3 * Math.log(1 - p), a = plane([0, 1], [0, 2.5], 280, 48, 12), b = plane([0, 1], [-16, -5], 280, 11, 12);
  return (
    <Fig label="Two curves over p from 0 to 1. The first one, the likelihood, is a hill with its top at 0.7. The second one, its logarithm, is a wider hill with negative values, and its top is at 0.7 too."
      note="The heights are quite different, but a dashed line at $p = 0.7$ meets both tops. Where one curve rises, the other one rises as well.">
      <Pane w={316} h={172} name="Likelihood L(p)"><g transform="translate(6 4)"><path className="line" d={graph(a, f, 0, 1, 90)} /><Floor s={a} /><Dash from={a.p([0.7, f(0.7)])} to={a.p([0.7, 0])} /><Dot at={a.p([0.7, f(0.7)])} tone="orange" /><T at={[a.p([0.7, 0])[0], 154]}>0.7</T><T at={[a.p([0, 0])[0], 154]} soft>0</T><T at={[a.p([1, 0])[0], 154]} soft>1</T></g></Pane>
      <Pane w={316} h={172} name="Its logarithm ℓ(p)"><g transform="translate(6 4)"><path className="line" d={graph(b, g, 0.05, 0.99, 120)} /><Floor s={b} /><Dash from={b.p([0.7, g(0.7)])} to={b.p([0.7, -16])} /><Dot at={b.p([0.7, g(0.7)])} tone="orange" /><T at={[b.p([0.7, 0])[0], 154]}>0.7</T><T at={[b.p([0, 0])[0], 154]} soft>0</T><T at={[b.p([1, 0])[0], 154]} soft>1</T></g></Pane>
    </Fig>
  );
}

/** The loss of one answer. */
export function LossCurve() {
  const s = plane([0, 1], [0, 4.8], 270, 42, 12), f = (p: number) => -Math.log(p);
  return (
    <Fig label="A curve that falls from very high values near 0 to 0 at 1. At a probability of 0.9 the loss is 0.11, at 0.5 it is 0.69, and at 0.02 it is 3.91."
      note="To the right, the model was sure and right: hardly any loss. To the left, it was sure and wrong, and the curve climbs without an end.">
      <Pane w={336} h={272}><g transform="translate(26 20)"><Scale s={s} xs={[0, 0.5, 1]} ys={[0, 1, 2, 3, 4]} x="Probability given to the truth" y="Loss −ln p" /><path className="line" d={graph(s, f, 0.0085, 1, 160)} />{([[0.9, "0.11", 0, -12], [0.5, "0.69", 20, -8], [0.02, "3.91", 26, 4]] as const).map(([p, n, dx, dy]) => <g key={n}><Dot at={s.p([p, f(p)])} tone="orange" /><T at={[s.p([p, 0])[0] + dx, s.p([0, f(p)])[1] + dy]}>{n}</T></g>)}</g></Pane>
    </Fig>
  );
}

/** Each bit halves what is still possible. */
export const Halving = () => (
  <Fig label="Four bars of the same length, each divided into 8 fields. In the first one, all 8 fields are open. After 1 bit, 4 are left, after 2 bits 2, and after 3 bits a single one."
    note="Eight messages are possible. Each answer to a good yes-or-no question halves what is left. After three answers, only one message remains: $\log_2 8 = 3$ bits.">
    <Pane w={330} h={166}>{[8, 4, 2, 1].map((n, r) => <g key={n}><T at={[64, r * 42 + 22]} to="end" soft>{r === 0 ? "start" : `${r} ${r === 1 ? "bit" : "bits"}`}</T>{range(0, 7, 7).map((i) => { const a = [0, 0, 2, 3][r]; const on = i >= a && i < a + n; return <rect key={i} className={`fig-cell ${on ? "blue" : ""}`} style={on ? undefined : { opacity: 0.25 }} x={76 + i * 31} y={r * 42 + 2} width={28} height={30} rx={5} />; })}</g>)}</Pane>
  </Fig>
);

const drinks: [string, number, string][] = [["Tea", 0.5, "0"], ["Chai", 0.25, "10"], ["Coffee", 0.125, "110"], ["Lassi", 0.125, "111"]];
/** The code as a tree, and its price as an area. */
export function LampCode() {
  const node = (x: number, y: number) => <circle key={`${x}${y}`} className="fig-node" cx={x} cy={y} r={8} />, x = (v: number) => 34 + v * 290, y = (v: number) => 152 - v * 40;
  return (
    <Fig label="Two pictures of the code. In the first, a tree: 0 leads to tea, 1 leads on. From there, 0 leads to chai, 1 leads on, and then 0 leads to coffee and 1 to lassi. In the second, four blocks: tea is a half wide and 1 bit high, chai a quarter wide and 2 high, coffee and lassi an eighth wide each and 3 high. Their areas are 0.5, 0.5, 0.375 and 0.375."
      note="In the tree, 0 leads down to the left and 1 to the right. In the second picture, each drink is as wide as its probability and as high as its code is long. The whole area is the average price: 1.75 bits.">
      <Pane w={320} h={214} name="The code">{([[[90, 22], [50, 72], "0"], [[90, 22], [146, 72], "1"], [[146, 72], [106, 122], "0"], [[146, 72], [206, 122], "1"], [[206, 122], [166, 172], "0"], [[206, 122], [264, 172], "1"]] as [V, V, string][]).map(([a, b, n]) => <g key={`${b}`}><line className="lab-way" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} /><T at={[(a[0] + b[0]) / 2 + (n === "0" ? -11 : 11), (a[1] + b[1]) / 2 + 3]}>{n}</T></g>)}{node(90, 22)}{node(146, 72)}{node(206, 122)}<Box at={[44, 88]} w={64} n="Tea" css="blue" /><Box at={[104, 138]} w={64} n="Chai" css="blue" /><Box at={[162, 188]} w={68} n="Coffee" css="blue" /><Box at={[270, 188]} w={64} n="Lassi" css="blue" /></Pane>
      <Pane w={336} h={196} name="Its price">{[1, 2, 3].map((v) => <g key={v} className="axis"><line x1={x(0)} x2={x(1)} y1={y(v)} y2={y(v)} /><text x={x(0) - 9} y={y(v) + 4} textAnchor="end">{v}</text></g>)}{drinks.map(([n, p, c], i) => { const a = drinks.slice(0, i).reduce((t, d) => t + d[1], 0); return <g key={n}><rect className="fig-sheet" x={x(a) + 1} width={p * 290 - 2} y={y(c.length)} height={c.length * 40} /><T at={[x(a + p / 2), y(c.length / 2) + 5]}>{(p * c.length).toFixed(p < 0.2 ? 3 : 1).replace("0.375", ".375")}</T><T at={[x(a + p / 2) + (i === 2 ? -6 : i === 3 ? 6 : 0), 172]} soft>{n}</T></g>; })}<T at={[8, 12]} to="start" soft>Bits</T></Pane>
    </Fig>
  );
}

const pois = (l: number, k: number) => { let v = Math.exp(-l); for (let i = 1; i <= k; i++) v *= l / i; return v; };
/** Three rates. */
export const ThreeRates = () => (
  <Fig label="Three bar charts of the Poisson distribution. For a rate of 1, the bars are highest at 0 and 1 and fall quickly. For 3, the highest bars are at 2 and 3. For 8, the bars form a wide, almost symmetric hill around 8."
    note="With a small rate, zero is a frequent result, and the tail lies on the right. The larger the rate, the wider the hill, and the more it looks like a bell.">
    {[1, 3, 8].map((l) => { const s = plane([-0.7, 15.7], [0, l === 1 ? 0.38 : l === 3 ? 0.24 : 0.15], 18, 270, 10); return <Pane key={l} w={s.w} h={s.h + 24} name={`λ = ${l}`}>{range(0, 15, 15).map((k) => <Bar key={k} s={s} x={k} h={pois(l, k)} css={k === l ? "" : "soft"} />)}<Floor s={s} />{[0, 5, 10, 15].map((k) => <T key={k} at={[s.p([k, 0])[0], s.p([0, 0])[1] + 19]} soft>{k}</T>)}</Pane>; })}
  </Fig>
);

/** The rest of an exponential curve has the shape of the whole one. */
export function NoMemory() {
  const s = plane([0, 2], [0, 3.2], 145, 48, 12), f = (t: number) => 3 * Math.exp(-3 * t), at = 0.5;
  return (
    <Fig label="Two pictures. The density of the wait falls from 3 at 0 minutes. A line cuts it at half a minute. In the second picture, only the part to the right of the line is left. Divided by its area, it has the same shape as the whole curve, starting from the line."
      note="In the first picture, half a minute has passed without a guest. Only the filled part is still possible. The second picture stretches it until its area is 1 again: it is the old curve, starting now.">
      <Pane w={316} h={206} name="Before"><path className="fig-fill" d={under(s, f, at, 2)} /><path className="line" d={graph(s, f, 0, 2, 90)} /><Floor s={s} /><line className="lab-tangent ink" x1={s.p([at, 0])[0]} x2={s.p([at, 0])[0]} y1={s.p([0, 2.6])[1]} y2={s.p([0, 0])[1]} />{[0, 0.5, 1, 1.5, 2].map((v) => <T key={v} at={[s.p([v, 0])[0], 184]} soft>{v}</T>)}<T at={[s.p([2, 0])[0], 203]} to="end" soft>Minutes</T></Pane>
      <Pane w={316} h={206} name="After half a minute without a guest"><path className="fig-fill" d={under(s, (t) => f(t - at), at, 2)} /><path className="line" d={graph(s, (t) => f(t - at), at, 2, 90)} /><Floor s={s} /><line className="lab-tangent ink" x1={s.p([at, 0])[0]} x2={s.p([at, 0])[0]} y1={s.p([0, 3])[1]} y2={s.p([0, 0])[1]} />{[0, 0.5, 1, 1.5, 2].map((v) => <T key={v} at={[s.p([v, 0])[0], 184]} soft>{v}</T>)}<T at={[s.p([2, 0])[0], 203]} to="end" soft>Minutes</T></Pane>
    </Fig>
  );
}

/** Prior times likelihood: the posterior lies between them. */
export function BetweenTwo() {
  const s = plane([0, 1], [0, 4.2], 290, 40, 12), beta = (a: number, b: number) => { const k = (a + b - 1) * choose(a + b - 2, a - 1); return (x: number) => k * x ** (a - 1) * (1 - x) ** (b - 1); };
  return (
    <Fig label="Three curves over p from 0 to 1. The prior Beta(4, 4) has its top at 0.5. The likelihood of 9 yeses in 10 has its top at 0.9. The posterior, Beta(13, 5), lies between them and has its top at 0.75."
      note="**Orange** is the belief before, dashed is what the data alone says, and **blue** is the belief after. The top of the blue curve, the MAP estimate, lies between the two others, at 0.75.">
      <Pane w={330} h={226}><g transform="translate(8 14)"><path className="lab-tangent" d={graph(s, beta(4, 4), 0, 1, 90)} /><path className="lab-tangent ink" strokeDasharray="7 5" d={graph(s, (x) => beta(10, 2)(x) * 0.72, 0, 1, 90)} /><path className="line" d={graph(s, beta(13, 5), 0, 1, 90)} /><Floor s={s} />{[0, 0.5, 0.75, 0.9].map((v) => <T key={v} at={[s.p([v, 0])[0], 194]} soft>{v}</T>)}<T at={[s.p([0.36, 0])[0], s.p([0, 2.35])[1]]}>prior</T><T at={[s.p([0.66, 0])[0], s.p([0, 3.5])[1]]} to="end">posterior</T><T at={[s.p([0.98, 0])[0], s.p([0, 3.5])[1]]} to="end">data</T></g></Pane>
    </Fig>
  );
}

/** A state with its name, arrows between two states, and a loop back to itself. */
const State = ({ at: [x, y], n, r = 27, css = "" }: { at: V; n: string; r?: number; css?: string }) => <g><circle className={`fig-node ${css}`} cx={x} cy={y} r={r} /><T at={[x, y + 5]}>{n}</T></g>;
const Loop = ({ at: [x, y], n, r = 27, side = -1 }: { at: V; n: string; r?: number; side?: 1 | -1 }) => <g><path className="lab-way" fill="none" d={`M${x - 10} ${y + side * (r - 1)}C${x - 30} ${y + side * (r + 34)} ${x + 30} ${y + side * (r + 34)} ${x + 12} ${y + side * (r + 6)}`} /><path d={path([[x + 9, y + side * (r + 1)], [x + 9, y + side * (r + 12)], [x + 19, y + side * (r + 8)]], true)} fill="var(--soft)" /><T at={[x, y + side * (r + 34) + (side > 0 ? 8 : 2)]}>{n}</T></g>;
const Go = ({ from, to, n, off = 9, r = 27, gap = 13 }: { from: V; to: V; n: string; off?: number; r?: number; gap?: number }) => { const dx = to[0] - from[0], dy = to[1] - from[1], l = Math.hypot(dx, dy), u: V = [dx / l, dy / l], v: V = [u[1], -u[0]], a: V = [from[0] + u[0] * (r + 2) + v[0] * off, from[1] + u[1] * (r + 2) + v[1] * off], b: V = [to[0] - u[0] * (r + 3) + v[0] * off, to[1] - u[1] * (r + 3) + v[1] * off]; return <g><Arrow from={a} to={b} tone="ink" faint /><T at={[(a[0] + b[0]) / 2 + v[0] * gap, (a[1] + b[1]) / 2 + v[1] * gap + 5]}>{n}</T></g>; };
export const WeatherChain = () => (
  <Fig label="Two states, rainy and dry. From rainy, an arrow back to rainy with 0.6, and one to dry with 0.4. From dry, an arrow back to dry with 0.8, and one to rainy with 0.2."
    note="A circle is a kind of day, and an arrow leads to the next day. All arrows that leave one circle add up to 1.">
    <Pane w={330} h={168}><Loop at={[82, 96]} n="0.6" /><Loop at={[248, 96]} n="0.8" /><Go from={[82, 96]} to={[248, 96]} n="0.4" /><Go from={[248, 96]} to={[82, 96]} n="0.2" /><State at={[82, 96]} n="rainy" css="blue" /><State at={[248, 96]} n="dry" /></Pane>
  </Fig>
);

/** Many walks from one start, and how far they spread. */
export function ManyWalks() {
  const s = plane([0, 100], [-30, 30], 2.8, 3.4, 12), rnd = random(11).u, walks = Array.from({ length: 24 }, () => { let y = 0; return [[0, 0] as V, ...range(1, 100, 99).map((x): V => [x, (y += rnd() < 0.5 ? 1 : -1)])]; });
  const edge = (k: number) => path(range(0, 100, 60).map((x) => s.p([x, k * 2 * Math.sqrt(x)])));
  return (
    <Fig label="24 random walks of 100 steps that start at 0. They spread out, but more and more slowly. Two curves at plus and minus two times the root of the number of steps enclose almost all of them."
      note="Each thin line is one simulated walk, and two of them are drawn thicker. The orange curves are $\pm 2\sqrt{n}$. About 95% of all walks are between them at any time.">
      <Pane w={332} h={284}><g transform="translate(24 20)"><Scale s={s} xs={[0, 25, 50, 75, 100]} ys={[-20, 0, 20]} fy={(v) => (v < 0 ? `−${-v}` : `${v}`)} x="Steps" y="Place" />{walks.map((w, i) => <path key={i} className={i < 2 ? "line" : "lab-walk"} style={i < 2 ? { strokeWidth: 2 } : { opacity: 0.45, strokeWidth: 1 }} d={path(w.filter(([, y]) => Math.abs(y) <= 30).map((v) => s.p(v)))} />)}<path className="lab-tangent" d={edge(1)} /><path className="lab-tangent" d={edge(-1)} /></g></Pane>
    </Fig>
  );
}

const Ask = ({ label, children }: { label: string; children: ReactNode }) => <div className="fig-ask" role="img" aria-label={label}>{children}</div>;
/** pb-c2-tree */
export const OrderTree = () => <Ask label="A tree. Tea with 0.6, coffee with 0.4. After tea, cake with 0.2 and nothing with 0.8. After coffee, cake with 0.5 and nothing with 0.5."><Pane w={330} h={240}><Way from={[26, 120]} to={[105, 62]} n="0.6" at={0.42} /><Way from={[26, 120]} to={[103, 178]} n="0.4" at={0.56} /><Way from={[167, 62]} to={[246, 28]} n="0.2" at={0.44} /><Way from={[167, 62]} to={[246, 92]} n="0.8" at={0.56} /><Way from={[169, 178]} to={[246, 148]} n="0.5" at={0.44} /><Way from={[169, 178]} to={[246, 212]} n="0.5" at={0.56} /><Dot at={[26, 120]} /><Box at={[136, 62]} w={62} n="tea" css="blue" /><Box at={[136, 178]} w={66} n="coffee" css="blue" />{["cake", "nothing", "cake", "nothing"].map((n, i) => <Box key={i} at={[284, [28, 92, 148, 212][i]]} w={76} n={n} />)}</Pane></Ask>;
/** pb-c3-stairs */
export function Stairs() {
  const s = plane([-0.6, 4], [0, 1.1], 62, 165, 12), F = [0.1, 0.5, 0.9, 1];
  return <Ask label="The CDF of X as stairs. From 0 on it is 0.1 high, from 1 on 0.5, from 2 on 0.9, and from 3 on 1."><Pane w={340} h={258}><g transform="translate(30 20)"><Scale s={s} xs={[0, 1, 2, 3]} ys={[0, 0.1, 0.5, 0.9, 1]} fy={(v) => (v === 1 ? "" : String(v))} x="Cups" y="F(x)" /><T at={[s.p([-0.6, 0])[0] - 8, s.p([0, 1])[1] + 1]} to="end" soft>1</T>{F.map((h, i) => <g key={i}><path className="line" d={path([s.p([i, h]), s.p([i + 1, h])])} /><Dash from={s.p([i, i ? F[i - 1] : 0])} to={s.p([i, h])} /><Dot at={s.p([i, h])} tone="blue" r={5} /></g>)}</g></Pane></Ask>;
}
/** pb-c6-heat */
export function ChildrenMap() {
  const v = [[40, 5, 1], [10, 15, 4], [2, 8, 15]], u = 62;
  return <Ask label="A table of counts. For 0 cakes: 40, 5 and 1 guests with 0, 1 and 2 children. For 1 cake: 10, 15 and 4. For 2 cakes: 2, 8 and 15."><Pane w={286} h={264}>{v.map((r, y) => r.map((n, x) => <g key={`${x}${y}`}><rect className="fig-cell blue" style={{ opacity: 0.22 + n / 48 }} x={76 + x * u + 2} y={12 + (2 - y) * u + 2} width={u - 4} height={u - 4} rx={8} /><T at={[76 + (x + 0.5) * u, 12 + (2.5 - y) * u + 5]}>{n}</T></g>))}{[0, 1, 2].map((i) => <g key={i}><T at={[76 + (i + 0.5) * u, 218]} soft>{i}</T><T at={[66, 12 + (2.5 - i) * u + 5]} to="end" soft>{i}</T></g>)}<T at={[76 + 3 * u, 240]} to="end" soft>Children X</T><T at={[46, 12 + 1.5 * u + 5]} to="end" soft>Cakes</T></Pane></Ask>;
}
/** pb-c7-curve */
export function OneHill() {
  const s = plane([0, 1], [0, 1.1], 290, 160, 12), top = 0.4 ** 4 * 0.6 ** 6;
  return <Ask label="The likelihood as a curve over p from 0 to 1. It rises from 0, has its highest point above 0.4, and falls back to 0."><Pane w={330} h={244}><g transform="translate(8 12)"><g className="axis">{range(0, 1, 10).map((v) => <line key={v} x1={s.p([v, 0])[0]} x2={s.p([v, 0])[0]} y1={s.p([0, 1.1])[1]} y2={s.p([0, 0])[1]} />)}</g><path className="line" d={graph(s, (p) => (p ** 4 * (1 - p) ** 6) / top, 0, 1, 90)} /><Floor s={s} />{[0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => <T key={v} at={[s.p([v, 0])[0], 207]} soft>{v}</T>)}<T at={[s.p([1, 0])[0], 228]} to="end" soft>p</T><T at={[s.p([0, 0])[0], 4]} to="start" soft>Likelihood</T></g></Pane></Ask>;
}
/** pb-c8-code */
export const FiveCodes = () => <Ask label="A code tree. From the top, left leads to A and right leads on. Then left leads to B and right on, then left to C and right on, and at last left to D and right to E."><Pane w={330} h={252}>{([[0, "A"], [1, "B"], [2, "C"], [3, "D"]] as const).map(([i, n]) => { const x = 74 + i * 56, y = 18 + i * 52; return <g key={n}><line className="lab-way" x1={x} y1={y} x2={x - 38} y2={y + 48} /><line className="lab-way" x1={x} y1={y} x2={x + 56} y2={y + 52} /><T at={[x - 27, y + 22]}>0</T><T at={[x + 38, y + 24]}>1</T><circle className="fig-node" cx={x} cy={y} r={8} /><circle className="fig-node blue" cx={x - 40} cy={y + 52} r={16} /><T at={[x - 40, y + 57]}>{n}</T></g>; })}<circle className="fig-node blue" cx={298} cy={226} r={16} /><T at={[298, 231]}>E</T></Pane></Ask>;
/** pb-d3-diagram */
export const FestivalChain = () => <Ask label="Three places. From the gate: 0.4 to the stage, 0.3 to the food, 0.3 stays. From the stage: 0.2 to the gate, 0.5 to the food, and an unknown number stays. From the food: 0.1 to the gate, 0.3 to the stage, 0.6 stays."><Pane w={340} h={300}><Loop at={[66, 92]} n="0.3" /><Loop at={[274, 92]} n="?" /><Loop at={[170, 216]} n="0.6" side={1} /><Go from={[66, 92]} to={[274, 92]} n="0.4" /><Go from={[274, 92]} to={[66, 92]} n="0.2" /><Go from={[274, 92]} to={[170, 216]} n="0.5" gap={16} /><Go from={[170, 216]} to={[274, 92]} n="0.3" gap={16} /><Go from={[66, 92]} to={[170, 216]} n="0.3" gap={16} /><Go from={[170, 216]} to={[66, 92]} n="0.1" gap={16} /><State at={[66, 92]} n="gate" css="blue" /><State at={[274, 92]} n="stage" css="blue" /><State at={[170, 216]} n="food" css="blue" /></Pane></Ask>;
