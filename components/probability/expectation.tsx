"use client";
import { useState } from "react";
import { dice } from "@/lib/chance";
import { Plot } from "../Plot";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const all = Array.from({ length: 16 }, (_, i) => dice(i + 1));
/** The average of n dice: how many dice make the spread half as large? */
export function Averages() {
  const [n, setN] = useState(1), [guess, setGuess] = useState<number | null>(null), d = all[n - 1], sd = Math.sqrt(35 / 12 / n), top = Math.max(...d.map((v) => v.p * n)) * 1.1, [won, reset] = useWon(guess !== null && n === 4, true);
  return (
    <Play task={guess === null ? "You roll several dice and take their average. How many dice make the spread half as large as with one? Type your guess." : `You guessed ${num(guess, 0)}. Now find the number of dice at which σ is half of 1.71.`} won={won} again={() => { setN(1); setGuess(null); reset(); }}
      tip={guess === null ? "With one die, all averages from 1 to 6 are equally likely." : n < 4 ? "The averages move closer to 3.5, but σ is still too large." : n === 4 ? "Hold it there for a moment." : "σ is smaller than half already. Go back a little."}
      win={<><strong>Four dice halve the spread, and 16 make it a quarter.</strong> The root of 4 is 2, and the root of 16 is 4. The middle stays at 3.5 all the time. Go on to 16 and look at the shape as well: you will meet it again.</>}
      live={[["Dice", n], ["Expected average", "3.5"], ["σ of the average", num(sd, 2)]]}>
      {guess === null && <Guess name="It takes" unit="dice" onSet={setGuess} />}
      <Plot label={`The distribution of the average of ${n} dice. Its standard deviation is ${num(sd, 2)}.`} height={270} left={14} x={[0.4, 6.6]} y={[0, top]} xt={[1, 2, 3, 4, 5, 6]} xName="Average of the dice">
        {(s) => { const w = Math.max(1.2, ((s.x(1) - s.x(0)) / n) * 0.8); return <>{d.map((v) => <rect key={v.sum} className={Math.abs(v.sum / n - 3.5) <= sd ? "bar on" : "bar calm"} x={s.x(v.sum / n) - w / 2} width={w} y={s.y(v.p * n)} height={s.y(0) - s.y(v.p * n)} />)}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>; }}
      </Plot>
      <p className="lab-key"><span><i className="on" />Within one σ of 3.5</span><span><i className="calm" />Farther away</span></p>
      <div className="lab-controls one"><Range name="Number of dice" shown={`${n}`} value={n} min={1} max={16} disabled={guess === null} onChange={setN} /></div>
    </Play>
  );
}
