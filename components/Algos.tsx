"use client";
import { Pick } from "./Pick";
import { useMemo, useState, type ReactNode } from "react";
import { logistic, missR, nearC, nearR, newC, newR, poly, rightC, seenC, seenR, svm, treeC, treeR } from "@/lib/algos";
import { curve, Plot } from "./Plot";

type Knob = { name: string; min: number; max: number; start: number; show?: (v: number) => string };
type Kind<T> = { name: string; how: string; good: string; bad: string; knob?: Knob; fit: (v: number) => T };

const regression: Kind<(x: number) => number>[] = [
  { name: "Linear", how: "Draws the straight line with the smallest squared misses.", good: "Fast, easy to explain, works with little data.", bad: "Can’t follow a bend, however much data you give it.", fit: () => poly(seenR, 1) },
  { name: "Polynomial", how: "Lets the line bend by adding powers of the input: x², x³ and so on.", good: "Follows smooth curves and is still simple to fit.", bad: "With too many bends it chases noise and goes wild at the edges.", knob: { name: "Bends allowed", min: 2, max: 10, start: 3, show: (v) => String(v - 1) }, fit: (v) => poly(seenR, v) },
  { name: "Decision tree", how: "Splits the data with yes or no questions, then predicts the average of each piece.", good: "Reads like a flowchart and copes with sudden jumps.", bad: "Predicts in steps, and deep trees memorize.", knob: { name: "Levels of questions", min: 1, max: 6, start: 2 }, fit: (v) => treeR(seenR, v) },
  { name: "Nearest neighbors", how: "Finds the most similar examples and averages their answers.", good: "Assumes nothing about the shape of the data.", bad: "Slow on large data, and useless far from any example.", knob: { name: "Neighbors to ask", min: 1, max: 20, start: 5 }, fit: (v) => nearR(seenR, v) },
];
const bends = [1, 3, 10, 30, 100, 400, 2000];
const classification: Kind<(x: number, y: number) => number>[] = [
  { name: "Logistic regression", how: "Finds one straight border and turns the distance from it into a probability.", good: "Fast, easy to explain, and says how sure it is.", bad: "One straight border isn’t enough when the kinds curl around each other.", fit: () => logistic(seenC) },
  { name: "Nearest neighbors", how: "Looks at the closest examples and lets them vote.", good: "Follows borders of any shape with no training.", bad: "Slow on large data. Asking too many neighbors blurs the border.", knob: { name: "Neighbors to ask", min: 1, max: 41, start: 5 }, fit: (v) => nearC(seenC, v) },
  { name: "Decision tree", how: "Asks yes or no questions about one input at a time.", good: "You can read exactly why it decided.", bad: "Its borders are made of straight steps, so a curve takes many questions.", knob: { name: "Levels of questions", min: 1, max: 6, start: 3 }, fit: (v) => treeC(seenC, v) },
  { name: "SVM", how: "A support vector machine looks for the border with the widest gap on both sides. Here it is allowed to curve.", good: "Strong on small and medium data with complex borders.", bad: "Needs careful settings. Too much freedom draws islands around single points.", knob: { name: "Freedom to curve", min: 0, max: 6, start: 2, show: (v) => `${v + 1} of 7` }, fit: (v) => svm(seenC, bends[v]) },
];

function Frame<T>({ kinds, plot, scores }: { kinds: Kind<T>[]; plot: (fit: T) => ReactNode; scores: (fit: T) => { seen: string; fresh: string; note: string } }) {
  const [at, setAt] = useState(0);
  const [knobs, setKnobs] = useState(kinds.map((k) => k.knob?.start ?? 0));
  const k = kinds[at], v = knobs[at], fit = useMemo(() => k.fit(v), [k, v]), sc = scores(fit);
  return (
    <figure className="panel small algos">
      <Pick label="Algorithm" items={kinds.map((q) => q.name)} at={at} onPick={setAt} />
      <div className="algo-body">
        <div>{plot(fit)}
          {k.knob ? <div className="slider">
            <label htmlFor={`knob-${kinds.length}-${kinds[0].name}`}>{k.knob.name} <strong>{(k.knob.show ?? String)(v)}</strong></label>
            <input id={`knob-${kinds.length}-${kinds[0].name}`} type="range" min={k.knob.min} max={k.knob.max} step={k.knob.max === 41 ? 2 : 1} value={v} onChange={(e) => setKnobs(knobs.map((o, i) => (i === at ? +e.target.value : o)))}
              style={{ "--fill": `${((v - k.knob.min) / (k.knob.max - k.knob.min)) * 100}%` } as React.CSSProperties} />
          </div> : <p className="no-knob">Nothing to adjust: this one has a single best answer.</p>}
        </div>
        <div className="algo-side">
          <p className="swap-in" key={k.name}>{k.how}</p>
          <dl className="swap-in" key={`${k.name}-dl`}><div><dt>Good at</dt><dd>{k.good}</dd></div><div><dt>Watch out</dt><dd>{k.bad}</dd></div></dl>
          <div className="score-pair" aria-live="polite"><div><strong>{sc.seen}</strong>on data it has seen</div><div><strong>{sc.fresh}</strong>on new data</div></div>
          <p className="hint">{sc.note}</p>
        </div>
      </div>
    </figure>
  );
}

