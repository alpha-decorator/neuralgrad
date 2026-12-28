"use client";
import { useState } from "react";
import { binomial } from "@/lib/chance";
import { bell, phi } from "@/lib/sample";
import { curve, Plot } from "../Plot";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const luck = Array.from({ length: 11 }, (_, k) => binomial(10, 0.5, k)), least = (k: number) => luck.slice(k).reduce((a, b) => a + b, 0);
/** From how many right cups on do we stop believing in luck? */
export function Limit() {
  const [k, setK] = useState(6), [guess, setGuess] = useState<number | null>(null), risk = least(k), [won, reset] = useWon(guess !== null && k === 9, true);
  return (
    <Play task={guess === null ? "Ten cups. How many must somebody get right, so that a pure guesser passes in at most 5% of all tests? Type your guess." : `You guessed ${num(guess, 0)}. Now find the smallest limit at which a guesser passes in at most 5%.`} won={won} again={() => { setK(6); setGuess(null); reset(); }}
      tip={guess === null ? "The bars show how many cups a pure guesser gets right." : k === 8 ? "Close, but 5.5% is still above 5%." : risk > 0.05 ? "Too many guessers would pass. Raise the limit." : k > 9 ? "This is strict. A lower limit is allowed too." : "Hold it there for a moment."}
      win={<><strong>It takes 9 of 10.</strong> 8 right cups look convincing, but a guesser gets 8 or more in 5.5% of all tests. With 9, it is 1.1%. Between them, there is no limit with exactly 5%, because cups are whole numbers.</>}
      live={[["Passes with", `${k} or more`], ["A guesser passes", `${num(risk * 100, 1)}%`]]}>
      {guess === null && <Guess name="At least" unit="cups" onSet={setGuess} />}
      <Plot label={`The distribution of right answers of a guesser with ten cups. ${k} or more come with ${num(risk * 100, 1)}%.`} height={270} left={46} x={[-0.6, 10.6]} y={[0, 0.27]} xt={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} yt={[0, 0.1, 0.2]} fy={(v) => `${Math.round(v * 100)}%`} xName="Right cups" yName="If somebody only guesses">
        {(s) => { const w = (s.x(1) - s.x(0)) * 0.78; return <>{luck.map((p, i) => <rect key={i} className={i >= k ? "bar over" : "bar on"} x={s.x(i) - w / 2} width={w} y={s.y(p)} height={s.y(0) - s.y(p)} />)}<line className="lab-tangent ink" strokeDasharray="6 5" x1={s.x(k - 0.5)} x2={s.x(k - 0.5)} y1={s.t} y2={s.y(0)} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>; }}
      </Plot>
      <p className="lab-key"><span><i className="on" />Doesn’t pass</span><span><i className="over" />Passes by luck</span></p>
      <div className="lab-controls one"><Range name="Limit" shown={`${k} right cups`} value={k} min={5} max={10} disabled={guess === null} onChange={setK} /></div>
    </Play>
  );
}

/** Two worlds: the label does nothing, or it brings 3 bottles a day. Where is the limit, and how many days does it take? */
export function TwoWorlds() {
  const [n, setN] = useState(20), [c, setC] = useState(20), cut = c / 10, se = 10 / Math.sqrt(n), a = 1 - phi(cut / se), b = phi((cut - 3) / se), good = a <= 0.05 && b <= 0.2, [won, reset] = useWon(good && n === 75, true), top = bell(0, 0, 10 / Math.sqrt(150)) * 1.05;
  return (
    <Play task="Find a plan with at most 5% false alarms and at least 80% power. It should take as few days as possible." won={won} again={() => { setN(20); setC(20); reset(); }}
      tip={good ? "A good plan, but fewer days are enough. Shorten the test, and move the limit again." : a > 0.05 && b > 0.2 ? "Both errors are too large. The limit alone can’t repair that." : a > 0.05 ? "Too many false alarms. Move the limit to the right, or test longer." : "The effect is missed too often. Move the limit to the left, or test longer."}
      win={<><strong>75 days are the shortest plan that these sliders allow.</strong> Between their steps, 69 days would do. The limit only trades one error for the other. To make both smaller, the hills have to become narrower, and that takes more data.</>}
      live={[["Type I error, α", `${num(a * 100, 1)}%`], ["Type II error, β", `${num(b * 100, 1)}%`], ["Power, 1 − β", `${num((1 - b) * 100, 1)}%`]]}>
      <Plot label={`Two normal curves for the mean difference after ${n} days, around 0 and around 3. The limit is at ${num(cut, 1)}. False alarms ${num(a * 100, 1)}%, missed effects ${num(b * 100, 1)}%.`} height={280} left={14} x={[-6, 9]} y={[0, top]} xt={[-6, -3, 0, 3, 6, 9]} fx={(v) => (v < 0 ? `−${-v}` : `${v}`)} xName="Measured difference, in bottles a day">
        {(s) => { const area = (m: number, p: number, q: number) => `M${s.x(p)} ${s.y(0)}${curve(s, (x) => bell(x, m, se), [p, q], 80).replace("M", "L")}L${s.x(q)} ${s.y(0)}Z`; return <>
          <path className="lab-area" d={area(3, -6, cut)} /><path className="lab-area minus" d={area(0, cut, 9)} /><path className="lab-tangent ink" d={curve(s, (x) => bell(x, 0, se), [-6, 9], 140)} /><path className="line" d={curve(s, (x) => bell(x, 3, se), [-6, 9], 140)} />
          <line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><line className="lab-tangent" strokeDasharray="6 5" x1={s.x(cut)} x2={s.x(cut)} y1={s.t} y2={s.y(0)} /></>; }}
      </Plot>
      <p className="lab-key"><span><i className="over" />False alarm</span><span><i className="on" />Missed effect</span></p>
      <div className="lab-controls"><Range name="Days" shown={`${n}`} value={n} min={10} max={150} step={5} onChange={setN} /><Range name="Limit" shown={`${num(cut, 1)} bottles`} value={c} min={0} max={50} onChange={setC} /></div>
    </Play>
  );
}
