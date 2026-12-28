"use client";
import { useState } from "react";
import { buys } from "@/lib/sample";
import { Plot } from "../Plot";
import { count, Guess, Play, useWon } from "../math/kit";
import { num } from "../algebra/kit";

type Way = [number, number][];
/** Two surveys run side by side: one at the stand, one with drawn names. Both get steady, but only one gets right. */
export function TwoSurveys() {
  const start = { n: 0, stand: 0, lot: 0, a: [] as Way, b: [] as Way };
  const [run, setRun] = useState(start), [guess, setGuess] = useState<number | null>(null), { n, stand, lot, a, b } = run, [won, reset] = useWon(n >= 2000);
  const ask = (k: number) => { let m = n, x = stand, y = lot; const u = [...a], v = [...b]; for (let i = 0; i < k; i++) { m++; if (Math.random() < buys.stand) x++; if (Math.random() < buys.town) y++; if (m <= 40 || m % Math.ceil(m / 40) === 0) { u.push([m, x / m]); v.push([m, y / m]); } } setRun({ n: m, stand: x, lot: y, a: u, b: v }); };
  const lx = (v: number) => Math.log10(v), pc = (v: number) => (n ? `${num((v / n) * 100, 1)}%` : "–");
  return (
    <Play task={guess === null ? "Esha asks more and more people at the stand. In the whole town, 30% would buy. Which percentage will Esha end up with? Type your guess." : `You guessed ${num(guess, 0)}%. Ask at least 2,000 people in both surveys.`} won={won} again={() => { setRun(start); setGuess(null); reset(); }}
      tip={guess === null ? "At the stand, most people already like the tea." : n === 0 ? "Each button asks the same number of people in both surveys." : n < 100 ? "With few people, both lines jump." : "Both lines get calmer. Where do they go?"}
      win={<><strong>Both surveys got steady, but only one got right.</strong> At the stand, the share settles near 60%, and with drawn names near 30%. More people repaired the jumping. They didn’t repair the choice.</>}
      live={[["Asked in each", count(n)], ["At the stand", pc(stand)], ["Drawn by lot", pc(lot)]]}>
      {guess === null && <Guess name="At the stand" unit="%" onSet={setGuess} />}
      <Plot label={`The share of buyers in two surveys after ${count(n)} answers each. At the stand: ${pc(stand)}. Drawn by lot: ${pc(lot)}. The truth is 30%.`} height={290} left={46} x={[0, 3.7]} y={[0, 1]} xt={[0, 1, 2, 3]} fx={(v) => count(10 ** v)} yt={[0, 0.25, 0.5, 0.75, 1]} fy={(v) => `${v * 100}%`} xName="People asked" yName="Would buy">
        {(s) => { const line = (w: Way) => w.map(([m, v], i) => `${i ? "L" : "M"}${Math.min(s.r, s.x(lx(m))).toFixed(1)} ${s.y(v).toFixed(1)}`).join(""), end = (w: Way) => w[w.length - 1]; return <>
          <line className="lab-tangent good" strokeDasharray="7 5" x1={s.l} x2={s.r} y1={s.y(0.3)} y2={s.y(0.3)} /><text className="lab-label" x={s.r} y={s.y(0.3) + 20} textAnchor="end">whole town</text>
          {a.length > 1 && <><path className="lab-tangent" d={line(a)} /><path className="line" d={line(b)} /></>}
          {a.length > 0 && <><circle className="mark-far" cx={Math.min(s.r, s.x(lx(end(a)[0])))} cy={s.y(end(a)[1])} r={6} /><circle className="mark-line" cx={Math.min(s.r, s.x(lx(end(b)[0])))} cy={s.y(end(b)[1])} r={6} /></>}</>; }}
      </Plot>
      <p className="lab-key"><span><i className="over" />At the stand</span><span><i className="on" />Drawn by lot</span></p>
      <div className="lab-choice"><button className="btn quiet" disabled={guess === null || n >= 5000} onClick={() => ask(10)}>Ask 10 more</button><button className="btn quiet" disabled={guess === null || n >= 5000} onClick={() => ask(500)}>Ask 500 more</button></div>
    </Play>
  );
}
