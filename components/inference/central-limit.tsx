"use client";
import { useState } from "react";
import { bell, bottles, draw, means } from "@/lib/sample";
import { curve, Plot } from "../Plot";
import { count, Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const wide = 0.2;
/** One sample above, and the means of all samples so far below, on the same scale. */
export function Draws() {
  const none = { last: [] as number[], bins: Array<number>(41).fill(0), n: 0, lo: 9, hi: 0 };
  const [run, setRun] = useState(none), [guess, setGuess] = useState<number | null>(null), { last, bins, n, lo, hi } = run, [won, reset] = useWon(n >= 500);
  const go = (k: number) => { const b = [...bins]; let l = lo, h = hi, one = last; for (let i = 0; i < k; i++) { one = Array<number>(9).fill(0); let sum = 0; for (let j = 0; j < 25; j++) { const v = draw(bottles, Math.random()); one[v]++; sum += v; } const m = sum / 25; b[Math.floor(m / wide + 1e-9)]++; l = Math.min(l, m); h = Math.max(h, m); } setRun({ last: one, bins: b, n: n + k, lo: l, hi: h }); };
  const mean = last.reduce((a, c, v) => a + c * v, 0) / 25, top = Math.max(4, ...bins) * 1.1;
  return (
    <Play task={guess === null ? "Single households buy between 0 and 8 bottles, and 2 on average. Esha draws 25 households and takes their mean. If this is repeated 500 times, how large is the largest mean? Type your guess." : `You guessed ${num(guess, 1)}. Draw samples until you have at least 500 means.`} won={won} again={() => { setRun(none); setGuess(null); reset(); }}
      tip={guess === null ? "Some households buy 8 bottles. Can the mean of 25 be close to that?" : n === 0 ? "Begin with one sample, and look for its mean in the lower picture." : "The upper picture shows only the last sample. Below, each sample is one mean."}
      win={<><strong>All means lie between {num(lo, 2)} and {num(hi, 2)}, although single households go from 0 to 8.</strong> One household with 8 bottles is nothing special. A whole sample of such households practically never happens. And look at the shape below: it is a hill, not the slope from above.</>}
      live={[["Samples", count(n)], ["Mean of the last one", n ? num(mean, 2) : "–"], ["Smallest and largest", n ? `${num(lo, 2)} and ${num(hi, 2)}` : "–"]]}>
      {guess === null && <Guess name="Largest mean" unit="bottles" onSet={setGuess} />}
      <Plot label={n ? `The last sample of 25 households: ${last.map((c, v) => `${c} with ${v}`).join(", ")} bottles.` : "The last sample. Nothing has been drawn yet."} height={200} left={36} x={[-0.5, 8.5]} y={[0, 14]} xt={[0, 1, 2, 3, 4, 5, 6, 7, 8]} yt={[0, 5, 10]} fy={String} xName="Bottles of one household" yName="Households in the last sample">
        {(s) => <>{last.map((c, v) => <rect key={v} className="bar" x={s.x(v - 0.36)} width={s.x(0.72) - s.x(0)} y={s.y(Math.min(14, c))} height={s.y(0) - s.y(Math.min(14, c))} />)}{n > 0 && <line className="lab-tangent" x1={s.x(mean)} x2={s.x(mean)} y1={s.t} y2={s.y(0)} />}</>}
      </Plot>
      <Plot label={`The means of ${count(n)} samples. They lie between ${n ? num(lo, 2) : 0} and ${n ? num(hi, 2) : 0}.`} height={220} left={36} x={[-0.5, 8.5]} y={[0, top]} xt={[0, 1, 2, 3, 4, 5, 6, 7, 8]} xName="Mean of a sample of 25" yName="Samples">
        {(s) => <>{bins.map((c, i) => c > 0 && <rect key={i} className="bar on" x={s.x(i * wide) + 0.5} width={Math.max(1, s.x(wide) - s.x(0) - 1)} y={s.y(c)} height={s.y(0) - s.y(c)} />)}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>}
      </Plot>
      <p className="lab-key"><span><i />Households</span><span><i className="over" />Their mean</span><span><i className="on" />All means</span></p>
      <div className="lab-choice"><button className="btn quiet" disabled={guess === null} onClick={() => go(1)}>Draw 1 sample</button><button className="btn quiet" disabled={guess === null} onClick={() => go(100)}>Draw 100 samples</button></div>
    </Play>
  );
}

const all = Array.from({ length: 36 }, (_, i) => means(i + 1));
const miss = all.map((d) => d.filter((v) => Math.abs(v.mean - 2) > 1 + 1e-9).reduce((a, v) => a + v.p, 0));
/** The exact distribution of the mean, with the bell of the theorem over it. */
export function Shape() {
  const [n, setN] = useState(1), [guess, setGuess] = useState<number | null>(null), d = all[n - 1], se = 2 / Math.sqrt(n), top = Math.max(bell(2, 2, se), ...d.map((v) => v.p * n)) * 1.08, [won, reset] = useWon(guess !== null && n === 14, true);
  return (
    <Play task={guess === null ? "How many households must a sample have, so that its mean misses the 2 bottles by more than 1 in fewer than 5% of all samples? Type your guess." : `You guessed ${num(guess, 0)}. Find the smallest sample with less than 5% outside.`} won={won} again={() => { setN(1); setGuess(null); reset(); }}
      tip={guess === null ? "With one household, the bars show the town itself." : n < 14 ? "Too often, the mean is more than 1 bottle away. Take more households." : n === 14 ? "Hold it there for a moment." : "Fewer are enough. Go back a little."}
      win={<><strong>14 households are enough: 4.96% of the samples miss by more than 1.</strong> Compare the bars with the curve. For n = 1, they have nothing in common. For n = 14, the bell fits almost everywhere, although no household follows a bell.</>}
      live={[["Households", n], ["σ of the mean", num(se, 2)], ["More than 1 away", `${num(miss[n - 1] * 100, 2)}%`]]}>
      {guess === null && <Guess name="It takes" unit="households" onSet={setGuess} />}
      <Plot label={`The distribution of the mean of ${n} households with a normal curve over it. More than 1 bottle away from 2 are ${num(miss[n - 1] * 100, 2)}%.`} height={280} left={14} x={[-0.6, 8.4]} y={[0, top]} xt={[0, 1, 2, 3, 4, 5, 6, 7, 8]} xName="Mean of the sample, in bottles">
        {(s) => { const w = Math.max(1.4, ((s.x(1) - s.x(0)) / n) * 0.82); return <>{d.map((v) => v.p > 1e-5 && <rect key={v.mean} className={Math.abs(v.mean - 2) > 1 + 1e-9 ? "bar over" : "bar on"} x={s.x(v.mean) - w / 2} width={w} y={s.y(v.p * n)} height={s.y(0) - s.y(v.p * n)} />)}<path className="lab-tangent ink" d={curve(s, (x) => bell(x, 2, se), [-0.6, 8.4], 140)} /><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>; }}
      </Plot>
      <p className="lab-key"><span><i className="on" />Within 1 bottle</span><span><i className="over" />Farther away</span></p>
      <div className="lab-controls one"><Range name="Households in the sample" shown={`${n}`} value={n} min={1} max={36} disabled={guess === null} onChange={setN} /></div>
    </Play>
  );
}
