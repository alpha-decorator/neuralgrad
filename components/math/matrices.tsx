"use client";
import { useState } from "react";
import { clamp, Handle } from "../Plot";
import { Arrow, Plane, Play, signed, useWon } from "./kit";

const cups = [[60, 20, 10], [40, 30, 20], [50, 10, 30], [40, 30, 8]], price = [[15, 5], [20, 10], [25, 10]], stands = ["Station", "Market", "Park", "New stand"], drinks = ["Tea", "Masala chai", "Coffee"], cols = ["Takings", "Costs"];
const value = (r: number, c: number) => cups[r].reduce((a, n, k) => a + n * price[k][c], 0);
/** Tap a cell of the result, see which row and which column meet there, and work it out. */
export function RowColumn() {
  const [at, setAt] = useState<[number, number]>([0, 0]), [text, setText] = useState(""), [got, setGot] = useState(["00", "01", "10", "11"]), [say, setSay] = useState("");
  const [r, c] = at, known = got.includes(`${r}${c}`), [won, reset] = useWon(got.includes("30") && got.includes("31"));
  const pick = (a: number, b: number) => { setAt([a, b]); setText(""); setSay(""); };
  const check = () => {
    const v = Number(text.replace(/[,\s]/g, ""));
    if (!text.trim() || !Number.isFinite(v)) { setSay("Write a number first."); return; }
    if (v === value(r, c)) { setGot([...got, `${r}${c}`]); setText(""); setSay(""); return; }
    setSay(v === value(r, 1 - c) ? "That belongs to the other column. Follow the orange numbers." : v === cups[r][0] * price[0][c] ? "That is only the first pair. Add the other two." : v === cups[r].reduce((a, b) => a + b, 0) * price.reduce((a, b) => a + b[c], 0) ? "You added first and multiplied afterward. Multiply in pairs, then add." : "Not yet. Work out the three products first, and then add them.");
  };
  return (
    <Play task="Tap the cells of the new stand, and work out what it takes and what it spends." won={won} again={() => { pick(0, 0); setGot(["00", "01", "10", "11"]); reset(); }}
      tip={known ? "The Station and the Market are filled in, so you can see how it works." : say || "Multiply each blue number by the orange number of the same drink. Then add."}
      win={<><strong>Each cell is one row times one column.</strong> The rows came from the left matrix, the columns from the right one. A 4 × 3 matrix times a 3 × 2 matrix gives a 4 × 2 matrix.</>}>
      <div className="mats">
        <table className="mat top"><caption>Prices and costs</caption><thead><tr><th /><th scope="col">Price</th><th scope="col">Cost</th></tr></thead><tbody>{price.map((p, k) => <tr key={k}><th scope="row">{drinks[k]}</th>{p.map((v, j) => <td key={j} className={j === c ? "orange" : ""}>{v}</td>)}</tr>)}</tbody></table>
        <table className="mat left"><caption>Cups</caption><thead><tr><th />{["Tea", "Chai", "Coffee"].map((d) => <th scope="col" key={d}>{d}</th>)}</tr></thead><tbody>{cups.map((n, i) => <tr key={i}><th scope="row">{stands[i]}</th>{n.map((v, j) => <td key={j} className={i === r ? "blue" : ""}>{v}</td>)}</tr>)}</tbody></table>
        <table className="mat out"><caption>Result</caption><thead><tr>{cols.map((d) => <th scope="col" key={d}>{d}</th>)}</tr></thead><tbody>{cups.map((_, i) => <tr key={i}>{cols.map((d, j) => <td key={j}><button aria-pressed={i === r && j === c} aria-label={`${stands[i]}, ${d}${got.includes(`${i}${j}`) ? `, ${value(i, j)}` : ", open"}`} onClick={() => pick(i, j)}>{got.includes(`${i}${j}`) ? value(i, j).toLocaleString("en-US") : "?"}</button></td>)}</tr>)}</tbody></table>
      </div>
      <p className="mat-pairs" aria-live="polite"><span>{stands[r]}, {cols[c].toLowerCase()}:</span> {cups[r].map((n, k) => <span key={k}>{k > 0 && " + "}<b className="blue">{n}</b> · <b className="orange">{price[k][c]}</b></span>)}{known && <> = <strong>{value(r, c).toLocaleString("en-US")}</strong></>}</p>
      {!known && <form className="lab-guess" onSubmit={(e) => { e.preventDefault(); check(); }}><label>Result <input value={text} inputMode="numeric" autoComplete="off" onChange={(e) => setText(e.target.value)} /></label><button className="btn">Check</button></form>}
    </Play>
  );
}

const half = (v: number) => clamp(Math.round(v * 2) / 2, -4, 4);
/** The columns of a matrix as arrows. The determinant is the area between them. */
export function TwoArrows() {
  const [p, setP] = useState([3, 1]), [q, setQ] = useState([1, 1]), main = p[0] * q[1], other = q[0] * p[1], det = main - other;
  const [won, reset] = useWon(det === 0 && Math.hypot(...p) >= 1 && Math.hypot(...q) >= 1), n = (v: number) => signed(v, Number.isInteger(v) ? 0 : Number.isInteger(v * 2) ? 1 : 2);
  return (
    <Play task="Make the area 0, but keep both arrows at least 1 long." won={won} again={() => { setP([3, 1]); setQ([1, 1]); reset(); }}
      tip={det < 0 ? "One arrow has passed the other, so the determinant is negative." : "Drag the tips of the two arrows."}
      win={<><strong>The area is 0 when both arrows lie on one line.</strong> Then the second column tells you nothing new. If you turn one arrow past the other, the determinant becomes negative.</>}
      live={[["Main diagonal, a · d", `${n(p[0])} · ${n(q[1])} = ${n(main)}`], ["Other diagonal, b · c", `${n(q[0])} · ${n(p[1])} = ${n(other)}`], ["Determinant", n(det)]]}>
      <div className="lab-two">
        <Plane label="Two arrows and the parallelogram between them" x={[-4.3, 4.3]} y={[-4.3, 4.3]} marks={1} max={420}>
          {(s) => { const o: [number, number] = [s.x(0), s.y(0)], a: [number, number] = [s.x(p[0]), s.y(p[1])], b: [number, number] = [s.x(q[0]), s.y(q[1])]; return <>
            <path className={det < 0 ? "para minus" : "para"} clipPath={s.clip} d={`M${o}L${a}L${s.x(p[0] + q[0])},${s.y(p[1] + q[1])}L${b}Z`} />
            <Arrow from={o} to={a} /><Arrow from={o} to={b} tone="ink" />
            <Handle cx={a[0]} cy={a[1]} small label="First column" value={p[0]} min={-4} max={4} text={`${p[0]}, ${p[1]}`} onDrag={(x, y) => setP([half(s.ix(x)), half(s.iy(y))])} onKey={(dx, dy) => setP([half(p[0] + dx / 2), half(p[1] + dy / 2)])} />
            <Handle cx={b[0]} cy={b[1]} small tone="data" label="Second column" value={q[0]} min={-4} max={4} text={`${q[0]}, ${q[1]}`} onDrag={(x, y) => setQ([half(s.ix(x)), half(s.iy(y))])} onKey={(dx, dy) => setQ([half(q[0] + dx / 2), half(q[1] + dy / 2)])} />
          </>; }}
        </Plane>
        <div className="columns"><div className="column blue"><i>First column</i><span><b>{n(p[0])}</b><b>{n(p[1])}</b></span></div><div className="column ink"><i>Second column</i><span><b>{n(q[0])}</b><b>{n(q[1])}</b></span></div></div>
      </div>
    </Play>
  );
}
