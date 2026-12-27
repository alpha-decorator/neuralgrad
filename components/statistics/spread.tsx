"use client";
import { useState } from "react";
import { mean, sd, variance } from "@/lib/season";
import { clamp, Handle, Plot } from "../Plot";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";
import { OneCup } from "./kit";

const calm = [47, 49, 50, 51];
/** Each day carries the square of its distance to the mean. One day moves away, and its square swallows the others. */
export function FarDay() {
  const [v, setV] = useState(53), [guess, setGuess] = useState<number | null>(null), all = [...calm, v], m = mean(all), far = (v - m) ** 2, total = variance(all) * 5, [won, reset] = useWon(guess !== null && v >= 60, true);
  const go = (x: number) => { if (guess !== null) setV(clamp(Math.round(x), 51, 62)); };
  return (
    <Play task={guess === null ? "The variance is 4. At how many cups on the busiest day would it be 5 times as large, at least 20?" : `You guessed ${num(guess, 0)}. Drag the busiest day until the variance is at least 20.`} won={won} again={() => { setV(53); setGuess(null); reset(); }}
      tip={guess === null ? "The busiest day has 53 cups now. The other four stay as they are." : "Each square stands on the distance between a day and the mean."}
      win={<><strong>From 60 cups on, the variance is above 20.</strong> Only one day has moved, by 7 cups. At 60, its square alone brings 74 of the 101 in the sum of squares, and the other four days share the rest.</>}
      live={[["Busiest day", `${v} cups`], ["Mean", num(m, 1)], ["Its square", num(far, 1)], ["Sum of squares", num(total, 1)], ["Variance", num(total / 5, 1)]]}>
      {guess === null && <Guess name="Busiest day" unit="cups" onSet={setGuess} />}
      <div className="plane" style={{ maxWidth: 560 }}><Plot label="Five days on a scale of cups, each with the square of its distance to the mean" height={336} left={12} x={[45, 65]} y={[0, 1]} xt={[45, 50, 55, 60, 65]} xName="Cups">
        {(s) => { const y = s.b - 26, u = s.x(1) - s.x(0); return <>
          {all.map((d, i) => { const a = Math.abs(d - m) * u; return <rect key={i} className={i === 4 ? "lab-area minus" : "lab-area"} x={Math.min(s.x(d), s.x(m))} y={y - a} width={a} height={a} />; })}
          <line className="floor" x1={s.l} x2={s.r} y1={y} y2={y} /><line className="guide" x1={s.x(m)} x2={s.x(m)} y1={y - 150} y2={y + 14} /><text className="lab-label" x={s.x(m)} y={y - 158} textAnchor="end">mean</text>
          {calm.map((d) => <circle key={d} className="mark-data" cx={s.x(d)} cy={y} r={6} />)}
          <Handle cx={s.x(v)} cy={y} tone="error" label="Busiest day" value={v} min={51} max={62} text={`${v} cups, variance ${num(total / 5, 1)}`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(v + dx + dy)} />
        </>; }}
      </Plot></div>
    </Play>
  );
}

