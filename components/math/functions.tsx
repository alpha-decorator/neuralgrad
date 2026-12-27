"use client";
import { useState } from "react";
import { clamp, curve, Handle, Plot } from "../Plot";
import { count, Guess, Play, Range, signed, useWon } from "./kit";

const days = [{ x: 20, y: 300 }, { x: 60, y: 540 }, { x: 100, y: 780 }];

/** Three days, one line: find its start and its slope by moving both ends. */
export function ParkLine() {
  const [e, setE] = useState({ l: 400, r: 600 }), m = (e.r - e.l) / 100, f = (x: number) => e.l + m * x;
  const there = e.l === 180 && e.r === 780, [won, reset] = useWon(there);
  const move = (k: "l" | "r", v: number) => setE((o) => ({ ...o, [k]: clamp(Math.round(v / 20) * 20, 0, k === "l" ? 600 : 1000) }));
  return (
    <Play task="Drag the two ends until the line goes through all three days." won={won} again={() => { setE({ l: 400, r: 600 }); reset(); }}
      tip="The orange bars show how far the line misses each day."
      win={<><strong>One rule explains all three days: <i>f</i>(<i>x</i>) = 6<i>x</i> + 180.</strong> The line starts at 180, which you pay even without a single customer. Each cup adds 6.</>}
      live={[["Start (b)", count(e.l)], ["Per cup (m)", signed(m, 1)], ["Rule", <><i>f</i>(<i>x</i>) = {signed(m, 1)}<i>x</i> + {e.l}</>], ["Misses", days.map((d) => count(Math.abs(d.y - f(d.x)))).join(", ")]]}>
      <Plot label="Costs of three days at the Park by cups, and a line that you can move" height={340} x={[-5, 104]} y={[0, 1000]} xt={[0, 20, 40, 60, 80, 100]} yt={[0, 200, 400, 600, 800, 1000]} fy={(v) => count(v)} xName="Cups" yName="Rupees">
        {(s) => <>
          <path className="lab-step" d={`M${s.x(40)} ${s.y(f(40))}H${s.x(60)}V${s.y(f(60))}`} />
          <text className="lab-label" x={s.x(50)} y={s.y(f(40)) + (m < 0 ? -8 : 18)} textAnchor="middle">20 cups</text>
          <text className="lab-label" x={s.x(60) + 7} y={(s.y(f(40)) + s.y(f(60))) / 2 + 5}>{signed(m * 20)}</text>
          {days.map((d) => <line key={d.x} className="miss" x1={s.x(d.x)} x2={s.x(d.x)} y1={s.y(d.y)} y2={s.y(f(d.x))} />)}
          <path className={there ? "line-best" : "line"} d={curve(s, f, [0, 100], 1)} />
          {days.map((d) => <circle key={d.x} className="day" cx={s.x(d.x)} cy={s.y(d.y)} r={6} />)}
          {(["l", "r"] as const).map((k) => <Handle key={k} cx={s.x(k === "l" ? 0 : 100)} cy={s.y(e[k])} label={k === "l" ? "Costs at 0 cups" : "Costs at 100 cups"} value={e[k]} min={0} max={k === "l" ? 600 : 1000} text={`${e[k]} rupees`} onDrag={(_, y) => move(k, s.iy(y))} onKey={(dx, dy) => move(k, e[k] + (dx + dy) * 20)} />)}
        </>}
      </Plot>
    </Play>
  );
}

const mult = (n: number) => 40 * 1.2 ** n;
/** Growth by adding against growth by multiplying. The learner guesses the week first. */
export function Growth() {
  const [n, setN] = useState(1), [a, setA] = useState(20), [guess, setGuess] = useState<number | null>(null);
  const add = (k: number) => 40 + a * k, ahead = mult(n) > add(n), first = [10, 0, 19][a / 20 - 1];
  const [one, reset1] = useWon(guess !== null && a === 20 && n >= 10), [two, reset2] = useWon(one && a === 60 && n >= 19);
  return (
    <Play task={guess === null ? "In which week will multiplying be ahead for the first time? Type your guess." : one ? "Now let the flyers add 60 cups a week. Will they stay ahead this time?" : `You guessed week ${guess}. Move the weeks, and watch the blue curve.`}
      won={two} again={() => { setN(1); setA(20); setGuess(null); reset1(); reset2(); }}
      win={<><strong>Flyers that bring three times as many people only delay it, from week 10 to week 19.</strong> Whatever adds the same amount is overtaken in the end by whatever multiplies.</>}
      tip={guess === null ? "A guess can’t be wrong. It makes you look more closely." : one ? `With 20 cups a week, the blue curve is ahead from week 10 on: 240 cups against about 248.` : "The straight line adds the same number each week. The blue curve multiplies by 1.2."}
      live={[["Week", n], ["Adds", count(add(n))], ["Multiplies", count(mult(n))], ["Ahead", n === 0 ? "Equal" : ahead ? "Multiplying" : "Adding"]]}>
      {guess === null && <Guess name="Week" onSet={setGuess} />}
      <Plot label="Cups a day over 20 weeks, once by adding and once by multiplying" height={320} x={[0, 20.5]} y={[0, 1600]} xt={[0, 5, 10, 15, 20]} yt={[0, 400, 800, 1200, 1600]} fy={count} xName="Weeks" yName="Cups a day">
        {(s) => <>
          {ahead && n >= (first || 0) && <line className="guide" x1={s.x(n)} x2={s.x(n)} y1={s.y(add(n))} y2={s.y(mult(n))} />}
          <path className="lab-ink" d={curve(s, add, [0, n], 1)} /><path className="line" d={curve(s, mult, [0, n])} />
          <circle className="mark-data" cx={s.x(n)} cy={s.y(add(n))} r={7} /><circle className="mark-line" cx={s.x(n)} cy={s.y(mult(n))} r={7} />
        </>}
      </Plot>
      <div className="lab-controls"><Range name="Week" value={n} min={0} max={20} disabled={guess === null} onChange={setN} /><Range name="Flyers add each week" shown={`${a} cups`} value={a} min={20} max={60} step={20} disabled={!one} onChange={setA} /></div>
    </Play>
  );
}

