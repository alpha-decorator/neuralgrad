"use client";
import { useState } from "react";
import { evening, five, hops, key, neighbors, nodes, town, type Net } from "@/lib/net";
import { Guess, Play, useWon } from "../math/kit";
import { Line, Say, TapNet } from "./kit";

const names = nodes(five), real = new Set(five.edges.flatMap(([a, b]) => [a + b, b + a]));
/** Fill the adjacency matrix from the drawing, one tap for each field. */
export function Fill() {
  const [on, setOn] = useState<string[]>([]), [last, setLast] = useState<string | null>(null), [guess, setGuess] = useState<number | null>(null), wrong = on.filter((c) => !real.has(c)), [won, reset] = useWon(on.length === real.size && !wrong.length);
  const half = five.edges.filter(([a, b]) => on.includes(a + b) !== on.includes(b + a)).length;
  return (
    <Play task={guess === null ? "Five stops and six lanes, and a table with a row and a column for each stop. A 1 means “there is a lane”. How many ones will the full table have? Type your guess." : `You guessed ${guess}. Fill the table: tap a field to set a 1 or to remove it.`} won={won} again={() => { setOn([]); setLast(null); setGuess(null); reset(); }}
      tip={guess === null ? "A lane can be used in both directions." : last && on.includes(last) && !real.has(last) ? <Say>{last[0] === last[1] ? `This field asks for a lane from ${last[0]} to itself.` : `There is no lane between ${last[0]} and ${last[1]}.`}</Say> : half ? "An orange lane is written in one direction only. Its second 1 is still missing." : "Go through the table row by row."}
      win={<><strong>12 ones, two for each lane.</strong> Look along the diagonal, from the upper left to the lower right: the table is a mirror of itself. And each row adds up to the degree of its stop.</>}
      live={[["Ones", on.length], ["Lanes in the table", five.edges.filter(([a, b]) => on.includes(a + b) && on.includes(b + a)).length]]}>
      {guess === null && <Guess name="The table has" unit="ones" onSet={setGuess} />}
      <div className="lab-two even">
        <TapNet net={five} style={{ edge: ([a, b]) => { const n = +on.includes(a + b) + +on.includes(b + a); return n === 2 ? "blue" : n ? "orange" : ""; }, node: (n) => (last?.includes(n) ? "orange" : "") }} />
        <table className="mat net-mat"><thead><tr><td />{names.map((n) => <th key={n} scope="col">{n}</th>)}</tr></thead><tbody>
          {names.map((a) => <tr key={a}><th scope="row">{a}</th>{names.map((b) => <td key={b}><button aria-pressed={on.includes(a + b)} aria-label={`From ${a} to ${b}`} disabled={guess === null} onClick={() => { setLast(a + b); setOn((o) => (o.includes(a + b) ? o.filter((c) => c !== a + b) : [...o, a + b])); }}>{on.includes(a + b) ? 1 : 0}</button></td>)}</tr>)}
        </tbody></table>
      </div>
    </Play>
  );
}

/** Find every walk with three steps from A to B. */
export function Walks() {
  const [walk, setWalk] = useState("A"), [found, setFound] = useState<string[]>([]), [say, setSay] = useState(""), [guess, setGuess] = useState<number | null>(null), [won, reset] = useWon(found.length === 5);
  const tap = (n: string) => {
    if (guess === null || won) return;
    const here = walk[walk.length - 1];
    if (!neighbors(five, here).some((m) => m[0] === n)) return setSay(n === here ? `You are already at ${n}. Each step has to use a lane.` : `There is no lane from ${here} to ${n}.`);
    const w = walk + n;
    if (w.length < 4) { setWalk(w); setSay(""); return; }
    setWalk("A");
    setSay(n !== "B" ? `${[...w].join("–")} ends at ${n}, and not at B.` : found.includes(w) ? "You have found this one before." : "");
    if (n === "B" && !found.includes(w)) setFound((o) => [...o, w]);
  };
  return (
    <Play task={guess === null ? "Hari walks from A to B in exactly three steps. He may use a lane twice, and he may turn around. How many such walks are there? Type your guess." : `You guessed ${guess}. Find them all: start at A, and tap three stops, one after the other. The third one must be B.`} won={won} again={() => { setWalk("A"); setFound([]); setSay(""); setGuess(null); reset(); }}
      tip={say ? <Say>{say}</Say> : guess === null ? "There are more than the picture suggests." : "A walk may also come back to A or to B on its way."}
      win={<><strong>5 walks.</strong> You had to be patient to find them all. The matrix only has to be multiplied by itself: its third power, A³, has a 5 in row A and column B.</>}
      live={[["Steps so far", walk.length - 1], ["Walks found", found.length]]}>
      {guess === null && <Guess name="From A to B" unit="walks" onSet={setGuess} />}
      <TapNet net={five} style={{ node: (n) => (n === walk[walk.length - 1] ? "orange" : walk.includes(n) ? "blue" : ""), edge: ([a, b]) => ([...walk].some((c, i) => i && key(c, walk[i - 1]) === key(a, b)) ? "blue" : "") }} onNode={tap} />
      <Line name="This walk" of={[...walk].join(" – ")} />
      <Line name="Found" of={found.map((w) => [...w].join("–")).join(", ")} />
    </Play>
  );
}

const first = Object.fromEntries(nodes(town).map((n) => [n, n === "H" ? 100 : 20])), far = hops(town, "H").far, bare: Net = { ...town, edges: town.edges.map(([a, b]) => [a, b]) };
/** Every evening, each place takes the mean of its own price and those of its neighbors. */
export function Evenings() {
  const [k, setK] = useState(0), [guess, setGuess] = useState<number | null>(null), [won, reset] = useWon(k >= 3);
  let v: Record<string, number> = first; for (let i = 0; i < k; i++) v = evening(town, v);
  const all = Object.values(v), num = (x: number) => (Math.abs(x - Math.round(x)) < 0.05 ? `${Math.round(x)}` : x.toFixed(1));
  return (
    <Play task={guess === null ? "A bottle costs 20 rupees everywhere, but 100 at the Harbor (H). Every evening, each place takes the mean of its own price and the prices of its neighbors. After how many evenings does the price at the Depot (D) change for the first time? Type your guess." : `You guessed ${guess}. Let the evenings pass, and watch the Depot. Then go on until all prices are nearly the same.`} won={won} again={() => { setK(0); setGuess(null); reset(); }}
      tip={guess === null ? "Each place asks only its own neighbors." : k < 3 ? "Blue places have already felt the price of the Harbor, directly or through others." : ""}
      win={<><strong>After 3 evenings, because the Depot is 3 lanes away.</strong> News travels one lane per round. {k < 9 ? "Now go on: what happens to the differences?" : "And after many rounds, all places have nearly the same price. What was special about the Harbor is gone."}</>}
      live={[["Evenings", k], ["Depot", num(v.D)], ["Largest minus smallest", num(Math.max(...all) - Math.min(...all))]]}>
      {guess === null && <Guess name="After" unit="evenings" onSet={setGuess} />}
      <TapNet net={bare} style={{ node: (n) => (far[n] <= k ? "blue" : ""), note: (n) => num(v[n]) }} label={`The seven places and their prices: ${nodes(town).map((n) => `${n} ${num(v[n])}`).join(", ")}`} />
      <div className="row mid"><button className="btn quiet" disabled={guess === null || k >= 15} onClick={() => setK(k + 1)}>Next evening</button></div>
    </Play>
  );
}
