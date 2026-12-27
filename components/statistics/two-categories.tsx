"use client";
import { useState } from "react";
import { Plot, type Scale } from "../Plot";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

/** One stand: two columns as wide as their share of the guests, filled up to the satisfied ones. */
function Stand({ s, from, rush, inRush, quiet, name }: { s: Scale; from: number; rush: number; inRush: number; quiet: number; name: string }) {
  const all = rush * inRush + (1 - rush) * quiet, x = (v: number) => s.x(from + v), col = (a: number, b: number, h: number, css: string) => b > a && <g><rect className="bar" x={x(a)} width={x(b) - x(a)} y={s.y(100)} height={s.y(0) - s.y(100)} /><rect className={css} x={x(a)} width={x(b) - x(a)} y={s.y(h)} height={s.y(0) - s.y(h)} />{b - a > 0.15 && <text className="lab-label" x={x((a + b) / 2)} y={s.y(0) - 14} textAnchor="middle">{h}%</text>}</g>;
  return <g>{col(0, rush, inRush, "bar on")}{col(rush, 1, quiet, "bar calm")}<line className="lab-tangent ink" x1={x(0)} x2={x(1)} y1={s.y(all)} y2={s.y(all)} strokeDasharray="7 5" /><text className="lab-label" x={x(0.5)} y={s.b + 20} textAnchor="middle">{name}</text><text className="lab-small" x={x(0.5)} y={s.b + 38} textAnchor="middle">{`all: ${num(all, 0)}%`}</text></g>;
}
/** Simpson’s paradox disappears if both stands get the same mix of guests. */
export function SameMix() {
  const [p, setP] = useState(80), [guess, setGuess] = useState<number | null>(null), all = 90 - 0.3 * p, [won, reset] = useWon(guess !== null && p === 20, true);
  return (
    <Play task={guess === null ? "Suppose only 20% of the guests of the fourth stand came in the rush, as at the Station. How many percent of all its guests would be satisfied?" : `You guessed ${num(guess, 0)}%. Now give the fourth stand the same mix as the Station: 20% in the rush.`} won={won} again={() => { setP(80); setGuess(null); reset(); }}
      tip={guess === null ? "The shares inside stay as they are: 60% in the rush, and 90% in the quiet hours." : all < 74 ? "The Station is still ahead. Inside the two groups, nothing has changed." : "Now the fourth stand is ahead. Go on until the mix is the same."}
      win={<><strong>With the same mix, it is 84% against 74%.</strong> The guests of each group are as satisfied as before. Only the widths of the columns have changed. The disadvantage came from the mix, and not from the stand.</>}
      live={[["Fourth stand, in the rush", `${p}% of the guests`], ["Fourth stand, all", `${num(all, 0)}%`], ["Station, all", "74%"]]}>
      {guess === null && <Guess name="Satisfied" unit="%" onSet={setGuess} />}
      <Plot label="Two stands as columns. The width is the share of the guests, the filled height the share of the satisfied ones." height={330} left={48} x={[0, 2.2]} y={[0, 100]} yt={[0, 50, 100]} fy={(v) => `${v}%`} yName="Satisfied" xName=" ">
        {(s) => <><Stand s={s} from={0} rush={p / 100} inRush={60} quiet={90} name="Fourth stand" /><Stand s={s} from={1.2} rush={0.2} inRush={50} quiet={80} name="Station" /></>}
      </Plot>
      <p className="lab-key"><span><i className="on" />In the rush</span><span><i className="calm" />Quiet hours</span></p>
      <div className="lab-controls one"><Range name="Guests of the fourth stand in the rush" shown={`${p}%`} value={p} min={0} max={100} step={10} disabled={guess === null} onChange={setP} /></div>
    </Play>
  );
}
