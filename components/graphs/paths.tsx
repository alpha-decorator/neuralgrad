"use client";
import { useMemo, useState } from "react";
import { dijkstra, earning, key, minutes, morning, neighbors, nodes, plan, search, town } from "@/lib/net";
import { Guess, Play, useWon } from "../math/kit";
import { Line, Say, TapNet } from "./kit";

const full = dijkstra(town, "D"), way = ["D", "M", "S", "P", "B", "H"];
/** What Dijkstra’s algorithm knows after the first k nodes are fixed. */
function after(k: number) {
  const far: Record<string, number> = { D: 0 };
  for (const n of full.done.slice(0, k)) for (const [m, w] of neighbors(town, n)) far[m] = Math.min(far[m] ?? Infinity, full.far[n] + w);
  return far;
}
/** The learner plays Dijkstra’s algorithm: which node is fixed next? */
export function Fixing() {
  const [k, setK] = useState(0), [guess, setGuess] = useState<number | null>(null), [say, setSay] = useState(""), [won, reset] = useWon(k === 7), done = full.done.slice(0, k), far = after(k), next = full.done[k];
  const tap = (n: string) => {
    if (guess === null || won) return;
    if (done.includes(n)) return setSay(`${n} is fixed. Its ${far[n]} minutes can’t get any better.`);
    if (!(n in far)) return setSay(`No number stands at ${n} yet. It can’t be reached from the fixed places.`);
    if (n !== next) return setSay(`${n} stands at ${far[n]}. ${next} has a smaller number, ${far[next]}. ${n} could still improve, so wait.`);
    const was = after(k), now = after(k + 1), better = Object.keys(now).filter((m) => (was[m] ?? Infinity) > now[m]);
    setSay(better.length && k < 6 ? `!${n} is fixed at ${far[n]}. From here: ${better.map((m) => `${m} ${was[m] === undefined ? `gets ${now[m]}` : `drops from ${was[m]} to ${now[m]}`}`).join(", ")}.` : `!${n} is fixed at ${far[n]}. Nothing gets better from here.`);
    setK(k + 1);
  };
  return (
    <Play task={guess === null ? "The numbers on the lanes are minutes. How long does the fastest way from the Depot (D) to the Harbor (H) take? Type your guess." : `You guessed ${guess} minutes. Now play the algorithm: always tap the open place with the smallest number.`} won={won} again={() => { setK(0); setGuess(null); setSay(""); reset(); }}
      tip={say ? (say[0] === "!" ? say.slice(1) : <Say>{say}</Say>) : guess === null ? "The way with the fewest lanes isn’t always the fastest." : "At the start, only D has a number: 0."}
      win={<><strong>13 minutes, over {way.join("–")}.</strong> It uses five lanes. The ways with three lanes take 16 minutes or more.</>}
      live={[["Fixed", `${k} of 7`], ["Harbor", far.H ?? "–"]]}>
      {guess === null && <Guess name="Fastest way" unit="minutes" onSet={setGuess} />}
      <TapNet net={town} style={{ node: (n) => (done.includes(n) ? "blue" : guess !== null && n in far ? "orange" : ""), note: (n) => (guess !== null ? (far[n] ?? "∞") : ""), edge: ([a, b]) => (won && way.some((p, i) => i && key(p, way[i - 1]) === key(a, b)) ? "green" : done.includes(a) && done.includes(b) && (full.via[a] === b || full.via[b] === a) ? "blue" : "") }} onNode={tap} sayNode={(n) => `${n}, ${far[n] ?? "no number yet"}${done.includes(n) ? ", fixed" : ""}`} />
    </Play>
  );
}

