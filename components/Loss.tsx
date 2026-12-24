"use client";
import { useState } from "react";
import type { Formulas } from "@/lib/formulas";
import { houses, X } from "@/lib/data";
import { at, sse } from "@/lib/stats";
import { curve, Dots, money, Plot } from "./Plot";
import { Tex } from "./Tex";

// Deliberately not the best line, so the misses are easy to see.
const line = { a: 110, b: 0.1 }, n = houses.length, pick = 11, h = houses[pick];
const said = Math.round(at(line, h.x)), miss = h.y - said, sq = miss * miss;
const total = Math.round(sse(houses, line)), mean = total / n;
const num = (v: number) => Math.round(v).toLocaleString("en-US");

const steps = [
  { id: "y", title: "The real price", text: "Take house number 12. y is what it actually sold for.", sum: `y = ${h.y}` },
  { id: "yhat", title: "What the line says", text: "The hat means “predicted”. For the same house, this line expects a lower price.", sum: `ŷ = ${said}` },
  { id: "minus", title: "The residual", text: "Real price minus predicted price. This is how far the line missed.", sum: `${h.y} − ${said} = ${miss}` },
  { id: "square", title: "The squared loss", text: "Multiply the miss by itself. It can’t be negative now, and a miss twice as big costs four times as much.", sum: `${miss}² = ${num(sq)}` },
  { id: "sum", title: "Add up every house", text: "The Σ sign means “add these up”. Here, from the first house to the fourteenth.", sum: `Σ = ${num(total)}` },
  { id: "mean", title: "Take the average", text: "Divide by n, the number of houses. The result is the mean squared error, or MSE, one of the most used losses in machine learning. Its square root is the typical miss you saw earlier.", sum: `${num(total)} ÷ ${n} = ${num(mean)}, and √${num(mean)} ≈ ${money(Math.sqrt(mean))}` },
] as const;

export function Loss({ f }: { f: Pick<Formulas, "L" | "mean" | "sum" | "y" | "yhat" | "minus" | "open" | "close" | "square"> }) {
  const [i, setI] = useState(0);
  const step = steps[i];
  const piece = (id: (typeof steps)[number]["id"]) => {
    const k = steps.findIndex((s) => s.id === id);
    return <button className="piece" aria-label={steps[k].title} aria-pressed={k === i} data-seen={k < i || undefined} onClick={() => setI(k)}><Tex html={f[id]} /></button>;
  };
  return (
    <figure className="panel loss">
      <div className="formula" role="group" aria-label="Mean squared error, piece by piece">
        <Tex html={f.L} />{piece("mean")}{piece("sum")}<Tex html={f.open} />{piece("y")}{piece("minus")}{piece("yhat")}<Tex html={f.close} />{piece("square")}
      </div>
      <div className="loss-body">
        <Plot label={`${step.title}: ${step.sum}`} height={330} x={X} y={[0, 600]} xt={[500, 1000, 1500, 2000, 2500]} yt={[0, 200, 400, 600]} xName="Size, sq ft" yName="Sale price">
          {(s) => {
            const all = i === 4, side = s.y(0) - s.y(Math.sqrt(mean));
            return <>
              <g clipPath={s.clip}>
                {houses.map((p, k) => {
                  if (i < 3 || i === 5 || (!all && k !== pick)) return null;
                  const y1 = s.y(p.y), y2 = s.y(at(line, p.x)), d = Math.abs(y1 - y2);
                  return <rect key={k} className="square strong" x={y1 < y2 ? s.x(p.x) - d : s.x(p.x)} y={Math.min(y1, y2)} width={d} height={d} />;
                })}
                {i === 5 && <rect className="square strong" x={(s.l + s.r) / 2 - side / 2} y={s.b - side - 24} width={side} height={side} />}
                {i > 0 && <path className="line draw" pathLength={1} d={curve(s, (x) => at(line, x), X, 1)} />}
                {houses.map((p, k) => (all || (k === pick && (i === 2 || i === 3))) && <line key={k} className="miss" x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(at(line, p.x))} />)}
              </g>
              <g opacity={all ? 1 : 0.28}><Dots pts={houses} s={s} /></g>
              {i < 4 && <circle className="mark-data" cx={s.x(h.x)} cy={s.y(h.y)} r={8} />}
              {i === 1 && <circle className="mark-line" cx={s.x(h.x)} cy={s.y(said)} r={8} />}
              {i === 0 && <text className="note" x={s.x(h.x) - 16} y={s.y(h.y) - 14} textAnchor="end">{money(h.y)}</text>}
              {i === 1 && <text className="note" x={s.x(h.x) - 6} y={s.y(said) + 32} textAnchor="middle">{money(said)}</text>}
              {i === 2 && <text className="note" x={s.x(h.x) + 12} y={s.y((h.y + said) / 2) + 5}>{money(miss)}</text>}
              {i === 5 && <text className="note" x={(s.l + s.r) / 2 + side / 2 + 12} y={s.b - 24 - side / 2 + 5}>The average square</text>}
            </>;
          }}
        </Plot>
        <div className="step" aria-live="polite">
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          <p className="sum">{step.sum}</p>
          <div className="row">
            <button className="btn quiet" disabled={!i} onClick={() => setI(i - 1)}>Back</button>
            <button className="btn" onClick={() => setI((i + 1) % steps.length)}>{i === steps.length - 1 ? "Start again" : "Next piece"}</button>
          </div>
        </div>
      </div>
    </figure>
  );
}