const park = [35, 45, 50, 55, 65];
/** The dots stay where they are. Only the ruler below them gets other numbers. */
export function Ruler() {
  const [c, setC] = useState(0), [d, setD] = useState(1), z = park.map((v) => (v - c) / d), show = (v: number) => num((v - c) / d, 1), [won, reset] = useWon(c === 50 && d === 10, true);
  return (
    <Play task="Choose what is taken away and what you divide by, so that the mean becomes 0 and the standard deviation 1." won={won} again={() => { setC(0); setD(1); reset(); }}
      tip={c !== 50 ? "First take something away, until the mean is 0." : d < 10 ? "The mean is 0. The standard deviation is still too large." : d > 10 ? "Now the standard deviation is too small." : ""}
      win={<><strong>Take the mean away, 50, and divide by the standard deviation, 10.</strong> The dots have never moved. Only the numbers on the ruler are different, so the shape is still the same.</>}
      live={[["Mean", num(mean(z))], ["Standard deviation", num(sd(z))]]}>
      <Plot label="The five days of the Park above a ruler with changing numbers" height={150} left={26} x={[28, 72]} y={[0, 1]}>
        {(s) => { const y = 92; return <>
          <line className="floor" x1={s.l} x2={s.r} y1={y} y2={y} />
          {[30, 40, 50, 60, 70].map((v) => <g key={v}><line className="lab-way" x1={s.x(v)} x2={s.x(v)} y1={y} y2={y + 9} /><text className="lab-label" x={s.x(v)} y={y + 30} textAnchor="middle">{show(v)}</text></g>)}
          {park.map((v) => <circle key={v} className="mark-data" cx={s.x(v)} cy={y - 16} r={8} />)}
          <text className="lab-small" x={s.l} y={y - 58}>Days of the Park</text>
        </>; }}
      </Plot>
      <div className="lab-controls"><Range name="Take away" value={c} min={0} max={70} step={5} onChange={setC} /><Range name="Divide by" value={d} min={1} max={20} onChange={setD} /></div>
    </Play>
  );
}

const usual = [42, 45, 48, 50, 52, 55, 56, 57];
/** The box stays while one day moves. Beyond 1.5 times its length, the day becomes a single dot. */
export function Fence() {
  const [v, setV] = useState(135), [guess, setGuess] = useState<number | null>(null), out = v > 68, [won, reset] = useWon(guess !== null && v === 68, true);
  const go = (x: number) => { if (guess !== null) setV(clamp(Math.round(x), 57, 138)); };
  return (
    <Play task={guess === null ? "Work out the upper fence: up to how many cups is the busiest day still usual?" : `You wrote ${num(guess, 1)}. Now drag the busiest day to the last place at which it is still usual.`} won={won} again={() => { setV(135); setGuess(null); reset(); }}
      tip={guess === null ? "The IQR is 56 − 48. How much is 1.5 times this?" : out ? "Outside. The program draws it as a single dot." : "Usual. The whisker reaches to this day. Can it go further out?"}
      win={<><strong>The fence stands at 56 + 1.5 · 8 = 68.</strong> At 68, the whisker still reaches the day. With one cup more, it becomes a single dot. The box itself has never moved.</>}
      live={[["Busiest day", `${v} cups`], ["Above the box by", `${v - 56} cups`], ["In lengths of the box", num((v - 56) / 8, 2)], ["It is", out ? "an outlier" : "usual"]]}>
      {guess === null && <Guess name="Upper fence" unit="cups" onSet={setGuess} />}
      <Plot label="Box plot of nine days, with one day that you can move" height={180} left={16} x={[36, 142]} y={[0, 1]} xt={[40, 60, 80, 100, 120, 140]} xName="Cups">
        {(s) => { const y = 74, h = 25; return <>
          <line className="lab-way" x1={s.x(42)} x2={s.x(48)} y1={y} y2={y} /><line className="lab-way" x1={s.x(56)} x2={s.x(out ? 57 : v)} y1={y} y2={y} />
          <rect className="fig-box blue" x={s.x(48)} width={s.x(56) - s.x(48)} y={y - h} height={2 * h} rx={3} /><line className="line" x1={s.x(52)} x2={s.x(52)} y1={y - h} y2={y + h} />
          {usual.map((d) => <circle key={d} className="lab-was" cx={s.x(d)} cy={y + h + 13} r={3.5} />)}
          {won && <><line className="guide" x1={s.x(68)} x2={s.x(68)} y1={y - h - 10} y2={y + h + 10} /><text className="lab-label" x={s.x(68)} y={y - h - 17} textAnchor="middle">fence</text></>}
          <Handle cx={s.x(v)} cy={y} tone={out ? "error" : "data"} label="Busiest day" value={v} min={57} max={138} text={`${v} cups, ${out ? "an outlier" : "usual"}`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(v + dx + dy)} />
        </>; }}
      </Plot>
      <OneCup off={guess === null} onStep={(d) => go(v + d)} />
    </Play>
  );
}