/** Bellman-Ford by hand: tap an arrow to see whether it improves its target. */
export function Relax() {
  const [far, setFar] = useState<Record<string, number>>({ S: 0 }), [taps, setTaps] = useState(0), [say, setSay] = useState(""), sign = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
  const better = earning.edges.filter(([a, b, w]) => a in far && far[a] + w! < (far[b] ?? Infinity)), [won, reset] = useWon(!better.length);
  const tap = (i: number) => {
    const [a, b, w] = earning.edges[i]; setTaps(taps + 1);
    if (!(a in far)) return setSay(`${a} has no number yet, so this arrow can’t help.`);
    const v = far[a] + w!, sum = `${sign(far[a])} ${w! < 0 ? "−" : "+"} ${Math.abs(w!)} = ${sign(v)}`;
    if (v >= (far[b] ?? Infinity)) return setSay(`${sum}. ${b} already has ${sign(far[b])}. No improvement.`);
    setSay(`!${sum}. ${b} ${far[b] === undefined ? "gets" : `improves from ${sign(far[b])} to`} ${sign(v)}.`); setFar({ ...far, [b]: v });
  };
  return (
    <Play task="On the arrow from B to A, the cart brings back empty bottles and earns 3 rupees. The other numbers are costs. Tap an arrow to test whether it makes its target cheaper, until no arrow can improve anything." won={won} again={() => { setFar({ S: 0 }); setTaps(0); setSay(""); reset(); }}
      tip={say ? (say[0] === "!" ? say.slice(1) : <Say>{say}</Say>) : "Only S has a number yet. So begin with an arrow that leaves S."}
      win={<><strong>T costs 7: S–B–A–C–T.</strong> The detour over B pays off, because it earns money. You may tap in any order, and the result is always the same. A good order only saves taps.</>}
      live={[["Tested", taps], ["Cheapest way to T", far.T === undefined ? "–" : sign(far.T)]]}>
      <TapNet net={earning} style={{ node: (n) => (n in far ? "blue" : ""), note: (n) => (n in far ? sign(far[n]) : "∞") }} onEdge={tap} sayEdge={(i) => `From ${earning.edges[i][0]} to ${earning.edges[i][1]}, weight ${sign(earning.edges[i][2]!)}`} />
    </Play>
  );
}

const W = 12, H = 9, from = 4 * W + 2, to = 4 * W + 10, wall = [1, 2, 3, 4, 5, 6].map((y) => y * W + 6);
/** The same field, searched by Dijkstra and by A*. The learner builds the walls. */
export function Field() {
  const [walls, setWalls] = useState(new Set(wall)), [star, setStar] = useState(false), [guess, setGuess] = useState<number | null>(null);
  const a = useMemo(() => search(W, H, walls, from, to, 0), [walls]), b = useMemo(() => search(W, H, walls, from, to, 1), [walls]), now = star ? b : a, seen = new Set(now.closed), path = new Set(now.way), [won, reset] = useWon(guess !== null && star);
  return (
    <Play task={guess === null ? `Dijkstra’s algorithm has searched ${a.closed.length} fields until it found the way around the wall. A* also knows the direction of the goal. How many fields does it need? Type your guess.` : `You guessed ${guess}. Switch to A*. Then tap fields to build walls or to remove them, and compare.`} won={won} again={() => { setWalls(new Set(wall)); setStar(false); setGuess(null); reset(); }}
      tip={guess === null ? "S is the start, and G the goal. Searched fields are blue, and the way is green." : "Each step costs 1, up, down, left or right."}
      win={now.way.length ? <><strong>{b.closed.length < a.closed.length ? `A* needs ${b.closed.length} fields instead of ${a.closed.length}` : `Here, both need ${a.closed.length} fields`}, and the way is equally short: {b.way.length - 1} steps.</strong> {walls.size ? "The estimate knows the direction, but not the walls. Remove them all, and A* runs straight to the goal." : "Without walls, it runs straight to the goal."}</> : <><strong>There is no way any more.</strong> Then both algorithms have to search everything they can reach before they know it.</>}
      live={[["Dijkstra", `${a.closed.length} fields`], ["A*", guess === null ? "?" : `${b.closed.length} fields`], ["Length of the way", now.way.length ? `${now.way.length - 1} steps` : "none"]]}>
      {guess === null && <Guess name="A* needs" unit="fields" onSet={setGuess} />}
      <div className="net-grid" style={{ gridTemplateColumns: `repeat(${W}, minmax(0, 1fr))` }}>
        {Array.from({ length: W * H }, (_, i) => { const end = i === from || i === to, kind = end ? "goal" : walls.has(i) ? "brick" : path.has(i) ? "way" : seen.has(i) ? "seen" : ""; return <button key={i} className={kind} disabled={guess === null || end} aria-label={`Row ${Math.floor(i / W) + 1}, column ${(i % W) + 1}: ${i === from ? "start" : i === to ? "goal" : { brick: "wall", way: "on the way", seen: "searched", "": "not searched", goal: "" }[kind]}`} onClick={() => setWalls((o) => { const n = new Set(o); if (!n.delete(i)) n.add(i); return n; })}>{i === from ? "S" : i === to ? "G" : ""}</button>; })}
      </div>
      <div className="row mid"><button className="btn quiet" aria-pressed={!star} disabled={guess === null || !star} onClick={() => setStar(false)}>Show Dijkstra</button><button className="btn quiet" aria-pressed={star} disabled={guess === null || star} onClick={() => setStar(true)}>Show A*</button></div>
    </Play>
  );
}

