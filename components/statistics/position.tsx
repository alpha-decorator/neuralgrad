"use client";
import { useState } from "react";
import { season } from "@/lib/season";
import { clamp, Handle, Plot } from "../Plot";
import { Guess, Play, useWon } from "../math/kit";
import { num } from "../algebra/kit";
import { OneCup } from "./kit";

const counts = Object.entries(season.reduce<Record<number, number>>((o, v) => ({ ...o, [v]: (o[v] ?? 0) + 1 }), {})).map(([v, c]) => [+v, c]);
/** Move a line through the season until it leaves nine of ten days on its left. */
export function MilkLine() {
  const [c, setC] = useState(40), [guess, setGuess] = useState<number | null>(null), days = season.filter((v) => v <= c).length, share = days / 90, [won, reset] = useWon(guess !== null && c === 58, true);
  const go = (x: number) => { if (guess !== null) setC(clamp(Math.round(x), 16, 138)); };
  return (
    <Play task={guess === null ? "Milk for how many cups is enough on 90% of the 90 days? Type your guess." : `You guessed ${num(guess, 0)} cups. Now find the smallest number that is enough on 90% of the days.`} won={won} again={() => { setC(40); setGuess(null); reset(); }}
      tip={guess === null ? "Each bar shows how many days had exactly this number of cups." : share < 0.9 ? "Not enough yet. On too many days, guests would leave." : c > 58 ? "This is enough, but more than you need. Can you go lower?" : "Drag the line."}
      win={<><strong>58 cups are enough on 81 of the 90 days.</strong> To be safe on every day, Dev would need milk for 135 cups, more than twice as much. The last 10% are the expensive ones.</>}
      live={[["Milk for", `${c} cups`], ["Enough on", `${days} of 90 days`], ["Share", `${num(share * 100, 1)}%`]]}>
      {guess === null && <Guess name="Milk for" unit="cups" onSet={setGuess} />}
      <Plot label="The 90 days by their number of cups, with a line for the milk" height={270} left={30} x={[14, 140]} y={[0, 8]} xt={[20, 40, 60, 80, 100, 120, 140]} yt={[0, 2, 4, 6]} fy={String} xName="Cups" yName="Days">
        {(s) => { const w = Math.max(1.6, (s.x(1) - s.x(0)) * 0.78); return <>
          {counts.map(([v, n]) => <rect key={v} className={v <= c ? "bar on" : "bar over"} x={s.x(v) - w / 2} width={w} y={s.y(n)} height={s.y(0) - s.y(n)} />)}
          <line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><line className="lab-tangent ink" x1={s.x(c + 0.5)} x2={s.x(c + 0.5)} y1={s.y(7.4)} y2={s.y(0)} />
          <Handle cx={s.x(c + 0.5)} cy={s.y(7.4)} tone="data" label="Milk" value={c} min={16} max={138} text={`Milk for ${c} cups, enough on ${days} days`} onDrag={(x) => go(s.ix(x) - 0.5)} onKey={(dx, dy) => go(c + dx + dy)} />
        </>; }}
      </Plot>
      <OneCup off={guess === null} onStep={(d) => go(c + d)} />
    </Play>
  );
}
