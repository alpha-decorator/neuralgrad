"use client";
import { useState } from "react";

const rows = [["72", "81", "Ripe"], ["35", "20", "Not ripe"], ["64", "58", "Ripe"], ["18", "47", "Not ripe"]];
const words = [
  { name: "Example", text: "One mango, everything we know about it. One row of the table.", on: (r: number) => r === 1 },
  { name: "Feature", text: "Something you can measure and use as a clue. Here there are two: softness and color.", on: (_: number, c: number) => c < 2 },
  { name: "Label", text: "The answer you want to predict. Somebody tasted these mangoes so that we know it.", on: (_: number, c: number) => c === 2 },
  { name: "Training", text: "Using the whole table, features and labels together, to find a good rule.", on: () => true },
  { name: "Model", text: "The rule that comes out. Give it a new mango’s softness and color, and it fills in the missing label.", on: (r: number, c: number) => r === 4 && c === 2 },
];

export function Words() {
  const [at, setAt] = useState(0);
  const w = words[at], body = at === 4 ? [...rows, ["51", "66", "Ripe?"]] : [...rows, ["", "", ""]];
  return (
    <figure className="panel small words">
      <table>
        <thead><tr><th>Softness</th><th>Yellowness</th><th>Verdict</th></tr></thead>
        <tbody>{body.map((r, i) => <tr key={i} aria-hidden={!r[0] || undefined}>{r.map((v, c) => <td key={c} className={v && w.on(i, c) ? "lit" : ""}>{v || "\u00a0"}</td>)}</tr>)}</tbody>
      </table>
      <div>
        <div className="pick" role="group" aria-label="Words to know">{words.map((q, i) => <button key={q.name} aria-pressed={at === i} onClick={() => setAt(i)}>{q.name}</button>)}</div>
        <p className="def" aria-live="polite"><strong>{w.name}</strong>{w.text}</p>
      </div>
    </figure>
  );
}
