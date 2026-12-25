"use client";
import { useState } from "react";

const steps = ["Pour the water into the cup", "Take the tea bag out", "Boil the water", "Wait three minutes", "Put a tea bag in the cup"];
const [POUR, OUT, BOIL, WAIT, BAG] = [0, 1, 2, 3, 4];

/** Follows the steps exactly as given, the way a computer would. */
function make(order: number[]) {
  const done = new Set<number>();
  for (const s of order) {
    if (s === POUR && !done.has(BOIL)) return "The water went in cold. It was boiled later, but by then the kettle was empty.";
    if (s === WAIT && !done.has(POUR)) return "It waited three minutes for a cup with no water in it.";
    if (s === WAIT && !done.has(BAG)) return "It waited three minutes for a cup of plain hot water.";
    if (s === OUT && !done.has(BAG)) return "It tried to take out a tea bag that wasn’t there, and stopped.";
    if (s === OUT && !done.has(WAIT)) return "The tea bag came straight out again. That’s hot water with a hint of tea.";
    done.add(s);
  }
  return "";
}

export function Recipe() {
  const [order, setOrder] = useState<number[]>([]);
  const [ran, setRan] = useState(false);
  const wrong = ran ? make(order) : "";
  const reset = () => { setOrder([]); setRan(false); };
  return (
    <figure className="panel small">
      <h3>Give the instructions for a cup of tea</h3>
      <p className="hint">Choose the steps in order. The computer will do exactly what you say.</p>
      <div className="tea">
        {steps.map((s, i) => {
          const n = order.indexOf(i);
          return <button key={s} aria-pressed={n >= 0} disabled={ran} onClick={() => setOrder((o) => (n >= 0 ? o.filter((k) => k !== i) : [...o, i]))}><b>{n >= 0 ? n + 1 : ""}</b>{s}</button>;
        })}
      </div>
      <div className="panel-foot">
        <p aria-live="polite">{ran ? (wrong ? <><strong>No tea.</strong> {wrong}</> : <><strong>A good cup of tea.</strong> You wrote an algorithm.</>) : `${order.length} of 5 steps chosen`}</p>
        {ran ? <button className="btn quiet" onClick={reset}>Try again</button> : <button className="btn" disabled={order.length < 5} onClick={() => setRan(true)}>Run it</button>}
      </div>
    </figure>
  );
}
