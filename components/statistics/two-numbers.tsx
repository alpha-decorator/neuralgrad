"use client";
import { useState } from "react";
import { correlation, mean, sd } from "@/lib/season";
import { random } from "@/lib/stats";
import { clamp, Handle, Plot } from "../Plot";
import { Guess, Play, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const x = [0, 2, 4, 6, 8], start = [57, 41, 49, 33, 25];
/** Each day spans a rectangle to the crossing of the means. Blue ones count as plus, orange ones as minus. */
export function SignedAreas() {
  const [y, setY] = useState(start), m = mean(y), parts = x.map((v, i) => (v - 4) * (y[i] - m)), plus = parts.reduce((a, b) => a + Math.max(0, b), 0), minus = parts.reduce((a, b) => a + Math.min(0, b), 0), cov = (plus + minus) / 5;
  const moved = y.filter((v, i) => v !== start[i]).length, zero = Math.abs(cov) < 1e-9, [won, reset] = useWon(zero && moved === 1, true);
  const go = (i: number, v: number) => setY((o) => o.map((w, k) => (k === i ? clamp(start[i] + Math.round((v - start[i]) / 4) * 4, 1, 81) : w)));
  return (
    <Play task="Bring the covariance to exactly 0 by moving only one of the five days up or down." won={won} again={() => { setY(start); reset(); }}
      tip={moved > 1 ? "You have moved more than one day. Start again, or put one of them back." : zero ? "" : cov < 0 ? "The orange rectangles win. Which day can bring a large blue one?" : "Now the blue rectangles win. You have gone too far."}
      win={<><strong>One day was enough to erase the relation.</strong> It works with A or E, because they lie farthest from the mean of the umbrellas, and there every cup counts four times. With B and D, it counts only twice, and the picture isn’t high enough. Day C lies on the middle line, so it changes nothing, however high it goes.</>}
      live={[["Blue, plus", num(plus, 1)], ["Orange, minus", num(minus, 1)], ["Covariance", num(cov, 1)]]}>
      <Plot label="Five days with their umbrellas and cups, and a rectangle from each to the two means" height={350} left={36} x={[-0.6, 8.6]} y={[0, 85]} xt={[0, 2, 4, 6, 8]} yt={[0, 20, 40, 60, 80]} fy={String} xName="Umbrellas" yName="Cups">
        {(s) => <>
          {x.map((v, i) => <rect key={v} className={parts[i] < 0 ? "lab-area minus" : "lab-area"} x={Math.min(s.x(v), s.x(4))} width={Math.abs(s.x(v) - s.x(4))} y={Math.min(s.y(y[i]), s.y(m))} height={Math.abs(s.y(y[i]) - s.y(m))} />)}
          <line className="guide" x1={s.x(4)} x2={s.x(4)} y1={s.t} y2={s.b} /><line className="guide" x1={s.l} x2={s.r} y1={s.y(m)} y2={s.y(m)} />
          {x.map((v, i) => <g key={v}><text className="lab-label" x={s.x(v) + (i === 4 ? -16 : 16)} y={s.y(y[i]) - 12} textAnchor="middle">{"ABCDE"[i]}</text><Handle cx={s.x(v)} cy={s.y(y[i])} tone="data" label={`Day ${"ABCDE"[i]}`} value={y[i]} min={1} max={81} text={`${y[i]} cups, covariance ${num(cov, 1)}`} onDrag={(_, p) => go(i, s.iy(p))} onKey={(dx, dy) => go(i, y[i] + (dx + dy) * 4)} /></g>)}
        </>}
      </Plot>
    </Play>
  );
}

/** A cloud of 40 dots with exactly this correlation: the part of the noise that follows x is taken out first. */
function cloud(seed: number, r: number) {
  const { normal } = random(seed), z = (a: number[]) => { const m = mean(a), s = sd(a); return a.map((v) => (v - m) / s); }, soft = () => Array.from({ length: 40 }, () => clamp(normal(), -2.2, 2.2));
  const a = z(soft()), e = soft(), c = correlation(a, e), n = z(z(e).map((v, i) => v - c * a[i]));
  return a.map((v, i): [number, number] => [v, r * v + Math.sqrt(1 - r * r) * n[i]]);
}
const clouds = [[3, 0.9], [8, -0.6], [12, 0.3], [21, -0.95], [5, 0], [31, 0.7]].map(([s, r]) => ({ r, dots: cloud(s, r) }));
/** Write r down before you see it. */
export function GuessR() {
  const [at, setAt] = useState(0), [guess, setGuess] = useState<number | null>(null), [good, setGood] = useState(0), { r, dots } = clouds[at % clouds.length], [won, reset] = useWon(good >= 3);
  const set = (v: number) => { setGuess(v); if (Math.abs(v) <= 1 && Math.abs(v - r) <= 0.2 + 1e-9) setGood(good + 1); }, off = guess === null ? 0 : Math.abs(guess - r);
  return (
    <Play task="Write down r for three clouds, each time at most 0.2 away from the true value." won={won} again={() => { setAt(0); setGuess(null); setGood(0); reset(); }}
      tip={guess === null ? "Is it rising or falling? And how narrow is the cloud?" : Math.abs(guess) > 1 ? "r always lies between −1 and 1." : off <= 0.2 + 1e-9 ? "Close enough. Take the next cloud." : guess * r < 0 ? "Look at the direction first: a falling cloud has a negative r." : Math.abs(guess) > Math.abs(r) ? "The cloud is wider than you thought. Take the next one." : "The cloud is narrower than you thought. Take the next one."}
      win={<><strong>You can see r now.</strong> Did you notice that 0.3 is hard to see at all, while 0.9 is nearly a line? The numbers between 0 and 1 don’t feel evenly spaced.</>}
      live={[["Your r", guess === null ? "?" : num(guess)], ["True r", guess === null ? "?" : num(r)], ["Close enough", `${Math.min(good, 3)} of 3`]]}>
      <div className="plane" style={{ maxWidth: 420 }}><Plot label={guess === null ? `Cloud ${(at % clouds.length) + 1} of 40 dots` : `Cloud of 40 dots with the correlation ${num(r)}`} height={320} left={12} x={[-3, 3]} y={[-3.2, 3.2]}>
        {(s) => <><line className="floor" x1={s.l} x2={s.r} y1={s.b} y2={s.b} /><line className="floor" x1={s.l} x2={s.l} y1={s.t} y2={s.b} />{dots.map(([a, b], i) => <circle key={`${at}-${i}`} className="mark-data" cx={s.x(a)} cy={s.y(b)} r={5} />)}</>}
      </Plot></div>
      <div className="lab-next">{guess === null ? <Guess key={at} name="r is about" onSet={set} /> : <button className="btn" onClick={() => { setAt(at + 1); setGuess(null); }}>Next cloud</button>}</div>
    </Play>
  );
}
