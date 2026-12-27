"use client";
import { useState } from "react";
import { Plot } from "../Plot";
import { Play, useWon } from "./kit";

const rows = [{ name: "Drinks", max: 4 }, { name: "Sizes", max: 3 }, { name: "Ways of sugar", max: 3 }];
/** Every choice splits each branch again. */
export function MenuTree() {
  const [n, setN] = useState([2, 3, 1]), total = n[0] * n[1] * n[2], [won, reset] = useWon(total === 24);
  const set = (i: number, d: number) => setN(n.map((v, k) => (k === i ? v + d : v)));
  return (
    <Play task="Change the menu until there are 24 different orders." won={won} again={() => { setN([2, 3, 1]); reset(); }}
      tip="Each path from left to right is one order."
      win={<><strong>24 orders, from only 9 words on the menu.</strong> At the start, adding and multiplying both gave 6, and that was chance. The branches multiply.</>}
      live={[["Multiplied", `${n.join(" · ")} = ${total} orders`], ["Added", `${n.join(" + ")} = ${n[0] + n[1] + n[2]}`]]}>
      <Plot label={`A tree with ${total} orders`} height={330} left={14} x={[0, 3]} y={[0, 1]}>
        {(s) => { const at = (level: number, i: number) => { const c = n.slice(0, level).reduce((a, b) => a * b, 1); return s.y(1 - (i + 0.5) / c); };
          return <>{[1, 2, 3].map((l) => Array.from({ length: n.slice(0, l).reduce((a, b) => a * b, 1) }, (_, i) => {
            const x0 = s.x(l - 1), x1 = s.x(l) - (l === 3 ? 6 : 0), y0 = at(l - 1, Math.floor(i / n[l - 1])), y1 = at(l, i), m = (x0 + x1) / 2;
            return <g key={`${l}-${i}`}><path className={`branch l${l}`} d={`M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}`} />{l === 3 ? <circle className="day" cx={x1} cy={y1} r={3.6} /> : <circle className={`knot l${l}`} cx={x1} cy={y1} r={4.5} />}</g>;
          }))}<circle className="day" cx={s.x(0)} cy={at(0, 0)} r={6} /></>; }}
      </Plot>
      <div className="lab-count">{rows.map((r, i) => <div key={r.name} role="group" aria-label={r.name}><span><i className={`l${i + 1}`} aria-hidden />{r.name}</span><button className="btn quiet" aria-label={`Fewer: ${r.name}`} disabled={n[i] === 1} onClick={() => set(i, -1)}>−</button><strong aria-live="polite">{n[i]}</strong><button className="btn quiet" aria-label={`More: ${r.name}`} disabled={n[i] === r.max} onClick={() => set(i, 1)}>+</button></div>)}</div>
    </Play>
  );
}

const people = ["Dev", "Esha", "Farid", "Gita", "Hari"], five = [0, 1, 2, 3, 4], orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const teams = five.flatMap((a) => five.filter((b) => b > a).flatMap((b) => five.filter((c) => c > b).map((c) => [a, b, c])));
const lists = teams.map((t) => orders.map((o) => o.map((i) => t[i]).join(""))), all = lists.flat(), first = lists[0], show = (l: string) => [...l].map((c) => people[+c][0]).join(" ");
/** 60 ordered lists fold into 10 teams. */
export function PickThree() {
  const [now, setNow] = useState<number[]>([]), [found, setFound] = useState<string[]>([]), [fold, setFold] = useState(false);
  const six = first.every((l) => found.includes(l)), full = found.length === 60, [won, reset] = useWon(full && fold);
  const tap = (i: number) => {
    const next = now.length === 3 ? [i] : now.includes(i) ? now.filter((v) => v !== i) : [...now, i];
    setNow(next);
    if (next.length === 3 && !found.includes(next.join(""))) setFound([...found, next.join("")]);
  };
  const got = lists.filter((t) => t.some((l) => found.includes(l))).length, last = now.length === 3 ? now.join("") : "";
  return (
    <Play task={six ? "Now fill in the rest, and turn on the switch." : "Choose Dev, Esha and Farid in every possible order. How many lists do you get?"} won={won} again={() => { setNow([]); setFound([]); setFold(false); reset(); }}
      tip={six ? "Six lists, and still the same three people." : now.length === 3 ? "Tap three people again, in another order." : "Tap three people, one after the other."}
      win={<><strong>60 lists fold into 10 teams.</strong> Each team was there 6 times, because three people can stand in 3! = 6 orders.</>}
      live={[["Lists found", found.length], ["Teams found", got]]}>
      <div className="lab-pick" role="group" aria-label="People">{people.map((p, i) => <button key={p} className="btn quiet" aria-pressed={now.includes(i)} onClick={() => tap(i)}>{p}{now.includes(i) && <small>{now.indexOf(i) + 1}</small>}</button>)}</div>
      <div className={fold ? "wall folded" : "wall"} role="img" aria-label={`${found.length} of 60 lists found, ${got} of 10 teams`}>
        {lists.map((t, r) => <div key={r}>{t.map((l) => <span key={l} className={`${found.includes(l) ? "on" : ""}${l === last ? " new" : ""}`}>{found.includes(l) ? show(l) : ""}</span>)}</div>)}
      </div>
      <div className="row mid"><button className="btn" disabled={!six || full} onClick={() => setFound(all)}>Fill in the rest</button>
        <label className="switch"><input type="checkbox" checked={fold} disabled={!six} onChange={(e) => setFold(e.target.checked)} /><i />Order doesn’t matter</label></div>
    </Play>
  );
}
