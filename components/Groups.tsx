"use client";
import { useState, type ReactNode } from "react";
import { nearest, shoppers, type P } from "@/lib/first-look";
import { areas, centers, closest, crowd, groupOf, groups } from "@/lib/play";
import { clamp, Handle, Plot, type Scale } from "./Plot";
import { Mark } from "./Shoppers";

const axes = { x: [0, 20] as [number, number], y: [0, 120] as [number, number], xt: [0, 5, 10, 15, 20], yt: [0, 40, 80, 120], fy: (v: number) => `$${v}`, xName: "Visits a month", yName: "Spent on each visit" };
const Shop = ({ s, p, g, cls = "", k = 1, wait }: { s: Scale; p: P; g: number; cls?: string; k?: number; wait?: number }) => (
  <g transform={`translate(${s.x(p.x)} ${s.y(p.y)}) scale(${k})`}><g className={`shopper g${g} ${cls}`} style={wait === undefined ? undefined : { animationDelay: `${wait}ms` }}><Mark g={g} /></g></g>
);
const Key = ({ g }: { g: number }) => <svg className={`shopper g${g}`} viewBox="-9 -9 18 18" aria-hidden><Mark g={g} /></svg>;
const easy: P = { x: 15.6, y: 34 }, hard: P = { x: 5.8, y: 69 };

/** From groups you can see, to newcomers you can place, to a crowd that needs an algorithm. */
export function Groups() {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const go = (n: number) => { setAt(n); setPick(null); };
  const newcomer = at === 2 ? easy : at === 3 ? hard : null;
  const names = <div className="choose">{groups.map((t, g) => <button key={t} disabled={pick !== null} aria-pressed={pick === g} onClick={() => setPick(g)}><Key g={g} />{t}</button>)}</div>;
  const say: { title: string; body: ReactNode; next?: string }[] = [
    { title: "How many groups do you see?", body: pick === null
      ? <div className="choose short">{[2, 3, 4].map((q) => <button key={q} onClick={() => setPick(q)}>{q}</button>)}</div>
      : <p>{pick === 3 ? "Three. " : "Look again: there are three clumps. "}Nobody told you what the groups were. Finding them yourself is called <strong>clustering</strong>.</p>, next: "Name the groups" },
    { title: "Now the groups have names", body: <><ul className="named">{groups.map((t, g) => <li key={t}><Key g={g} />{t}</li>)}</ul><p>From here the question changes. The groups are known, and new shoppers keep coming.</p></>, next: "A new shopper arrives" },
    { title: "Which group is this one in?", body: <>{names}{pick !== null && <p>{pick === 1 ? "Yes, and it was easy. " : "It sits right among the shoppers who come often and spend little. "}Putting a new case into a known group is <strong>classification</strong>.</p>}</>, next: "Another one arrives" },
    { title: "And this one?", body: <>{names}{pick !== null && <p>{pick === 1 ? "Few people would say that. It lies between the other two groups. " : `A fair choice, but someone else would say “${groups[pick ? 0 : 2].toLowerCase()}”. `}Without an exact rule, two people give two answers.</p>}</>, next: "240 arrive at once" },
    { title: pick === null ? "Nobody can place 240 by hand" : "All 240 sorted", body: pick === null
      ? <p>It would take hours, and the ones in between would be placed differently each time.</p>
      : <p>One rule sorted them all: join the group whose center is closest. Same rule, same answer, every time. That is why we need classification <strong>algorithms</strong>.</p> },
  ];
  const now = say[at], ready = at === 1 || pick !== null;
  return (
    <figure className="panel small groups">
      <Plot label="Shoppers by visits a month and spending on each visit" height={390} {...axes}>
        {(s) => <>
          {at === 4 && pick !== null && areas.map((q, g) => <path key={g} className={`area g${g}`} d={`M${q.map((p) => `${s.x(p.x).toFixed(1)} ${s.y(p.y).toFixed(1)}`).join("L")}Z`} />)}
          {at === 4 && crowd.map((p, i) => <Shop key={i} s={s} p={p} g={pick === null ? -1 : nearest(p, centers)} k={0.62} cls="pop" wait={pick === null ? i * 4 : 0} />)}
          {shoppers.map((p, i) => <Shop key={i} s={s} p={p} g={at ? groupOf(i) : -1} />)}
          {newcomer && <g key={at} className="newcomer" transform={`translate(${s.x(newcomer.x)} ${s.y(newcomer.y)})`}><g className="pop"><circle r={14} /><text y={6} textAnchor="middle">?</text></g></g>}
        </>}
      </Plot>
      <div className="side">
        <h3 aria-live="polite">{now.title}</h3>
        {now.body}
        <div className="row">
          {at === 4 && pick === null ? <button className="btn" onClick={() => setPick(0)}>Let an algorithm do it</button>
            : at === 4 ? <button className="btn quiet" onClick={() => go(0)}>Start over</button>
            : <button className="btn" disabled={!ready} onClick={() => go(at + 1)}>{now.next}</button>}
        </div>
      </div>
    </figure>
  );
}

/** Drag a new shopper around and watch its neighbors vote. */
export function Vote() {
  const [p, setP] = useState<P>({ x: 7, y: 72 });
  const [k, setK] = useState(5);
  const mine = closest(p, k), votes = groups.map((_, g) => mine.filter((i) => groupOf(i) === g).length), win = votes.indexOf(Math.max(...votes));
  const set = (x: number, y: number) => setP({ x: clamp(x, 0.5, 19.5), y: clamp(y, 4, 116) });
  return (
    <figure className="panel small groups">
      <Plot label="Drag the new shopper to see which neighbors vote" height={390} {...axes} onTap={set}>
        {(s) => <>
          {mine.map((i) => <line key={i} className={`vote-line g${groupOf(i)}`} x1={s.x(p.x)} y1={s.y(p.y)} x2={s.x(shoppers[i].x)} y2={s.y(shoppers[i].y)} />)}
          {shoppers.map((q, i) => <Shop key={i} s={s} p={q} g={groupOf(i)} cls={mine.includes(i) ? "" : "dim"} />)}
          <Handle cx={s.x(p.x)} cy={s.y(p.y)} label="New shopper" value={p.x} min={0} max={20} text={`${p.x.toFixed(1)} visits, $${Math.round(p.y)} each. ${groups[win]}`} onDrag={(x, y) => set(s.ix(x), s.iy(y))} onKey={(dx, dy) => set(p.x + dx * 0.4, p.y + dy * 2.5)} />
        </>}
      </Plot>
      <div className="side">
        <div><h3>How many neighbors vote?</h3><div className="pick" role="group" aria-label="Neighbors">{[1, 5, 15].map((q) => <button key={q} aria-pressed={k === q} onClick={() => setK(q)}>{q}</button>)}</div></div>
        <ul className="votes">{groups.map((t, g) => <li key={t} className={`g${g}${g === win ? " top" : ""}`}><span><Key g={g} />{t}</span><i><b style={{ transform: `scaleX(${votes[g] / k})` }} /></i><span>{votes[g]}</span></li>)}</ul>
        <p>{votes[win] === k ? "All of them agree, so the model is confident here." : `${votes[win]} of ${k} agree. The closer the vote, the less sure the model is.`}</p>
        <p className="hint">Drag the blue circle, or tap anywhere on the chart.</p>
      </div>
    </figure>
  );
}
