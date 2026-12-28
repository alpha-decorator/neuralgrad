"use client";
import { useState } from "react";
import { Plot } from "../Plot";
import { count, Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const die = () => 1 + Math.floor(Math.random() * 6);
/** Roll two dice many times: the share of sevens wanders at first, and then calms down. */
export function LongRun() {
  const [run, setRun] = useState<{ n: number; hits: number; way: [number, number][] }>({ n: 0, hits: 0, way: [] }), [guess, setGuess] = useState<number | null>(null), { n, hits, way } = run, [won, reset] = useWon(n >= 1000);
  const roll = (k: number) => { let m = n, h = hits; const w = [...way]; for (let i = 0; i < k; i++) { m++; if (die() + die() === 7) h++; if (m <= 60 || m % Math.ceil(m / 60) === 0) w.push([m, h / m]); } setRun({ n: m, hits: h, way: w }); };
  const ten = way.find(([m]) => m === 10), x = (v: number) => Math.log10(Math.max(1, v));
  return (
    <Play task={guess === null ? "How many of your first 10 games will be won with a 7? Type your guess." : `You guessed ${num(guess, 0)} of the first 10. Play them, and then go on to at least 1,000 games.`} won={won} again={() => { setRun({ n: 0, hits: 0, way: [] }); setGuess(null); reset(); }}
      tip={guess === null ? "Six of the 36 outcomes win." : n === 0 ? "Begin with 10 games. Was your guess right?" : n < 60 ? "With few games, the share jumps up and down." : "Go on. Watch how much the line still moves."}
      win={<><strong>After many games, the share stays close to 1 in 6, or 16.7%.</strong> Nobody can say who wins the next game. But the share of a thousand games is almost fixed in advance.</>}
      live={[["First 10 games", ten ? `${Math.round(ten[1] * 10)} won` : "–"], ["Games", count(n)], ["Won", count(hits)], ["Share", n ? `${num((hits / n) * 100, 1)}%` : "–"]]}>
      {guess === null && <Guess name="Won" unit="of 10" onSet={setGuess} />}
      <Plot label={`The share of games won after each game. The line at 16.7% is the probability. After ${n} games, the share is ${n ? num((hits / n) * 100, 1) : 0}%.`} height={280} left={46} x={[0, 4]} y={[0, 0.5]} xt={[0, 1, 2, 3, 4]} fx={(v) => count(10 ** v)} yt={[0, 0.25, 0.5]} fy={(v) => `${v * 100}%`} xName="Games" yName="Share won">
        {(s) => <><line className="lab-tangent good" strokeDasharray="7 5" x1={s.l} x2={s.r} y1={s.y(1 / 6)} y2={s.y(1 / 6)} /><text className="lab-label" x={s.r} y={s.y(1 / 6) - 10} textAnchor="end">1 in 6</text>
          <g clipPath={s.clip}>{way.length > 1 && <path className="line" d={way.map(([m, v], i) => `${i ? "L" : "M"}${s.x(x(m)).toFixed(1)} ${s.y(v).toFixed(1)}`).join("")} />}{way.length > 0 && <circle className="mark-line" cx={s.x(x(way[way.length - 1][0]))} cy={s.y(way[way.length - 1][1])} r={6} />}</g></>}
      </Plot>
      <div className="lab-choice">{[1, 10, 100, 1000].map((k) => <button key={k} className="btn quiet" disabled={guess === null || n + k > 10000} onClick={() => roll(k)}>{k === 1 ? "Play once" : `Play ${count(k)}`}</button>)}</div>
    </Play>
  );
}

/** How many guests until at least one of them has probably won? */
export function AtLeastOne() {
  const [n, setN] = useState(1), [guess, setGuess] = useState<number | null>(null), none = (5 / 6) ** n, [won, reset] = useWon(guess !== null && n === 13, true);
  return (
    <Play task={guess === null ? "How many guests must play, so that with more than 90% at least one of them wins? Type your guess." : `You guessed ${num(guess, 0)} guests. Now find the smallest number that is enough.`} won={won} again={() => { setN(1); setGuess(null); reset(); }}
      tip={guess === null ? "Each game is won with 1 in 6." : 1 - none <= 0.9 ? "Not enough yet. Nobody winning is still too likely." : n > 13 ? "This is enough. Can you go lower?" : "Hold it there for a moment."}
      win={<><strong>13 guests are enough.</strong> With 6 guests, you might expect a sure winner, because 6 times 1 in 6 is 1. But in a third of the cases, all six lose.</>}
      live={[["Guests", n], ["Nobody wins", `${num(none * 100, 1)}%`], ["At least one wins", `${num((1 - none) * 100, 1)}%`]]}>
      {guess === null && <Guess name="At least" unit="guests" onSet={setGuess} />}
      <Plot label={`Bars for 1 to 20 guests. Each one is divided into “nobody wins” and “at least one wins”. With ${n} guests, at least one wins with ${num((1 - none) * 100, 1)}%.`} height={270} left={46} x={[0.3, 20.7]} y={[0, 1]} xt={[1, 4, 7, 10, 13, 16, 19]} yt={[0, 0.5, 0.9]} fy={(v) => `${Math.round(v * 100)}%`} xName="Guests" yName="At least one wins">
        {(s) => { const w = (s.x(1) - s.x(0)) * 0.74; return <>{Array.from({ length: 20 }, (_, i) => i + 1).map((k) => { const v = 1 - (5 / 6) ** k; return k <= n && <g key={k}><rect className="bar" x={s.x(k) - w / 2} width={w} y={s.y(1)} height={s.y(0) - s.y(1)} /><rect className={k === n ? "bar on" : "bar calm"} x={s.x(k) - w / 2} width={w} y={s.y(v)} height={s.y(0) - s.y(v)} /></g>; })}
          <line className="lab-tangent good" strokeDasharray="7 5" x1={s.l} x2={s.r} y1={s.y(0.9)} y2={s.y(0.9)} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>; }}
      </Plot>
      <div className="lab-controls one"><Range name="Guests who play" shown={`${n}`} value={n} min={1} max={20} disabled={guess === null} onChange={setN} /></div>
    </Play>
  );
}
