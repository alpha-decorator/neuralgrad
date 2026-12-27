"use client";
import { useState } from "react";
import { mean, quantile, sum } from "@/lib/season";
import { clamp, Handle, Plot } from "../Plot";
import { Guess, Play, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const waits = [2, 3, 3, 4, 8];
/** Five balls on a board. It is level only if the support stands at the mean. */
export function Balance() {
  const [p, setP] = useState(5), left = sum(waits.map((v) => Math.max(0, p - v))), right = sum(waits.map((v) => Math.max(0, v - p))), tilt = clamp((mean(waits) - p) * 7, -13, 13), [won, reset] = useWon(p === 4, true);
  const go = (v: number) => setP(clamp(Math.round(v * 2) / 2, 1, 9));
  return (
    <Play task="Move the support until the board is level." won={won} again={() => { setP(5); reset(); }}
      tip={tilt < 0 ? "The left side is too heavy. Move the support toward it." : tilt > 0 ? "The right side is too heavy. Move the support toward it." : "Level."}
      win={<><strong>The board balances at 4, the mean: 20 minutes shared by 5 guests.</strong> On the left, the distances are 2 + 1 + 1 = 4, and on the right, the single 8 is also 4 away. Three of the five guests waited for less than the mean.</>}
      live={[["Support at", `${num(p, 1)} min`], ["Distances on the left", num(left, 1)], ["Distances on the right", num(right, 1)]]}>
      <Plot label="A board with five balls at 2, 3, 3, 4 and 8 minutes, on a support that you can move" height={250} left={16} x={[0, 10]} y={[0, 10]}>
        {(s) => { const y = 128, c = s.x(p); return <>
          <path className="fig-node" d={`M${c} ${y + 5}L${c + 21} ${y + 46}H${c - 21}Z`} />
          <g transform={`rotate(${tilt} ${c} ${y})`}>
            <line className="lab-ink" x1={s.x(0)} x2={s.x(10)} y1={y} y2={y} />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => Math.abs(v - p) > 0.6 && <text key={v} className="lab-small" x={s.x(v)} y={y + 21} textAnchor="middle">{v}</text>)}
            {waits.map((v, i) => <circle key={i} className="mark-line" cx={s.x(v)} cy={y - 13 - (i === 2 ? 23 : 0)} r={11} />)}
          </g>
          <Handle cx={c} cy={y + 64} label="Support" value={p} min={1} max={9} text={`At ${p} minutes`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(p + (dx + dy) / 2)} />
        </>; }}
      </Plot>
    </Play>
  );
}

const others = [42, 45, 48, 50, 52, 55, 56, 57];
/** One day grows from 58 to 135 cups. The mean follows it, and the median stays. */
export function OneDay() {
  const [v, setV] = useState(58), [guess, setGuess] = useState<number | null>(null), all = [...others, v], m = mean(all), mid = quantile(all, 0.5), [won, reset] = useWon(guess !== null && v === 135, true);
  const go = (x: number) => { if (guess !== null) setV(clamp(Math.round(x), 58, 135)); };
  return (
    <Play task={guess === null ? "The busiest day grows from 58 cups to 135. By how many cups does the median grow?" : `You guessed ${num(guess, 1)}. Now drag the busiest day to 135 cups, and watch both lines.`} won={won} again={() => { setV(58); setGuess(null); reset(); }}
      tip={guess === null ? "Think of the sorted list. Which day stands in the middle, before and after?" : "The upper mark is the mean, the lower one the median."}
      win={<><strong>The median hasn’t moved at all, and the mean has grown from 51.4 to 60.</strong> There are still four days below 52 and four above it. How far above doesn’t matter to the median.</>}
      live={[["Busiest day", `${v} cups`], ["Mean", num(m, 1)], ["Median", num(mid, 1)]]}>
      {guess === null && <Guess name="Median grows by" unit="cups" onSet={setGuess} />}
      <Plot label="Nine days on a scale of cups, with their mean and their median" height={210} left={16} x={[36, 144]} y={[0, 1]} xt={[40, 60, 80, 100, 120, 140]} xName="Cups">
        {(s) => { const y = 86; return <>
          <line className="floor" x1={s.l} x2={s.r} y1={y} y2={y} />
          <line className="lab-tangent" x1={s.x(m)} x2={s.x(m)} y1={34} y2={y} style={{ stroke: "var(--blue)" }} /><text className="lab-label" x={s.x(m)} y={24} textAnchor="middle">mean</text>
          <line className="lab-tangent good" x1={s.x(mid)} x2={s.x(mid)} y1={y} y2={132} /><text className="lab-label" x={s.x(mid)} y={150} textAnchor="middle">median</text>
          {others.map((o) => <circle key={o} className="mark-data" cx={s.x(o)} cy={y} r={6} />)}
          <Handle cx={s.x(v)} cy={y} tone="error" label="Busiest day" value={v} min={58} max={135} text={`${v} cups, mean ${num(m, 1)}, median ${num(mid, 1)}`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(v + dx + dy)} />
        </>; }}
      </Plot>
    </Play>
  );
}