/** Three helpers save ten minutes each. Which tasks decide when the cart can leave? */
export function Helpers() {
  const [on, setOn] = useState<string[]>([]), time = Object.fromEntries(Object.entries(minutes).map(([n, t]) => [n, t - 10 * on.filter((x) => x === n).length])), p = plan(morning, time), [won, reset] = useWon(p.total === 75);
  const tap = (n: string) => setOn((o) => (n === "Go" ? o : o.length === 3 ? o.filter((x) => x !== n) : time[n] >= 10 ? [...o, n] : o.filter((x) => x !== n)));
  return (
    <Play task="The cart leaves after 105 minutes. You have three helpers, and each one makes a task 10 minutes shorter. Tap a task to send a helper there. When all three are placed, a tap on their task calls them back. Can the cart leave after 75 minutes?" won={won} again={() => { setOn([]); reset(); }}
      tip={on.length === 0 ? "Orange tasks decide when the cart leaves. The number at each task is its time." : p.total === 105 ? <Say>Still 105 minutes. This task had time to spare.</Say> : on.length < 3 ? `${3 - on.length} ${on.length === 2 ? "helper is" : "helpers are"} left. Look at the orange tasks again: they may have changed.` : ["Wash", "Charge"].some((n) => on.includes(n)) ? <Say>A helper at Wash or Charge doesn’t shorten the way over Brew and Cool. Which tasks lie on both ways to the cart?</Say> : <Say>Now the way over Wash is the longest one, and a helper at Brew or Cool doesn’t shorten it. Which tasks lie on both ways?</Say>}
      win={<><strong>75 minutes.</strong> Each helper worked on the longest path. If all three go to the cooling, washing becomes the longest path, and the cart leaves after 95. Tasks that lie on both paths help twice.</>}
      live={[["The cart leaves after", `${p.total} min`], ["Helpers placed", `${on.length} of 3`]]}>
      <TapNet net={morning} style={{ node: (n) => (p.critical.includes(n) ? "orange" : ""), note: (n) => (n === "Go" ? "" : <tspan dx={56} dy={27} className={on.includes(n) ? "net-less" : undefined}>{time[n]}</tspan>), edge: ([a, b]) => (p.critical.includes(a) && p.critical.includes(b) && p.end[a] === p.start[b] ? "orange" : "") }} onNode={tap} sayNode={(n) => `${n}, ${time[n]} minutes${p.critical.includes(n) ? ", decides the end" : ""}, ${on.filter((x) => x === n).length} helpers`} />
      <Line name="Helpers" of={on.join(", ")} />
    </Play>
  );
}
