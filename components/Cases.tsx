"use client";
import { useState } from "react";

type Dial = { name: string; min: number; max: number; step?: number; start: number; show: (v: number) => string };
type Num = { name: string; dials: [Dial, Dial]; ask: string; out: (a: number, b: number) => string; why: string };
type Kind = { name: string; dials: [Dial, Dial]; ask: string; kinds: string[]; score: (a: number, b: number) => number[]; why: string };

const n = (v: number) => Math.round(v).toLocaleString("en-US");
const level = (v: number) => (v < 3 ? "Low" : v < 7 ? "Medium" : "High");
const numbers: Num[] = [
  { name: "Delivery", ask: "Minutes until it arrives", dials: [{ name: "Distance", min: 1, max: 15, start: 4, show: (v) => `${v} mi` }, { name: "Traffic", min: 0, max: 10, start: 3, show: level }], out: (a, b) => `${n(8 + a * 2.6 * (1 + b * 0.12))} min`, why: "Traffic matters more the further you drive. The two inputs work together." },
  { name: "Energy", ask: "Electricity a town needs", dials: [{ name: "Temperature", min: 20, max: 105, start: 65, show: (v) => `${v} °F` }, { name: "Homes", min: 1000, max: 20000, step: 500, start: 8000, show: n }], out: (a, b) => `${n((b / 1000) * (0.9 + ((a - 65) / 32) ** 2))} MW`, why: "Demand rises when it is cold and when it is hot. The best answer isn’t always a straight line." },
  { name: "Harvest", ask: "Wheat from one acre", dials: [{ name: "Rain in the season", min: 2, max: 40, start: 12, show: (v) => `${v} in` }, { name: "Soil quality", min: 0, max: 10, start: 5, show: level }], out: (a, b) => `${n(Math.max(3, (28 + b * 4) * (1 - ((a - 21) / 24) ** 2)))} bushels`, why: "Too little rain is bad, and so is too much." },
  { name: "Ice cream", ask: "Scoops sold in a day", dials: [{ name: "Temperature", min: 40, max: 105, start: 78, show: (v) => `${v} °F` }, { name: "Price of a scoop", min: 1, max: 8, step: 0.5, start: 3, show: (v) => `$${v.toFixed(2)}` }], out: (a, b) => n(Math.max(0, (a - 45) * 9) * Math.exp(-b * 0.18)), why: "A shop uses this to decide how much to make, and what to charge." },
];
const near = (a: number, b: number, c: [number, number][], w = 1) => { const e = c.map(([x, y]) => Math.exp(-w * ((a - x) ** 2 + (b - y) ** 2))), t = e.reduce((p, q) => p + q, 0); return e.map((v) => v / t); };
const two = (z: number) => { const p = 1 / (1 + Math.exp(-z)); return [p, 1 - p]; };
const kinds: Kind[] = [
  { name: "Email", ask: "Which folder?", kinds: ["Spam", "Inbox"], dials: [{ name: "Links in the email", min: 0, max: 12, start: 2, show: String }, { name: "Pushy words", min: 0, max: 10, start: 1, show: String }], score: (a, b) => two(0.45 * a + 0.7 * b - 4.2), why: "One link means little. Links and pushy words together are a strong sign." },
  { name: "Payment", ask: "Is it really you?", kinds: ["Fraud", "Normal"], dials: [{ name: "Amount", min: 5, max: 2000, step: 5, start: 60, show: (v) => `$${n(v)}` }, { name: "Distance from home", min: 0, max: 5000, step: 50, start: 100, show: (v) => `${n(v)} mi` }], score: (a, b) => two(a / 450 + b / 900 - 4.3), why: "A bank checks this in the moment between your tap and the beep." },
  { name: "Bird", ask: "Who is singing?", kinds: ["Owl", "Pigeon", "Sparrow"], dials: [{ name: "Pitch of the call", min: 0, max: 10, step: 0.5, start: 7, show: (v) => (v < 3.5 ? "Deep" : v < 7 ? "Middle" : "High") }, { name: "Notes a second", min: 0, max: 10, step: 0.5, start: 7, show: String }], score: (a, b) => near(a, b, [[2.5, 1], [1.5, 4.5], [8, 7.5]], 0.16), why: "Three possible answers, so this one is multiclass." },
  { name: "Factory", ask: "Ship it or not?", kinds: ["Good", "Faulty"], dials: [{ name: "Width is off by", min: 0, max: 10, start: 1, show: (v) => `${(v / 10).toFixed(1)} mm` }, { name: "Scratches", min: 0, max: 8, start: 0, show: String }], score: (a, b) => two(4 - 0.75 * a - 0.9 * b), why: "Many small flaws can be as bad as one large one." },
];

/** Real-world problems with two inputs to turn. The formulas are made up, and the page says so. */
export function Cases({ kind }: { kind: "number" | "category" }) {
  const list: (Num | Kind)[] = kind === "number" ? numbers : kinds;
  const [at, setAt] = useState(0);
  const [v, setV] = useState(list.map((c) => c.dials.map((d) => d.start)));
  const c = list[at], [a, b] = v[at], sc = "kinds" in c ? c.score(a, b) : null, top = sc ? sc.indexOf(Math.max(...sc)) : 0;
  return (
    <figure className="panel small cases">
      <div className="pick" role="group" aria-label="Case">{list.map((q, i) => <button key={q.name} aria-pressed={at === i} onClick={() => setAt(i)}>{q.name}</button>)}</div>
      <div className="case-body">
        <div>
          {c.dials.map((d, i) => <div className="slider" key={c.name + d.name}>
            <label htmlFor={`dial-${i}`}>{d.name} <strong>{d.show(v[at][i])}</strong></label>
            <input id={`dial-${i}`} type="range" min={d.min} max={d.max} step={d.step ?? 1} value={v[at][i]} aria-valuetext={d.show(v[at][i])} onChange={(e) => setV(v.map((r, j) => (j === at ? r.map((o, k) => (k === i ? +e.target.value : o)) : r)))} style={{ "--fill": `${((v[at][i] - d.min) / (d.max - d.min)) * 100}%` } as React.CSSProperties} />
          </div>)}
        </div>
        <div className="case-out">
          <span>{c.ask}</span>
          <strong aria-live="polite">{"kinds" in c ? c.kinds[top] : c.out(a, b)}</strong>
          {sc && "kinds" in c && <ul>{c.kinds.map((k, i) => <li key={k} className={i === top ? "top" : ""}><span>{k}</span><i><b style={{ transform: `scaleX(${sc[i]})` }} /></i><span>{Math.round(sc[i] * 100)}%</span></li>)}</ul>}
        </div>
      </div>
      <p className="hint">{c.why}</p>
    </figure>
  );
}
