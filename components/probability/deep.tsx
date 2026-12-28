"use client";
import { useState } from "react";
import { Plot, type Scale } from "../Plot";
import { Guess, Play, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const lg = (n: number) => { let s = 0; for (let i = 2; i < n; i++) s += Math.log(i); return s; };
/** The density of a Beta distribution with whole parameters. */
const beta = (x: number, a: number, b: number) => Math.exp(lg(a + b) - lg(a) - lg(b) + (a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x));
const draw = (s: Scale, a: number, b: number) => Array.from({ length: 199 }, (_, i) => (i + 1) / 200).map((x, i) => `${i ? "L" : "M"}${s.x(x).toFixed(1)} ${s.y(beta(x, a, b)).toFixed(1)}`).join("");
/** Esha knows nothing, Dev is a pessimist. The same guests convince both of them. */
export function TwoBeliefs() {
  const [n, setN] = useState(0), [guess, setGuess] = useState<number | null>(null), e = [1 + 7 * n, 1 + 3 * n], d = [2 + 7 * n, 8 + 3 * n], me = e[0] / (e[0] + e[1]), md = d[0] / (d[0] + d[1]), [won, reset] = useWon(me - md < 0.05);
  return (
    <Play task={guess === null ? "Esha believes nothing in particular. Dev is sure that hardly anybody likes the tea. Of every ten guests, seven like it. After how many guests are their two estimates less than 0.05 apart? Type your guess." : `You guessed ${num(guess, 0)} guests. Now let them taste, ten at a time.`} won={won} again={() => { setN(0); setGuess(null); reset(); }}
      tip={n === 0 ? "Esha starts with Beta(1, 1), Dev with Beta(2, 8)." : "Both curves move toward 0.7 and become narrower."}
      win={<><strong>After 90 guests, both say about the same.</strong> They saw the same data, and the data has outvoted their first beliefs. With ten guests, they would still have argued.</>}
      live={[["Guests", 10 * n], ["Esha’s mean", num(me, 2)], ["Dev’s mean", num(md, 2)], ["Apart", (me - md).toFixed(3)]]}>
      {guess === null && <Guess name="After" unit="guests" onSet={setGuess} />}
      <Plot label={`Two curves over p. After ${10 * n} guests, Esha’s has its mean at ${num(me, 2)} and Dev’s at ${num(md, 2)}.`} height={270} left={16} x={[0, 1]} y={[0, n < 2 ? 4.5 : n < 6 ? 7 : 10.5]} xt={[0, 0.2, 0.4, 0.6, 0.8, 1]} xName="p, the chance that a guest likes the tea">
        {(s) => <><path className="line" d={draw(s, e[0], e[1])} /><path className="lab-tangent" d={draw(s, d[0], d[1])} strokeDasharray="8 5" /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>}
      </Plot>
      <p className="lab-key"><span><i className="on" />Esha</span><span><i className="hollow" />Dev, dashed</span></p>
      <div className="lab-choice"><button className="btn quiet" disabled={guess === null || n >= 12} onClick={() => setN(n + 1)}>Ten more guests</button></div>
    </Play>
  );
}

/** Two starts, one end. */
export function Forget() {
  const [n, setN] = useState(0), [guess, setGuess] = useState<number | null>(null), at = (r0: number, k: number) => 1 / 3 + (r0 - 1 / 3) * 0.4 ** k, a = at(1, n), b = at(0, n), [won, reset] = useWon(a - b < 0.01);
  return (
    <Play task={guess === null ? "After how many days does it hardly matter whether it rains today? “Hardly” means that the two forecasts differ by less than 1%. Type your guess." : `You guessed ${num(guess, 0)} days. Now go forward, day by day.`} won={won} again={() => { setN(0); setGuess(null); reset(); }}
      tip={n === 0 ? "One forecast starts with rain, the other with a dry day." : "With each day, the difference shrinks to 40% of what it was."}
      win={<><strong>After 6 days, the two forecasts are 33.6% and 33.2%.</strong> The chain has forgotten its start. One third is also the share of the rainy days in the season: 30 of 90.</>}
      live={[["Days ahead", n], ["Rain, if it rains today", `${num(a * 100, 1)}%`], ["Rain, if it is dry today", `${num(b * 100, 1)}%`]]}>
      {guess === null && <Guess name="After" unit="days" onSet={setGuess} />}
      <Plot label={`Two lines over the days. After ${n} days, the chance of rain is ${num(a * 100, 1)}% for one and ${num(b * 100, 1)}% for the other.`} height={270} left={48} x={[0, 8]} y={[0, 1]} xt={[0, 1, 2, 3, 4, 5, 6, 7, 8]} yt={[0, 0.5, 1]} fy={(v) => `${v * 100}%`} xName="Days ahead" yName="Chance of rain">
        {(s) => <><line className="lab-drop" x1={s.l} x2={s.r} y1={s.y(1 / 3)} y2={s.y(1 / 3)} />{[1, 0].map((r) => <g key={r}><path className={r ? "line" : "lab-tangent"} d={Array.from({ length: n + 1 }, (_, k) => `${k ? "L" : "M"}${s.x(k)} ${s.y(at(r, k))}`).join("")} />{Array.from({ length: n + 1 }, (_, k) => <circle key={k} className={r ? "mark-line" : "mark-error"} cx={s.x(k)} cy={s.y(at(r, k))} r={5} />)}</g>)}</>}
      </Plot>
      <p className="lab-key"><span><i className="on" />Rain today</span><span><i className="over" />Dry today</span></p>
      <div className="lab-choice"><button className="btn quiet" disabled={guess === null || n >= 8} onClick={() => setN(n + 1)}>One day ahead</button></div>
    </Play>
  );
}
