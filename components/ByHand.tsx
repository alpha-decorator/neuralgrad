"use client";
import { useState } from "react";

/** A calculation that opens one line at a time. The lines are already HTML, made on the server with lib/say.ts. */
export function ByHand({ task, lines, done }: { task: string; lines: { name: string; line: string }[]; done: string }) {
  const [n, setN] = useState(1), all = n >= lines.length;
  return (
    <figure className="panel small by-hand">
      <figcaption>{task}</figcaption>
      <ol aria-live="polite">{lines.map((l, i) => <li key={i} className={i < n ? undefined : "later"}><b dangerouslySetInnerHTML={{ __html: l.name }} />{i < n && <span className={i ? "swap-in" : undefined} dangerouslySetInnerHTML={{ __html: l.line }} />}</li>)}</ol>
      <div className="panel-foot">
        <p>{all ? done : `Line ${n} of ${lines.length}`}</p>
        {all ? <button className="btn quiet" onClick={() => setN(1)}>Start again</button> : <button className="btn" onClick={() => setN(n + 1)}>Next line</button>}
      </div>
    </figure>
  );
}
