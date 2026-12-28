"use client";
import { useState } from "react";
import { Plot } from "../Plot";
import { Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

/** The margins stay, and only the inside of the table moves. */
export function Inside() {
  const [c, setC] = useState(45), p = c / 100, cov = p - 0.3, rho = cov / Math.sqrt(0.24 * 0.25), cells = [[0.4 - (0.5 - p), 0.5 - p], [0.6 - p, p]], [won, reset] = useWon(c === 30, true);
  return (
    <Play task="60% of the guests order sugar, and 50% order cake. These totals stay. Move the guests inside the table until sugar tells you nothing about cake." won={won} again={() => { setC(45); reset(); }}
      tip={cov > 0 ? "Most guests with sugar also take cake. If you know the one, you can guess the other." : cov < 0 ? "Now sugar and cake avoid each other. That tells you something too." : "Hold it there for a moment."}
      win={<><strong>With 30%, the covariance is 0.</strong> This is 0.6 times 0.5, the product of the two totals. With sugar or without it, half of the guests take cake. The totals never told you this. Only the inside did.</>}
      live={[["Cake, given sugar", `${num((p / 0.6) * 100, 1)}%`], ["Cake, given no sugar", `${num(((0.5 - p) / 0.4) * 100, 1)}%`], ["Covariance", num(cov, 2)], ["Correlation", num(rho, 2)]]}>
      <Plot label={`A table with four cells. Sugar and cake ${num(p, 2)}, sugar without cake ${num(0.6 - p, 2)}, cake without sugar ${num(0.5 - p, 2)}, neither ${num(p - 0.1, 2)}.`} height={270} left={84} x={[0, 2.5]} y={[0, 2.35]}>
        {(s) => <>{cells.map((r, y) => r.map((v, x) => <g key={`${x}${y}`}><rect className="lab-boxes" style={{ fillOpacity: 0.25 + v * 1.6, stroke: "none" }} x={s.x(x) + 2} width={s.x(1) - s.x(0) - 4} y={s.y(y + 1) + 2} height={s.y(0) - s.y(1) - 4} rx={8} /><text className="lab-label" x={s.x(x + 0.5)} y={s.y(y + 0.5) + 5} textAnchor="middle">{num(v, 2)}</text></g>))}
          {["No cake", "Cake"].map((n, i) => <text key={n} className="lab-small" x={s.x(i + 0.5)} y={s.y(2) - 10} textAnchor="middle">{n}</text>)}{["No sugar", "Sugar"].map((n, i) => <text key={n} className="lab-small" x={s.l - 12} y={s.y(i + 0.5) + 5} textAnchor="end">{n}</text>)}
          <text className="lab-small" x={s.x(2.25)} y={s.y(2) - 10} textAnchor="middle">All</text>{["0.4", "0.6"].map((n, i) => <text key={n} className="lab-label" x={s.x(2.25)} y={s.y(i + 0.5) + 5} textAnchor="middle">{n}</text>)}</>}
      </Plot>
      <div className="lab-controls one"><Range name="Sugar and cake together" shown={`${c}%`} value={c} min={10} max={50} step={5} onChange={setC} /></div>
    </Play>
  );
}