export function RegressionAlgos() {
  return <Frame kinds={regression}
    scores={(f) => {
      const a = missR(f, seenR), b = missR(f, newR);
      return { seen: `$${a.toFixed(0)}k`, fresh: `$${b.toFixed(0)}k`, note: b > a * 1.65 ? "Much worse on new data: it has memorized. This is called overfitting." : a > 22 ? "Large misses on both: it is too simple for this data. This is called underfitting." : "Average miss. Similar numbers mean it learned the pattern, not the noise." };
    }}
    plot={(f) => <Plot label="Prices of land plots and the fitted model" height={350} x={[-0.02, 1.02]} y={[0, 400]} yt={[0, 100, 200, 300, 400]} xt={[0, 0.2, 0.4, 0.6, 0.8, 1]} fx={(v) => Math.round(500 + 2500 * v).toLocaleString("en-US")} xName="Size of plot, sq ft" yName="Price">
      {(s) => <>
        {seenR.map((p, i) => <line key={i} className="miss thin-miss" x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(f(p.x))} />)}
        <path className="line" clipPath={s.clip} d={curve(s, f, [0, 1], 240)} />
        {seenR.map((p, i) => <circle key={i} className="day" cx={s.x(p.x)} cy={s.y(p.y)} r={4.5} />)}
      </>}
    </Plot>} />;
}

const GX = 56, GY = 44;
export function ClassificationAlgos() {
  return <Frame kinds={classification}
    scores={(g) => {
      const a = rightC(g, seenC), b = rightC(g, newC);
      return { seen: `${Math.round(a * 100)}%`, fresh: `${Math.round(b * 100)}%`, note: a - b > 0.1 ? "Much worse on new data: it has memorized. This is called overfitting." : b < 0.92 ? "It misses part of the pattern on both. It is too simple for this data." : "Share sorted correctly. Similar numbers mean it learned the pattern, not the noise." };
    }}
    plot={(g) => <Plot label="Two kinds of point and the border the model draws" height={330} x={[-0.05, 1.05]} y={[0.05, 0.95]} left={4}>
      {(s) => {
        const cw = (s.r - s.l) / GX, ch = (s.b - s.t) / GY, px = (i: number) => s.l + i * cw, py = (j: number) => s.t + j * ch;
        const v = Array.from({ length: GY + 1 }, (_, j) => Array.from({ length: GX + 1 }, (_, i) => g(s.ix(px(i)), s.iy(py(j)))));
        // Each grid square adds the part of it where the score is above zero, so borders come out smooth.
        let d = "";
        for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
          const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], w = c.map(([x, y]) => v[y][x]), out: string[] = [];
          for (let k = 0; k < 4; k++) {
            const n = (k + 1) % 4;
            if (w[k] > 0) out.push(`${px(c[k][0]).toFixed(1)} ${py(c[k][1]).toFixed(1)}`);
            if (w[k] > 0 !== w[n] > 0) { const t = w[k] / (w[k] - w[n]); out.push(`${px(c[k][0] + (c[n][0] - c[k][0]) * t).toFixed(1)} ${py(c[k][1] + (c[n][1] - c[k][1]) * t).toFixed(1)}`); }
          }
          if (out.length) d += `M${out.join("L")}Z`;
        }
        return <>
          <clipPath id="map-edge"><rect x={s.l} y={s.t} width={s.r - s.l} height={s.b - s.t} rx={16} /></clipPath>
          <g clipPath="url(#map-edge)"><rect className="side-a" x={s.l} y={s.t} width={s.r - s.l} height={s.b - s.t} /><path className="side-b" d={d} /></g>
          <rect className="map-edge" x={s.l} y={s.t} width={s.r - s.l} height={s.b - s.t} rx={16} />
          {seenC.map((p, i) => <circle key={i} className={`fruit${p.k ? " ripe" : ""}${(g(p.x, p.y) > 0 ? 1 : 0) === p.k ? "" : " bad"}`} cx={s.x(p.x)} cy={s.y(p.y)} r={5} />)}
        </>;
      }}
    </Plot>} />;
}
