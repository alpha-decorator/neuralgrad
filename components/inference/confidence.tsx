"use client";
import { useState } from "react";
import { buys, cups } from "@/lib/sample";
import { Plot } from "../Plot";
import { count, Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const levels: Record<number, number> = { 80: 1.282, 85: 1.44, 90: 1.645, 95: 1.96, 99: 2.576 }, steps = Object.keys(levels).map(Number);
const half = (p: number, z: number) => z * Math.sqrt((p * (1 - p)) / 100);
/** Every survey throws its net. Which ones catch the truth? */
export function Nets() {
  const [got, setGot] = useState<number[]>([]), [at, setAt] = useState(3), [guess, setGuess] = useState<number | null>(null), z = levels[steps[at]], hit = (p: number) => Math.abs(p - buys.town) <= half(p, z), missed = got.filter((p) => !hit(p)).length, [won, reset] = useWon(got.length >= 100), show = got.slice(-25);
  const ask = (k: number) => setGot((g) => [...g, ...Array.from({ length: k }, () => { let c = 0; for (let i = 0; i < 100; i++) if (Math.random() < buys.town) c++; return c / 100; })]);
  return (
    <Play task={guess === null ? "100 teams ask 100 drawn people each, and every team builds its own 95% interval. How many of the 100 intervals will miss the true share of 30%? Type your guess." : `You guessed ${num(guess, 0)}. Send at least 100 teams. Then change the confidence level.`} won={won} again={() => { setGot([]); setGuess(null); setAt(3); reset(); }}
      tip={guess === null ? "Each team knows only its own interval." : got.length === 0 ? "Begin with one team." : "The dashed line is the truth. The teams can’t see it."}
      win={<><strong>In the long run, about 5 of 100 intervals miss, and their teams don’t know it.</strong> Nothing in their data looks wrong. The 95% describes the method, not a single interval. Change the level too: at 80%, the nets are narrow, and more of them miss. (With 100 people, shares move in whole percents, so the miss rate only roughly matches the level.)</>}
      live={[["Teams", count(got.length)], ["Missed", missed], ["Missed, in percent", got.length ? `${num((missed / got.length) * 100, 1)}%` : "–"]]}>
      {guess === null && <Guess name="Missed" unit="of 100" onSet={setGuess} />}
      <Plot label={`The last ${show.length} intervals. ${show.filter((p) => !hit(p)).length} of them don’t contain 0.3.`} height={330} left={14} x={[0.05, 0.55]} y={[0, 25]} xt={[0.1, 0.2, 0.3, 0.4, 0.5]} fx={(v) => `${Math.round(v * 100)}%`} xName="Share of buyers">
        {(s) => <><line className="lab-tangent good" strokeDasharray="6 5" x1={s.x(0.3)} x2={s.x(0.3)} y1={s.t} y2={s.b} />{show.map((p, i) => { const y = s.y(24.5 - i), ok = hit(p), h = half(p, z); return <g key={got.length - show.length + i}><line className={ok ? "line" : "lab-tangent"} x1={s.x(p - h)} x2={s.x(p + h)} y1={y} y2={y} />{ok ? <circle className="mark-line" cx={s.x(p)} cy={y} r={4} /> : <rect className="mark-far" x={s.x(p) - 4.5} y={y - 4.5} width={9} height={9} />}</g>; })}</>}
      </Plot>
      <p className="lab-key"><span><i className="on" />Contains 30%</span><span><i className="over" />Misses it (square)</span></p>
      <div className="lab-choice"><button className="btn quiet" disabled={guess === null || got.length >= 2000} onClick={() => ask(1)}>Send 1 team</button><button className="btn quiet" disabled={guess === null || got.length >= 2000} onClick={() => ask(25)}>Send 25 teams</button></div>
      <div className="lab-controls one"><Range name="Confidence level" shown={`${steps[at]}%`} value={at} min={0} max={4} disabled={guess === null} onChange={setAt} /></div>
    </Play>
  );
}

const values = [2, 3, 4, 5, 6, 8, 11, 30];
/** Draw nine again from the same nine, and note the median each time. */
export function Boot() {
  const none = { last: [] as number[], meds: Array<number>(8).fill(0), n: 0 };
  const [run, setRun] = useState(none), [guess, setGuess] = useState<number | null>(null), { last, meds, n } = run, [won, reset] = useWon(n >= 1000);
  const go = (k: number) => { const m = [...meds]; let one = last; for (let i = 0; i < k; i++) { one = Array.from({ length: 9 }, () => Math.floor(Math.random() * 9)); const v = one.map((j) => cups[j]).sort((a, b) => a - b)[4]; m[values.indexOf(v)]++; } setRun({ last: one, meds: m, n: n + k }); };
  const cut = (q: number) => { let c = 0; for (let i = 0; i < 8; i++) if ((c += meds[i]) >= q * n) return values[i]; return 30; }, med = last.length ? last.map((j) => cups[j]).sort((a, b) => a - b)[4] : null, top = Math.max(5, ...meds) * 1.12;
  return (
    <Play task={guess === null ? "Nine cards show the nine answers. You draw nine times, and put each card back. How many of the nine different cards do you see on average? Type your guess." : `You guessed ${num(guess, 1)}. Draw at least 1,000 resamples, and watch their medians.`} won={won} again={() => { setRun(none); setGuess(null); reset(); }}
      tip={guess === null ? "Some cards will come twice, and others not at all." : n === 0 ? "Begin with one resample. The number below a card says how often it was drawn." : "Each resample gives one median. They pile up in the picture."}
      win={<><strong>The middle 95% of the medians go from {cut(0.025)} to {cut(0.975)}.</strong> That is your interval for the median, without any formula. And the guess: on average, a resample shows 5.9 of the 9 cards. The others are repeated.</>}
      live={[["Resamples", count(n)], ["Median of the last one", med ?? "–"], ["Middle 95%", n >= 100 ? `${cut(0.025)} to ${cut(0.975)}` : "–"]]}>
      {guess === null && <Guess name="Different cards" onSet={setGuess} />}
      <svg className="lab-cards" viewBox="0 0 324 66" role="img" aria-label={`The nine answers ${cups.join(", ")}.${n ? ` Drawn in the last resample: ${cups.map((_, i) => last.filter((j) => j === i).length).join(", ")} times.` : ""}`}>
        {cups.map((v, i) => { const t = last.filter((j) => j === i).length; return <g key={i}><rect className={`fig-cell ${t ? "blue" : ""}`} style={t || !n ? undefined : { opacity: 0.4 }} x={i * 36 + 2} y={2} width={32} height={36} rx={7} /><text className="fig-text" x={i * 36 + 18} y={25} textAnchor="middle">{v}</text><text className="fig-text soft" x={i * 36 + 18} y={58} textAnchor="middle">{n ? `${t}×` : ""}</text></g>; })}
      </svg>
      <Plot label={`The medians of ${count(n)} resamples: ${values.map((v, i) => `${meds[i]} times ${v}`).join(", ")}.`} height={230} left={14} x={[-0.6, 7.6]} y={[0, top]} xt={[0, 1, 2, 3, 4, 5, 6, 7]} fx={(v) => String(values[v])} xName="Median of the resample, in cups" yName="Resamples">
        {(s) => <>{meds.map((c, i) => c > 0 && <rect key={i} className={n >= 100 && (values[i] < cut(0.025) || values[i] > cut(0.975)) ? "bar over" : "bar on"} x={s.x(i - 0.38)} width={s.x(0.76) - s.x(0)} y={s.y(c)} height={s.y(0) - s.y(c)} />)}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>}
      </Plot>
      {n >= 100 && <p className="lab-key"><span><i className="on" />Middle 95%</span><span><i className="over" />Cut off</span></p>}
      <div className="lab-choice"><button className="btn quiet" disabled={guess === null} onClick={() => go(1)}>Draw 1 resample</button><button className="btn quiet" disabled={guess === null} onClick={() => go(250)}>Draw 250</button></div>
    </Play>
  );
}
