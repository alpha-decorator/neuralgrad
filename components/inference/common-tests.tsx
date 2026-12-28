"use client";
import { useState } from "react";
import { chiOne } from "@/lib/sample";
import { Guess, Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

/** Two stands with 100 guests each. How large must the difference be until the chi-square test speaks up? */
export function TwoStands() {
  const [k, setK] = useState(50), [guess, setGuess] = useState<number | null>(null), e = (50 + k) / 2, x = 2 * (((50 - e) ** 2) / e + ((50 - e) ** 2) / (100 - e)), p = chiOne(x), [won, reset] = useWon(guess !== null && k === 64, true);
  const rows: [string, number, number][] = [["Sweet", 50, k], ["Unsweet", 50, 100 - k]];
  return (
    <Play task={guess === null ? "At the Station, 50 of 100 guests want sweet tea. How many of 100 at the Park must want it, so that the test finds a difference at the 5% level? Type your guess." : `You guessed ${num(guess, 0)}. Find the smallest number above 50 with a p-value below 5%.`} won={won} again={() => { setK(50); setGuess(null); reset(); }}
      tip={guess === null ? "In each field, the large number is the count, and the small one what independence would give." : p >= 0.05 ? "Chance alone could explain this gap quite well." : k > 64 ? "Significant, but a smaller gap is enough." : "Hold it there for a moment."}
      win={<><strong>It takes 64 of 100.</strong> A gap of 13 guests isn’t enough yet: p is 6.4%. With 14, χ² is 4.0 and passes the limit of 3.84. That limit is no stranger. It is 1.96².</>}
      live={[["χ²", num(x, 2)], ["Limit for 5%", "3.84"], ["p-value", `${num(p * 100, 1)}%`]]}>
      {guess === null && <Guess name="At the Park" unit="of 100" onSet={setGuess} />}
      <svg className="lab-cards wide" viewBox="0 0 324 168" role="img" aria-label={`Station: 50 sweet, 50 unsweet. Park: ${k} sweet, ${100 - k} unsweet. Expected: ${num(e, 1)} sweet and ${num(100 - e, 1)} unsweet at each.`}>
        <text className="fig-text soft" x={142} y={16} textAnchor="middle">Station</text><text className="fig-text soft" x={260} y={16} textAnchor="middle">Park</text>
        {rows.map(([n, a, b], r) => <g key={n}><text className="fig-text soft" x={0} y={r * 72 + 62}>{n}</text>{[a, b].map((v, c) => { const x0 = 86 + c * 118, y0 = r * 72 + 26, ex = r ? 100 - e : e; return <g key={c}><rect className={`fig-cell ${v > ex ? "blue" : v < ex ? "orange" : ""}`} style={{ opacity: 0.35 + Math.min(0.65, Math.abs(v - ex) / 12) }} x={x0} y={y0} width={112} height={66} rx={9} /><text className="fig-text" style={{ fontSize: 18 }} x={x0 + 56} y={y0 + 31} textAnchor="middle">{v}</text><text className="fig-text" x={x0 + 56} y={y0 + 52} textAnchor="middle">expected {num(ex, 1)}</text></g>; })}</g>)}
      </svg>
      <p className="lab-key"><span><i className="calm" />More than expected</span><span><i className="over" />Fewer than expected</span></p>
      <div className="lab-controls one"><Range name="Sweet tea at the Park" shown={`${k} of 100`} value={k} min={50} max={80} disabled={guess === null} onChange={setK} /></div>
    </Play>
  );
}
