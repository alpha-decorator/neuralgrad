"use client";
import { useState } from "react";
import { dice, late, lateBy } from "@/lib/chance";
import { curve, Plot } from "../Plot";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const two = dice(2);
/** Find the narrowest stretch of sums that catches two thirds of all games. */
export function Window() {
  const [a, setA] = useState(2), [b, setB] = useState(12), p = two.filter((d) => d.sum >= a && d.sum <= b).reduce((s, d) => s + d.p, 0), n = Math.max(0, b - a + 1), [won, reset] = useWon(a === 5 && b === 9, true);
  return (
    <Play task="Find the smallest number of neighboring sums that together have a probability of at least 2 in 3." won={won} again={() => { setA(2); setB(12); reset(); }}
      tip={n === 0 ? "The first sum has to be the smaller one." : p < 2 / 3 - 1e-9 ? "Together, they are not enough yet." : "This is enough. Can you do it with fewer sums?"}
      win={<><strong>The five sums from 5 to 9 are enough: 24 of 36 outcomes.</strong> The six others share the remaining third. You added the bars, and that is all you ever do with a PMF.</>}
      live={[["Sums", n ? `${a} to ${b}` : "none"], ["How many", n], ["Together", `${Math.round(p * 36)}/36 ≈ ${num(p, 2)}`]]}>
      <Plot label={`The probabilities of the sums 2 to 12. The sums from ${a} to ${b} are marked.`} height={270} left={46} x={[1.3, 12.7]} y={[0, 6.6]} xt={[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]} yt={[0, 2, 4, 6]} fy={(v) => (v ? `${v}/36` : "0")} xName="Sum of the two dice" yName="Probability">
        {(s) => { const w = (s.x(1) - s.x(0)) * 0.78; return <>{two.map((d) => <g key={d.sum}><rect className={d.sum >= a && d.sum <= b ? "bar on" : "bar"} x={s.x(d.sum) - w / 2} width={w} y={s.y(d.p * 36)} height={s.y(0) - s.y(d.p * 36)} /></g>)}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>; }}
      </Plot>
      <div className="lab-controls"><Range name="From" value={a} min={2} max={12} onChange={setA} /><Range name="To" value={b} min={2} max={12} onChange={setB} /></div>
    </Play>
  );
}

const widths = [10, 5, 2, 1, 0.5, 0.1, 0];
/** Make the stretch around 10 minutes smaller and smaller. */
export function Shrink() {
  const [i, setI] = useState(0), w = widths[i], a = 10 - w / 2, b = 10 + w / 2, p = lateBy(b) - lateBy(a), [guess, setGuess] = useState<number | null>(null), [won, reset] = useWon(guess !== null && w === 0);
  return (
    <Play task={guess === null ? "How likely is it that the cart is exactly 10 minutes late, to the last fraction of a second? Type your guess in percent." : `You guessed ${num(guess, 1)}%. Now make the stretch around 10 minutes smaller and smaller.`} won={won} again={() => { setI(0); setGuess(null); reset(); }}
      tip={guess === null ? "The area is the probability of 5 to 15 minutes." : "Watch two numbers: the probability and the height of the curve at 10."}
      win={<><strong>A single moment has the probability 0.</strong> The curve is still 0.044 high at 10, but an area without width is 0. So ask for a stretch: “between 9 and 11 minutes” has about 9%.</>}
      live={[["Stretch", w ? `${num(a, 2)} to ${num(b, 2)} min` : "exactly 10 min"], ["Probability", `${num(p * 100, 2)}%`], ["Height at 10", num(late(10), 3)]]}>
      {guess === null && <Guess name="Exactly 10 minutes" unit="%" onSet={setGuess} />}
      <Plot label={`The density of the delay, a straight line that falls from 0.067 at 0 to 0 at 30 minutes. The area from ${num(a, 2)} to ${num(b, 2)} minutes is ${num(p, 3)}.`} height={270} left={50} x={[0, 30]} y={[0, 0.072]} xt={[0, 5, 10, 15, 20, 25, 30]} yt={[0, 0.02, 0.04, 0.06]} fy={(v) => (v ? v.toFixed(2) : "0")} xName="Minutes late" yName="Density, per minute">
        {(s) => <><path className="lab-area" d={`M${s.x(a)} ${s.y(0)}L${s.x(a)} ${s.y(late(a))}L${s.x(b)} ${s.y(late(b))}L${s.x(b)} ${s.y(0)}Z`} /><path className="line" d={curve(s, late, [0, 30])} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><line className="lab-drop" x1={s.x(10)} x2={s.x(10)} y1={s.y(late(10))} y2={s.y(0)} /><circle className="mark-line" cx={s.x(10)} cy={s.y(late(10))} r={6} /></>}
      </Plot>
      <div className="lab-controls one"><Range name="Width of the stretch" shown={w === 1 ? "1 minute" : `${w} minutes`} value={i} min={0} max={6} disabled={guess === null} onChange={setI} /></div>
    </Play>
  );
}