const marks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], big = [1, 2, 5, 10, 20, 50, 100], log = Math.log10;
/** A slide rule: two lengths, one after the other, are a product. */
export function SlideRule() {
  const [a, setA] = useState(1), [b, setB] = useState(2), [won, reset] = useWon(a === 4 && b === 8);
  const whole = (v: number) => clamp(Math.round(10 ** clamp(v, 0, 1)), 1, 10);
  return (
    <Play task="Work out 4 times 8 without multiplying. Slide the 1 of the upper ruler to 4. Then move the marker to 8 on the upper ruler, and read the lower one." won={won} again={() => { setA(1); setB(2); reset(); }}
      tip="The left point moves the upper ruler. The right point moves the marker."
      win={<><strong>You put two lengths together, and the result is a product.</strong> The logarithm of 4 and the logarithm of 8 add up to the logarithm of 32.</>}
      live={[["Upper ruler starts at", a], ["Marker on the upper ruler", b], ["Lower ruler", a * b], ["Lengths", `${log(a).toFixed(3)} + ${log(b).toFixed(3)} = ${log(a * b).toFixed(3)}`]]}>
      <Plot label="A slide rule with two rulers on a logarithmic scale" height={236} left={16} x={[0, 2.03]} y={[0, 1]}>
        {(s) => { const at = s.x(log(a)), end = s.x(log(a * b)), one = s.x(1) - s.x(0); return <>
          <g className="ruler"><rect x={at - 8} y={52} width={one + 16} height={54} rx={7} />{marks.slice(0, 10).map((v) => <g key={v}><line x1={at + log(v) * one} x2={at + log(v) * one} y1={106} y2={big.includes(v) ? 88 : 95} />{(v <= 6 || v === 8 || v === 10) && <text className={v === b ? "on" : ""} x={at + log(v) * one} y={81} textAnchor="middle">{v}</text>}</g>)}</g>
          <g className="ruler low"><rect x={s.x(0) - 8} y={110} width={s.x(2) - s.x(0) + 16} height={54} rx={7} />{marks.map((v) => <g key={v}><line x1={s.x(log(v))} x2={s.x(log(v))} y1={110} y2={big.includes(v) ? 128 : 121} />{big.includes(v) && <text x={s.x(log(v))} y={148} textAnchor="middle">{v}</text>}</g>)}</g>
          <path className="lab-marker" d={`M${end} 40V65M${end} 88V133M${end} 153V184`} />
          <line className="lab-len blue" x1={s.x(0)} x2={at} y1={200} y2={200} /><line className="lab-len ink" x1={at} x2={end} y1={200} y2={200} />
          <text className="note" x={end} y={228} textAnchor={end > s.r - 24 ? "end" : "middle"}>{a * b}</text>
          <Handle cx={at} cy={24} label="Position of the upper ruler" value={a} min={1} max={10} text={`Its 1 stands above ${a}`} onDrag={(x) => setA(whole(s.ix(x)))} onKey={(dx, dy) => setA(clamp(a + dx + dy, 1, 10))} />
          <Handle cx={end} cy={184} tone="data" label="Marker" value={b} min={1} max={10} text={`At ${b} on the upper ruler, ${a * b} on the lower one`} onDrag={(x) => setB(whole(s.ix(x) - log(a)))} onKey={(dx, dy) => setB(clamp(b + dx + dy, 1, 10))} />
        </>; }}
      </Plot>
    </Play>
  );
}
