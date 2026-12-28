"use client";
import { useState } from "react";
import { bell, binomial, phi } from "@/lib/chance";
import { clamp, curve, Handle, Plot } from "../Plot";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";
import { OneCup } from "../statistics/kit";

/** Ten tables, and groups that come with 80%. How many reservations are safe? */
export function Overbook() {
  const [n, setN] = useState(10), [guess, setGuess] = useState<number | null>(null), ps = Array.from({ length: 16 }, (_, k) => (k <= n ? binomial(n, 0.8, k) : 0)), risk = ps.slice(11).reduce((a, b) => a + b, 0), [won, reset] = useWon(guess !== null && n === 11, true);
  return (
    <Play task={guess === null ? "There are 10 tables, and each group shows up with 80%. How many reservations can the owner take, if the risk of too many groups has to stay below 10%? Type your guess." : `You guessed ${num(guess, 0)}. Now find the largest number of reservations with a risk below 10%.`} won={won} again={() => { setN(10); setGuess(null); reset(); }}
      tip={guess === null ? "The bars show how many groups come if there are 10 reservations." : risk > 0.1 ? "Too risky. The orange bars are evenings with more groups than tables." : "The risk is low enough. Can you take one more?"}
      win={<><strong>11 reservations are safe enough: the risk is 8.6%.</strong> With 12, it jumps to 27.5%, although even then you expect only 9.6 groups. The average alone would have fooled you.</>}
      live={[["Reservations", n], ["Expected groups", num(n * 0.8, 1)], ["More than 10 come", `${num(risk * 100, 1)}%`]]}>
      {guess === null && <Guess name="Reservations" onSet={setGuess} />}
      <Plot label={`The probabilities for the number of groups that come if there are ${n} reservations. More than 10 come with ${num(risk * 100, 1)}%.`} height={270} left={46} x={[2.4, 15.6]} y={[0, 0.34]} xt={[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]} yt={[0, 0.1, 0.2, 0.3]} fy={(v) => `${Math.round(v * 100)}%`} xName="Groups that come" yName="Probability">
        {(s) => { const w = (s.x(1) - s.x(0)) * 0.78; return <>{ps.map((p, k) => k > 2 && p > 0 && <rect key={k} className={k > 10 ? "bar over" : "bar on"} x={s.x(k) - w / 2} width={w} y={s.y(p)} height={s.y(0) - s.y(p)} />)}<line className="lab-tangent ink" strokeDasharray="6 5" x1={s.x(10.5)} x2={s.x(10.5)} y1={s.t} y2={s.y(0)} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>; }}
      </Plot>
      <p className="lab-key"><span><i className="on" />Everybody gets a table</span><span><i className="over" />Too many groups</span></p>
      <div className="lab-controls one"><Range name="Reservations" shown={`${n}`} value={n} min={8} max={15} disabled={guess === null} onChange={setN} /></div>
    </Play>
  );
}

/** Milk for a dry day: the area on the right is the risk. */
export function MilkBell() {
  const [c, setC] = useState(52), [guess, setGuess] = useState<number | null>(null), z = (c - 52) / 5, risk = 1 - phi(z), [won, reset] = useWon(guess !== null && c === 62, true);
  const go = (v: number) => { if (guess !== null) setC(clamp(Math.round(v), 38, 68)); };
  return (
    <Play task={guess === null ? "For how many cups does Dev need milk, so that it runs out on fewer than 2.5% of the dry days? Type your guess." : `You guessed ${num(guess, 0)} cups. Now find the smallest number with a risk below 2.5%.`} won={won} again={() => { setC(52); setGuess(null); reset(); }}
      tip={guess === null ? "On average, 52 cups are sold, with a σ of 5." : risk >= 0.025 ? "The orange area is still too large." : c > 62 ? "Safe, but more milk than needed." : "Hold it there for a moment."}
      win={<><strong>Milk for 62 cups is enough on almost 98% of the dry days.</strong> That is 2σ above the mean. You know this number from the 68–95–99.7 rule: 5% lie outside of 2σ, half of them on each side.</>}
      live={[["Milk for", `${c} cups`], ["z", num(z, 1)], ["It runs out", `${num(risk * 100, 1)}%`]]}>
      {guess === null && <Guess name="Milk for" unit="cups" onSet={setGuess} />}
      <Plot label={`A normal distribution with mean 52 and standard deviation 5. The area above ${c} cups is ${num(risk * 100, 1)}%.`} height={260} left={16} x={[35, 69]} y={[0, 0.1]} xt={[37, 42, 47, 52, 57, 62, 67]} xName="Cups on a dry day">
        {(s) => { const f = (x: number) => bell(x, 52, 5), top = s.y(0.094), area = (a: number, b: number) => `M${s.x(a)} ${s.y(0)}${curve(s, f, [a, b]).replace("M", "L")}L${s.x(b)} ${s.y(0)}Z`; return <>
          <path className="lab-area" d={area(35, c)} /><path className="lab-area minus" d={area(c, 69)} /><path className="line" d={curve(s, f, [35, 69], 90)} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} />
          <line className="lab-tangent ink" x1={s.x(c)} x2={s.x(c)} y1={top} y2={s.y(0)} /><Handle cx={s.x(c)} cy={top} tone="data" label="Milk" value={c} min={38} max={68} text={`Milk for ${c} cups, it runs out on ${num(risk * 100, 1)}% of the days`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(c + dx + dy)} />
        </>; }}
      </Plot>
      <OneCup off={guess === null} onStep={(d) => go(c + d)} />
    </Play>
  );
}
