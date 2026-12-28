"use client";
import { useState } from "react";
import { picture, plain } from "@/lib/sample";
import { Plot } from "../Plot";
import { count, Guess, Play, signed, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const days = [...plain, ...picture], real = days.map((_, i) => i > 5), total = days.reduce((a, b) => a + b, 0);
const gap = (on: boolean[]) => (2 * days.reduce((a, v, i) => a + (on[i] ? v : 0), 0) - total) / 6;
/** Hand out the twelve labels again by chance, and see how often luck alone makes a gap of 5. */
export function Shuffle() {
  const none = { on: real, bins: Array<number>(41).fill(0), n: 0, far: 0 };
  const [run, setRun] = useState(none), [guess, setGuess] = useState<number | null>(null), { on, bins, n, far } = run, [won, reset] = useWon(n >= 1000);
  const go = (k: number) => { const b = [...bins]; let f = far, one = on; for (let i = 0; i < k; i++) { const o = [...real]; for (let j = 11; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [o[j], o[r]] = [o[r], o[j]]; } one = o; const d = gap(o); b[Math.round(d * 3) + 20]++; if (Math.abs(d) >= 5 - 1e-9) f++; } setRun({ on: one, bins: b, n: n + k, far: f }); };
  const d = gap(on), top = Math.max(5, ...bins) * 1.12;
  return (
    <Play task={guess === null ? "The picture label sold 5 bottles a day more. Suppose that the labels do nothing, and hand them out again by chance. In how many of 100 shuffles is the gap at least 5, in either direction? Type your guess." : `You guessed ${num(guess, 0)} of 100. Shuffle at least 1,000 times.`} won={won} again={() => { setRun(none); setGuess(null); reset(); }}
      tip={guess === null ? "These are the real labels. Marked days had the picture." : n === 0 ? "The numbers stay where they are. Only the labels move." : "How often does chance get as far as the two dashed lines?"}
      win={<><strong>Only about 3 of 100 shuffles make a gap of 5 or more.</strong> If the label did nothing, you would have seen something rather rare. There are 924 ways to hand out the labels, and 30 of them reach 5: that is exactly 3.2%.</>}
      live={[["Gap now", signed(d, 1)], ["Shuffles", count(n)], ["Gap of 5 or more", n ? `${far}, so ${num((far / n) * 100, 1)}%` : "–"]]}>
      {guess === null && <Guess name="At least 5" unit="of 100" onSet={setGuess} />}
      <svg className="lab-cards wide" viewBox="0 0 324 88" role="img" aria-label={`Twelve days. With the picture label: ${days.filter((_, i) => on[i]).join(", ")}. With the plain one: ${days.filter((_, i) => !on[i]).join(", ")}.`}>
        {days.map((v, i) => <g key={i}><rect className={`fig-cell ${on[i] ? "blue" : ""}`} x={(i % 6) * 54 + 3} y={Math.floor(i / 6) * 44 + 2} width={48} height={38} rx={8} />{on[i] && <circle className="lab-dot" cx={(i % 6) * 54 + 42} cy={Math.floor(i / 6) * 44 + 11} r={4} />}<text className="fig-text" x={(i % 6) * 54 + 27} y={Math.floor(i / 6) * 44 + 27} textAnchor="middle">{v}</text></g>)}
      </svg>
      <p className="lab-key"><span><i className="calm" />Picture label (dot)</span><span><i />Plain label</span></p>
      <Plot label={`The gaps of ${count(n)} shuffles. ${far} of them are 5 or more away from 0.`} height={230} left={14} x={[-7.6, 7.6]} y={[0, top]} xt={[-6, -4, -2, 0, 2, 4, 6]} fx={(v) => signed(v)} xName="Gap: picture minus plain, in bottles" yName="Shuffles">
        {(s) => <>{bins.map((c, i) => c > 0 && <rect key={i} className={Math.abs(i - 20) >= 15 ? "bar over" : "bar on"} x={s.x((i - 20.4) / 3)} width={s.x(0.8 / 3) - s.x(0)} y={s.y(c)} height={s.y(0) - s.y(c)} />)}{[-5, 5].map((v) => <line key={v} className="lab-tangent ink" strokeDasharray="6 5" x1={s.x(v - Math.sign(v) / 6)} x2={s.x(v - Math.sign(v) / 6)} y1={s.t} y2={s.y(0)} />)}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>}
      </Plot>
      <div className="lab-choice"><button className="btn quiet" disabled={guess === null} onClick={() => go(1)}>Shuffle once</button><button className="btn quiet" disabled={guess === null} onClick={() => go(250)}>Shuffle 250 times</button></div>
    </Play>
  );
}
