"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow, Plane, Play, useWon } from "../math/kit";
import { Cols, det, Grid, GuessPair, move, mul, pair, px, same, Sign, Tip, type M, type V } from "./kit";

const one: M = [[1, 0], [0, 1]], goal: M = [[2, 1], [-1, 1]];
/** Drag the two columns, and the whole plane follows. */
export function MoveSign() {
  const [m, setM] = useState<M>(one), there = same(m[0], goal[0]) && same(m[1], goal[1]), [won, reset] = useWon(there);
  return (
    <Play task="Move the tips of the two arrows until the blue F covers the orange outline." won={won} again={() => { setM(one); reset(); }}
      tip={det(m) ? "The grid and the F follow the two arrows. Only the tips can be dragged." : "Both arrows lie on one line, so the F is pressed flat. Turn one of them."}
      win={<><strong>You moved only two points, and the whole sign followed.</strong> The four numbers in the matrix are the places where they landed.</>}
      live={[["(1, 0) lands on", pair(m[0])], ["(0, 1) lands on", pair(m[1])]]}>
      <div className="lab-two">
        <Plane label="A letter F, moved by a matrix" x={[-3.7, 3.7]} y={[-3.7, 3.7]} marks={1} max={480}>
          {(s) => { const o = px(s, [0, 0]); return <>
            <Grid s={s} m={m} w={3.7} /><Sign s={s} m={one} className="was" /><Sign s={s} m={m} className={there ? "good" : ""} /><Sign s={s} m={goal} className="wish" />
            <Arrow from={o} to={px(s, m[0])} /><Arrow from={o} to={px(s, m[1])} tone="ink" />
            <Tip s={s} v={m[0]} name="First column" most={3} onMove={(v) => setM([v, m[1]])} /><Tip s={s} v={m[1]} name="Second column" most={3} tone="data" onMove={(v) => setM([m[0], v])} />
          </>; }}
        </Plane>
        <Cols m={m} />
      </div>
    </Play>
  );
}

type Card = "Lean" | "Quarter turn";
/** A card that has done the part t of its movement. */
const part = (c: Card, t: number): M => { if (c === "Lean") return [[1, 0], [t, 1]]; if (t === 1) return [[0, 1], [-1, 0]]; const w = (t * Math.PI) / 2; return [[Math.cos(w), Math.sin(w)], [-Math.sin(w), Math.cos(w)]]; };
const run = (cards: Card[], t: number) => mul(part(cards[1], Math.max(0, t - 1)), part(cards[0], Math.min(1, t)));
const ends: Record<Card, string> = { Lean: "Lean, then turn", "Quarter turn": "Turn, then lean" };
/** The same two movements in both orders. */
export function TwoCards() {
  const [cards, setCards] = useState<Card[]>(["Lean", "Quarter turn"]), [guess, setGuess] = useState<V | null>(null), [t, setT] = useState(0), [busy, setBusy] = useState(false), [done, setDone] = useState<Card[]>([]), frame = useRef(0);
  const [won, reset] = useWon(done.length === 2), m = run(cards, t), spot = move(m, [1, 0]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const play = () => {
    const first = cards[0], finish = () => { setT(2); setBusy(false); setDone((d) => (d.includes(first) ? d : [...d, first])); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    setBusy(true); setT(0);
    let t0 = 0;
    const step = (now: number) => {
      t0 ||= now;
      const p = Math.min(1, (now - t0) / 2600), leg = p < 0.5 ? 0 : 1, u = Math.min(1, ((p - leg / 2) * 2) / 0.85), e = u * u * (3 - 2 * u);
      if (p >= 1) { finish(); return; }
      setT(leg + e); frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  const again = () => { cancelAnimationFrame(frame.current); setCards(["Lean", "Quarter turn"]); setGuess(null); setT(0); setBusy(false); setDone([]); reset(); };
  return (
    <Play task="Play both orders. Do the two signs end in the same place?" won={won} again={again}
      tip={!guess ? "Lean moves (x, y) to (x + y, y). The quarter turn moves (x, y) to (−y, x)." : done.length ? (done.includes(cards[0]) ? `${same(guess, [0, 1]) ? "Your guess was right: (0, 1)." : `You guessed ${pair(guess)}, and the dot ended at (0, 1).`} Now swap the cards, and play again.` : "Play this order too.") : "Now press Play."}
      win={<><strong>The same two cards, and two different signs.</strong> The dot ends at (0, 1) in one order and at (1, 1) in the other. The order matters.</>}
      live={(["Lean", "Quarter turn"] as Card[]).map((c) => [ends[c], done.includes(c) ? `the dot ends at ${pair(move(run([c, c === "Lean" ? "Quarter turn" : "Lean"], 2), [1, 0]))}` : "not played yet"])}>
      {!guess && <GuessPair name="First lean, then turn. Where does the orange dot end?" labels={["Across", "Up"]} onSet={setGuess} />}
      <Plane label="A letter F that moves through two cards" x={[-3, 3]} y={[-3, 3]} marks={1} max={430}>
        {(s) => { const p = px(s, spot); return <>
          <Sign s={s} m={one} className="was" />
          {done.includes("Lean") && <Sign s={s} m={run(["Lean", "Quarter turn"], 2)} className="end" />}{done.includes("Quarter turn") && <Sign s={s} m={run(["Quarter turn", "Lean"], 2)} className="end ink" />}
          <Sign s={s} m={m} className="" /><circle className="mark-error" cx={p[0]} cy={p[1]} r={7} />
        </>; }}
      </Plane>
      <ol className="lab-cards">{cards.map((c, i) => <li key={c} className={busy && (t < 1 ? 0 : 1) === i ? "on" : ""}><small>{i ? "2nd" : "1st"}</small>{c}</li>)}</ol>
      <div className="row mid"><button className="btn" disabled={!guess || busy} onClick={play}>Play</button><button className="btn quiet" disabled={!done.length || busy} onClick={() => { setCards([cards[1], cards[0]]); setT(0); }}>Swap the cards</button></div>
    </Play>
  );
}
