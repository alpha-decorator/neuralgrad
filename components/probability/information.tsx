"use client";
import { useState } from "react";
import { cross, entropy } from "@/lib/chance";
import { Plot } from "../Plot";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

const h = (p: number) => entropy([p, 1 - p]);
/** Two drinks: when is the next order hardest to guess? */
export function TwoDrinks() {
  const [c, setC] = useState(90), [guess, setGuess] = useState<number | null>(null), p = c / 100, [won, reset] = useWon(guess !== null && c === 50, true);
  return (
    <Play task={guess === null ? "90% order tea and 10% coffee. The entropy is 0.47 bits. How large can it become with two drinks, if you change the shares? Type your guess." : `You guessed ${num(guess, 2)} bits. Now change the share of tea until the entropy is as large as possible.`} won={won} again={() => { setC(90); setGuess(null); reset(); }}
      tip={c > 95 || c < 5 ? "Almost everybody orders the same. There is hardly anything to report." : "The curve shows the entropy for every share."}
      win={<><strong>With 50 to 50, the entropy is 1 bit, and more isn’t possible with two drinks.</strong> At 0% and 100%, it is 0: a result that is certain is no news.</>}
      live={[["Tea", `${c}%`], ["Coffee", `${100 - c}%`], ["Entropy", num(h(p), 2) === "1" ? "1 bit" : `${num(h(p), 2)} bits`]]}>
      {guess === null && <Guess name="At most" unit="bits" onSet={setGuess} />}
      <Plot label={`The entropy of two drinks over the share of tea. At ${c}% it is ${num(h(p), 2)} bits.`} height={260} left={36} x={[0, 1]} y={[0, 1.08]} xt={[0, 0.25, 0.5, 0.75, 1]} fx={(v) => `${v * 100}%`} yt={[0, 0.5, 1]} fy={(v) => String(v)} xName="Share of tea" yName="Entropy in bits">
        {(s) => <>{guess !== null && <path className="line" d={Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${s.x(i / 100).toFixed(1)} ${s.y(h(i / 100)).toFixed(1)}`).join("")} />}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><line className="lab-drop" x1={s.x(p)} x2={s.x(p)} y1={s.y(h(p))} y2={s.y(0)} /><circle className="mark-line" cx={s.x(p)} cy={s.y(h(p))} r={7} /></>}
      </Plot>
      <div className="lab-controls one"><Range name="Share of tea" shown={`${c}%`} value={c} min={0} max={100} step={5} disabled={guess === null} onChange={setC} /></div>
    </Play>
  );
}

const P = [0.5, 0.3, 0.2], names = ["Tea", "Chai", "Coffee"];
/** Teach the model: bring its beliefs to reality, and the waste disappears. */
export function Teach() {
  const [w, setW] = useState([2, 3, 5]), sum = w[0] + w[1] + w[2], Q = w.map((v) => v / sum), kl = cross(P, Q) - entropy(P), [won, reset] = useWon(kl < 1e-9, true);
  return (
    <Play task="The filled bars are what people really order, the outlined ones what the model believes. Change the beliefs until no bit is wasted." won={won} again={() => { setW([2, 3, 5]); reset(); }}
      tip={Q[0] < 0.4 ? "Tea is the most frequent drink. A model that doesn’t expect it pays often." : kl < 0.02 ? "Almost. The last bit of waste is the hardest to see." : "The entropy stays, whatever you do. Only the waste changes."}
      win={<><strong>The waste is 0, and the price has come down to the entropy of 1.49 bits.</strong> Less isn’t possible. When a classifier or a language model is trained, the same thing happens: its loss pulls its beliefs toward reality.</>}
      live={[["Entropy of reality", `${num(entropy(P), 2)} bits`], ["KL divergence", `${kl.toFixed(2)} bits`], ["Cross-entropy", `${num(cross(P, Q), 2)} bits`]]}>
      <Plot label={`Three pairs of bars. Reality: tea 50%, chai 30%, coffee 20%. The model: ${Q.map((q, i) => `${names[i].toLowerCase()} ${num(q * 100, 0)}%`).join(", ")}.`} height={260} left={46} x={[-0.6, 2.6]} y={[0, 0.85]} xt={[]} yt={[0, 0.25, 0.5, 0.75]} fy={(v) => `${v * 100}%`} yName="Probability" xName=" ">
        {(s) => { const u = (s.x(1) - s.x(0)) * 0.36; return <>{P.map((p, i) => <g key={i}><rect className="bar on" x={s.x(i) - u - 2} width={u} y={s.y(p)} height={s.y(0) - s.y(p)} /><rect fill="none" stroke="var(--orange)" strokeWidth={2.5} x={s.x(i) + 3} width={u - 2} y={s.y(Q[i])} height={s.y(0) - s.y(Q[i])} /><text className="lab-label" x={s.x(i)} y={s.y(0) + 22} textAnchor="middle">{names[i]}</text></g>)}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>; }}
      </Plot>
      <p className="lab-key"><span><i className="on" />Reality P</span><span><i className="hollow" />Model Q</span></p>
      <div className="lab-controls">{names.map((n, i) => <Range key={n} name={`Weight of ${n.toLowerCase()} in the model`} shown={`${w[i]}, so ${num(Q[i] * 100, 0)}%`} value={w[i]} min={1} max={10} onChange={(v) => setW(w.map((o, k) => (k === i ? v : o)))} />)}</div>
    </Play>
  );
}