/** One slider, two pictures: the area under the density is the height of the CDF. */
export function WaitFor() {
  const [t, setT] = useState(6), [guess, setGuess] = useState<number | null>(null), F = lateBy(t), [won, reset] = useWon(guess !== null && t === 24, true);
  return (
    <Play task={guess === null ? "After how many minutes has the cart arrived with a probability of 96%? Type your guess." : `You guessed ${num(guess, 0)} minutes. Now find the time at which F reaches 0.96.`} won={won} again={() => { setT(6); setGuess(null); reset(); }}
      tip={guess === null ? "It is never more than 30 minutes late, and early is more likely." : "The area in the first picture is the height in the second one."}
      win={<><strong>After 24 minutes, the cart is there with 96%.</strong> Half of the probability is used up after 9 minutes already. The rest takes long, because the density is low there.</>}
      live={[["Time t", `${t} min`], ["Area up to t", num(F, 2)], ["F(t)", num(F, 2)]]}>
      {guess === null && <Guess name="After" unit="minutes" onSet={setGuess} />}
      <div className="lab-two even">
        <Plot label={`The density of the delay. The area up to ${t} minutes is ${num(F, 2)}.`} height={230} left={46} x={[0, 30]} y={[0, 0.072]} xt={[0, 10, 20, 30]} yt={[0, 0.03, 0.06]} fy={(v) => (v ? v.toFixed(2) : "0")} xName="Minutes late" yName="Density f">
          {(s) => <><path className="lab-area" d={`M${s.x(0)} ${s.y(0)}L${s.x(0)} ${s.y(late(0))}L${s.x(t)} ${s.y(late(t))}L${s.x(t)} ${s.y(0)}Z`} /><path className="line" d={curve(s, late, [0, 30])} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><circle className="mark-line" cx={s.x(t)} cy={s.y(late(t))} r={6} /></>}
        </Plot>
        <Plot label={`The CDF of the delay. At ${t} minutes, it is ${num(F, 2)} high.`} height={230} left={46} x={[0, 30]} y={[0, 1.04]} xt={[0, 10, 20, 30]} yt={[0, 0.5, 1]} fy={(v) => String(v)} xName="Minutes late" yName="CDF F">
          {(s) => <><path className="line" d={curve(s, lateBy, [0, 30])} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><path className="lab-drop" fill="none" d={`M${s.x(t)} ${s.y(0)}L${s.x(t)} ${s.y(F)}L${s.l} ${s.y(F)}`} /><circle className="mark-line" cx={s.x(t)} cy={s.y(F)} r={6} /></>}
        </Plot>
      </div>
      <div className="lab-controls one"><Range name="Time t" shown={`${t} minutes`} value={t} min={0} max={30} disabled={guess === null} onChange={setT} /></div>
    </Play>
  );
}
