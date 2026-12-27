"use client";
import { useState } from "react";
import { clamp, Handle, Plot } from "../Plot";
import { Arrow, Play, useWon } from "../math/kit";
import { num } from "../algebra/kit";

/** Dial, water and complaints on three scales. The arrows show what half a step of the dial does. */
export function ThreeScales() {
  const [x, setX] = useState(2), t = 60 + 5 * x, k = (x - 5) ** 2 + 4, link = (2 * (t - 85)) / 25, all = 5 * link, [won, reset] = useWon(x === 3, true);
  const go = (v: number) => setX(clamp(Math.round(v * 2) / 2, 0, 8) + 0);
  const rows: [name: string, from: number, to: number, marks: number[], at: number, change: number, tail: string][] = [["Dial", 0, 8, [0, 2, 4, 6, 8], x, 0.5, ""], ["Water, °C", 60, 100, [60, 70, 80, 90, 100], t, 2.5, ""], ["Complaints", 0, 30, [0, 10, 20, 30], k, all / 2, ""]];
  return (
    <Play task="Find the dial position at which the slope from the dial to the complaints is −4." won={won} again={() => { setX(2); reset(); }}
      tip="Drag the point on the first scale. The orange arrows show where half a step would lead if the slope stayed the same."
      win={<><strong>At position 3, the chain is 5 · (−0.8) = −4.</strong> The first link is always 5. The second one depends on where you are, and it changed the whole product.</>}
      live={[["Dial to water", "5"], ["Water to complaints", num(link)], ["Dial to complaints", `5 · ${link < 0 ? `(${num(link)})` : num(link)} = ${num(all)}`]]}>
      <Plot label="Three scales: the dial, the water and the complaints" height={330} left={14} x={[0, 1]} y={[0, 3]}>
        {(s) => rows.map(([name, a, b, marks, at, by], i) => {
          const y = 62 + i * 108, p = (v: number) => s.l + 6 + ((v - a) / (b - a)) * (s.r - s.l - 20), c = p(at);
          return <g key={name}>
            <text className="lab-label" x={s.l} y={y - 34}>{name}: {num(at)}</text>
            <line className="lab-way" x1={p(a)} x2={p(b)} y1={y} y2={y} />
            {marks.map((v) => <g key={v}><line className="lab-way" x1={p(v)} x2={p(v)} y1={y - 5} y2={y + 5} /><text className="lab-small" x={p(v)} y={y + 28} textAnchor="middle">{v}</text></g>)}
            {Math.abs(by) > 1e-9 && at + by <= b && <Arrow from={[c, y - 19]} to={[p(at + by), y - 19]} tone="orange" />}
            {i ? <circle className={i === 1 ? "mark-line" : x === 3 ? "mark-best" : "mark-data"} cx={c} cy={y} r={8} />
              : <Handle cx={c} cy={y} label="Dial" value={x} min={0} max={8} text={`${x}`} onDrag={(q) => go(((q - s.l - 6) / (s.r - s.l - 20)) * 8)} onKey={(dx, dy) => go(x + (dx + dy) / 2)} />}
          </g>;
        })}
      </Plot>
    </Play>
  );
}

const asks: [name: string, answer: number, ask: string, help: string][] = [
  ["e", -8, "L = e², and e is −4. If e grows a little, how fast does L change?", "The slope of e² is 2e. Put in e = −4."],
  ["p", -8, "e = p − 7. How fast does L change with p?", "If p grows by 1, e grows by 1 too. Multiply the last slope by 1."],
  ["b", -8, "p = w · 2 + b. How fast does L change with b?", "If b grows by 1, p grows by 1 too."],
  ["w", -16, "p = w · 2 + b. How fast does L change with w?", "If w grows by 1, p grows by 2. Multiply the slope of p by 2."],
];
/** The learner passes the slopes back through the graph, one link at a time. */
export function BackGraph() {
  const [n, setN] = useState(0), [text, setText] = useState(""), [miss, setMiss] = useState(false), [won, reset] = useWon(n === 4), q = asks[n], done = asks.slice(0, n).map((a) => a[0]);
  const check = () => { const v = Number(text.trim().replace(",", ".").replace("−", "-")); if (!text.trim() || !Number.isFinite(v)) return; if (v === q[1]) { setN(n + 1); setMiss(false); setText(""); } else setMiss(true); };
  const at: Record<string, [x: number, y: number, value: string]> = { w: [0.07, 0.8, "1"], b: [0.07, 0.24, "1"], p: [0.37, 0.52, "3"], e: [0.65, 0.52, "−4"], L: [0.93, 0.52, "16"] };
  const links: [from: string, to: string][] = [["e", "L"], ["p", "e"], ["b", "p"], ["w", "p"]];
  return (
    <Play task={q ? q[2] : "All four slopes are known."} won={won} again={() => { setN(0); setText(""); setMiss(false); reset(); }}
      tip={miss ? `Not yet. ${q?.[3]}` : "The numbers in the circles come from the forward pass. The slopes go below them, from right to left."}
      win={<><strong>The slopes are −16 for w and −8 for b.</strong> You used the −8 of p for both of them, and you worked it out only once. That is the whole idea of backpropagation.</>}
      live={asks.map((a, i) => [`Slope for ${a[0]}`, i < n ? num(a[1]) : "?"])}>
      <Plot label="Graph of the calculation: w and b lead to p, then to e, then to the loss L" height={250} left={12} x={[0, 1]} y={[0, 1]}>
        {(s) => <>
          {links.map(([a, b]) => { const p = at[a], r = at[b], x1 = s.x(p[0]), y1 = s.y(p[1]), x2 = s.x(r[0]), y2 = s.y(r[1]), l = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / l, v = (y2 - y1) / l, ok = done.includes(a), i: [number, number] = [x1 + u * 24, y1 + v * 24], o: [number, number] = [x2 - u * 24, y2 - v * 24]; return <Arrow key={a} from={ok ? o : i} to={ok ? i : o} tone={ok ? "green" : "ink"} faint={!ok} />; })}
          {Object.entries(at).map(([k, [x, y, v]]) => <g key={k}>
            <circle className={`node-dot${done.includes(k) ? " done" : q?.[0] === k ? " now" : ""}`} cx={s.x(x)} cy={s.y(y)} r={22} /><text className="lab-label" x={s.x(x)} y={s.y(y) + 5} textAnchor="middle">{v}</text><text className="lab-label" x={s.x(x)} y={s.y(y) - 30} textAnchor="middle">{k}</text>
            {done.includes(k) && <text className="lab-label swap-in" style={{ fill: "var(--green)" }} x={s.x(x)} y={s.y(y) + 42} textAnchor="middle">{num(asks.find((a) => a[0] === k)![1])}</text>}
          </g>)}
        </>}
      </Plot>
      {q && <form className="lab-guess" style={{ margin: "14px 0 0" }} onSubmit={(e) => { e.preventDefault(); check(); }}><label>Slope for {q[0]} <input value={text} inputMode="text" autoComplete="off" onChange={(e) => setText(e.target.value)} /></label><button className="btn">Check</button></form>}
    </Play>
  );
}
