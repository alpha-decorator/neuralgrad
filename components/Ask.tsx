"use client";
import { useEffect, useState, type ReactNode } from "react";
import { answered, keyOf, saveAnswer } from "@/lib/place";

/** One question. The answer, and anything passed as children, appears after a choice. */
export function Ask({ q, options, right, why, onPick, children }: { q: string; options: string[]; right: number; why: string; onPick?: () => void; children?: ReactNode }) {
  const [pick, setPick] = useState<number | null>(null);
  const known = pick !== null, id = keyOf("ask", q + options.join());
  useEffect(() => { const was = answered(id); if (was !== null && options[+was]) setPick(+was); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="ask-box">
      <fieldset className="ask">
        <legend>{q}</legend>
        {options.map((o, i) => (
          <button key={o} disabled={known} className={known ? (i === right ? "right" : i === pick ? "wrong" : "") : ""} onClick={() => { setPick(i); saveAnswer(id, `${i}`); onPick?.(); }}>
            {o}{known && i === right && <em>Correct</em>}{known && i === pick && i !== right && <em>Your answer</em>}
          </button>
        ))}
      </fieldset>
      <div aria-live="polite">{known && <div className="answer"><p>{why}</p>{children}<button type="button" className="btn quiet again" onClick={() => { setPick(null); saveAnswer(id, null); }}>Try again</button></div>}</div>
    </div>
  );
}
