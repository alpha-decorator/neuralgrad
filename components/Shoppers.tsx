"use client";
import { useEffect, useState } from "react";
import { middles, nearest, shoppers, starts, type P } from "@/lib/first-look";
import { Plot } from "./Plot";

type Run = { centers: P[]; own: number[]; next: "join" | "move"; done: boolean; rounds: number };
const begin = (k: number, turn: number): Run => ({ centers: starts(k, turn), own: shoppers.map(() => -1), next: "join", done: false, rounds: 0 });
const advance = (r: Run): Run => {
  if (r.done) return r;
  if (r.next === "move") return { ...r, centers: middles(shoppers, r.own, r.centers), next: "join" };
  const own = shoppers.map((p) => nearest(p, r.centers));
  return own.every((o, i) => o === r.own[i]) ? { ...r, done: true } : { ...r, own, next: "move", rounds: r.rounds + 1 };
};
const describe = (c: P) => `${c.x < 6.5 ? "Come rarely" : c.x > 12 ? "Come often" : "Come sometimes"}, spend ${c.y > 75 ? "a lot" : c.y < 40 ? "a little" : "a fair amount"}`;

export function Mark({ g }: { g: number }) {
  if (g === 1) return <rect x={-5} y={-5} width={10} height={10} />;
  if (g === 2) return <path d="M0-7 6.5 5H-6.5Z" />;
  if (g === 3) return <path d="M0-7.5 7.5 0 0 7.5-7.5 0Z" />;
  if (g === 4) return <path d="M-2-6.5H2V-2H6.5V2H2V6.5H-2V2H-6.5V-2H-2Z" />;
  return <circle r={5.5} />;
}

/** K-means, one step at a time. */
export function Shoppers() {
  const [k, setK] = useState(3);
  const [turn, setTurn] = useState(0);
  const [run, setRun] = useState<Run>(() => begin(3, 0));
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play || run.done) return;
    const id = setTimeout(() => setRun(advance), 620);
    return () => clearTimeout(id);
  }, [play, run]);
  const reset = (n: number, t: number) => { setK(n); setTurn(t); setRun(begin(n, t)); setPlay(false); };
  const say = run.done ? `Settled after ${run.rounds} rounds. Nothing changes any more.`
    : run.next === "move" ? "Each shopper joined the closest center. Next, each center moves to the middle of its group."
    : run.rounds ? "The centers moved. Next, every shopper picks the closest one again."
    : `${k} centers start on random shoppers. Next, every shopper joins the closest one.`;
  return (
    <figure className="panel shoppers">
      <div>
        <Plot label="Shoppers by visits a month and spending on each visit" height={430} x={[0, 20]} y={[0, 120]} xt={[0, 5, 10, 15, 20]} yt={[0, 40, 80, 120]} fy={(v) => `$${v}`} xName="Visits a month" yName="Spent on each visit">
          {(s) => <>
            {shoppers.map((p, i) => run.own[i] >= 0 && <line key={i} className={`tie g${run.own[i]}`} x1={s.x(p.x)} y1={s.y(p.y)} x2={s.x(run.centers[run.own[i]].x)} y2={s.y(run.centers[run.own[i]].y)} />)}
            {shoppers.map((p, i) => <g key={i} className={`shopper g${run.own[i]}`} transform={`translate(${s.x(p.x)} ${s.y(p.y)})`}><Mark g={run.own[i]} /></g>)}
            {run.centers.map((c, i) => <g key={`${k}-${turn}-${i}`} className={`center g${i}`} style={{ transform: `translate(${s.x(c.x)}px, ${s.y(c.y)}px)` }}><circle r={15} /><g><Mark g={i} /></g></g>)}
          </>}
        </Plot>
      </div>
      <div className="side">
        <div>
          <h3>How many groups?</h3>
          <div className="pick" role="group" aria-label="Number of groups">{[2, 3, 4, 5].map((n) => <button key={n} aria-pressed={k === n} onClick={() => reset(n, turn)}>{n}</button>)}</div>
        </div>
        <p className="say left" aria-live="polite">{say}</p>
        {run.done && <ul className="named">{run.centers.map((c, i) => <li key={i}><svg className={`shopper g${i}`} viewBox="-9 -9 18 18" aria-hidden><Mark g={i} /></svg>{describe(c)}</li>)}</ul>}
        <div className="row">
          {run.done ? <button className="btn" onClick={() => reset(k, turn + 1)}>Try other starting points</button> : <>
            <button className="btn" disabled={play} onClick={() => setRun(advance(run))}>One step</button>
            <button className="btn quiet" disabled={play} onClick={() => setPlay(true)}>Run to the end</button></>}
        </div>
      </div>
    </figure>
  );
}
