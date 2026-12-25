"use client";
import { Pick } from "./Pick";
import { useState } from "react";

/** What goes in and what comes out, for a traditional algorithm and for machine learning. */
export function Swap() {
  const [ml, setMl] = useState(false);
  const box = (name: string, x: number, y: number, cls = "") => (
    <g className={`block ${cls}`} style={{ transform: `translate(${x}px, ${y}px)` }}><rect width={128} height={56} rx={16} /><text x={64} y={35} textAnchor="middle">{name}</text></g>
  );
  return (
    <figure className="swap">
      <svg viewBox="0 0 480 200" role="img" aria-label={ml ? "Machine learning: data and answers go in, rules come out." : "Traditional algorithm: data and rules go in, answers come out."}>
        <path className="wire" d="M136 50C170 50 165 100 192 100M136 150C170 150 165 100 192 100M288 100H344M338 95l6 5-6 5" />
        <path className="flow" d="M136 50C170 50 165 100 190 100M136 150C170 150 165 100 190 100" /><path className="flow out" d="M292 100H338" />
        <rect className="machine" x={192} y={56} width={96} height={88} rx={22} /><text x={240} y={106} textAnchor="middle">Computer</text>
        {box("Data", 4, 22)}
        {box("Rules", ml ? 348 : 4, ml ? 72 : 122, ml ? "out" : "")}
        {box("Answers", ml ? 4 : 348, ml ? 122 : 72, ml ? "" : "out")}
      </svg>
      <Pick label="Compare" items={["Traditional algorithm", "Machine learning"]} at={ml ? 1 : 0} onPick={(i) => setMl(i === 1)} />
      <p className="say" aria-live="polite">{ml ? "You give it examples with their answers. It works out the rules." : "A person writes the rules. The computer follows them."}</p>
    </figure>
  );
}
