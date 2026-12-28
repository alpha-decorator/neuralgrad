"use client";
import { useState } from "react";
import { bell } from "@/lib/chance";
import { clamp, curve, Handle, Plot } from "../Plot";
import { Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const L = (p: number) => p ** 7 * (1 - p) ** 3 * 1000;
/** Seven of ten liked the tea. Which p makes this least surprising? */
export function BestP() {
  const [p, setP] = useState(0.4), [seen, setSeen] = useState([0.4, 0.4]), [won, reset] = useWon(Math.abs(p - 0.7) < 0.001, true);
  const go = (v: number) => { const q = clamp(Math.round(v * 100) / 100, 0.02, 0.98); setP(q); setSeen(([a, b]) => [Math.min(a, q), Math.max(b, q)]); };
  return (
    <Play task="Seven of ten people liked the tea. Drag the point, and find the p that explains this result best." won={won} again={() => { setP(0.4); setSeen([0.4, 0.4]); reset(); }}
      tip={L(p) < 1.2 ? "With this p, such a result would be very rare. Go on looking." : "The curve appears where you have been. Where is its top?"}
      win={<><strong>The top is at p = 0.7, the share that you saw.</strong> Look at the height too: 0.0022. Even the best p makes this row of answers rare. What counts is only that all the others make it even rarer.</>}
      live={[["p", num(p, 2)], ["Likelihood L(p)", (L(p) / 1000).toFixed(5)], ["Compared with the best", `${num((L(p) / L(0.7)) * 100, 0)}%`]]}>
      <Plot label={`The likelihood as a curve over p, drawn from ${num(seen[0], 2)} to ${num(seen[1], 2)}. At p = ${num(p, 2)} it is ${(L(p) / 1000).toFixed(5)}.`} height={270} left={56} x={[0, 1]} y={[0, 2.4]} xt={[0, 0.2, 0.4, 0.6, 0.8, 1]} yt={[0, 1, 2]} fy={(v) => (v ? `0.00${v}` : "0")} xName="p, the chance that a guest likes the tea" yName="Likelihood">
        {(s) => <><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} />{seen[1] > seen[0] && <path className="line" d={curve(s, L, [seen[0], seen[1]])} />}<line className="lab-drop" x1={s.x(p)} x2={s.x(p)} y1={s.y(L(p))} y2={s.y(0)} />
          <Handle cx={s.x(p)} cy={s.y(L(p))} label="p" value={p} min={0.02} max={0.98} text={`p ${num(p, 2)}, likelihood ${(L(p) / 1000).toFixed(5)}`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(p + (dx + dy) / 100)} /></>}
      </Plot>
      <div className="lab-choice"><button className="btn quiet" onClick={() => go(p - 0.01)}>0.01 less</button><button className="btn quiet" onClick={() => go(p + 0.01)}>0.01 more</button></div>
    </Play>
  );
}

const cups = [46, 50, 52, 54, 58];
/** Put a bell over five evenings. */
export function FitBell() {
  const [m, setM] = useState(56), [sd, setSd] = useState(8), ll = cups.reduce((a, x) => a + Math.log(bell(x, m, sd)), 0), [won, reset] = useWon(m === 52 && sd === 4, true);
  return (
    <Play task="Five evenings brought 46, 50, 52, 54 and 58 cups. Set the middle and the width of the bell, so that the log-likelihood is as large as possible." won={won} again={() => { setM(56); setSd(8); reset(); }}
      tip={m !== 52 ? "Each vertical line is a density. Move the bell so that the five lines get longer together." : sd > 4 ? "The middle is right. The bell is too wide, so it is low everywhere." : "The middle is right. The bell is too narrow, and the outer evenings are almost impossible."}
      win={<><strong>The best bell has μ = 52 and σ = 4.</strong> 52 is the mean of the five evenings, and 4² = 16 the mean squared distance from it. Your search has found the formulas.</>}
      live={[["μ", m], ["σ", sd], ["Log-likelihood", num(ll, 2)]]}>
      <Plot label={`A normal curve with mean ${m} and standard deviation ${sd} over five values.`} height={270} left={16} x={[36, 68]} y={[0, 0.21]} xt={[36, 40, 44, 48, 52, 56, 60, 64, 68]} xName="Cups">
        {(s) => <><path className="line" d={curve(s, (x) => bell(x, m, sd), [36, 68], 120)} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} />{cups.map((x) => <g key={x}><line className="lab-tangent" x1={s.x(x)} x2={s.x(x)} y1={s.y(0)} y2={s.y(bell(x, m, sd))} /><circle className="mark-data" cx={s.x(x)} cy={s.y(0)} r={6} /></g>)}</>}
      </Plot>
      <div className="lab-controls"><Range name="Middle μ" shown={`${m} cups`} value={m} min={44} max={60} onChange={setM} /><Range name="Width σ" shown={`${sd} cups`} value={sd} min={2} max={10} onChange={setSd} /></div>
    </Play>
  );
}
