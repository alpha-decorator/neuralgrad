"use client";
import { useState } from "react";
import { alleys, key, nodes, parts, reaches, ways, type Edge, type Net, type Spot } from "@/lib/net";
import { Guess, Play, useWon } from "../math/kit";
import { Say, TapNet } from "./kit";

const tangled: Net = { h: 250, at: { A: [60, 40], B: [280, 210], C: [60, 210], D: [280, 40], E: [170, 26], F: [170, 224] }, edges: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "E"], ["B", "E"], ["C", "F"], ["D", "F"], ["E", "F"]] };
const crosses = (n: Net) => {
  const side = (p: Spot, q: Spot, r: Spot) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])), bad = new Set<number>(); let k = 0;
  n.edges.forEach(([a, b], i) => n.edges.forEach(([c, d], j) => { if (j <= i || [a, b].includes(c) || [a, b].includes(d)) return; const [p, q, r, s] = [a, b, c, d].map((x) => n.at[x]); if (side(p, q, r) !== side(p, q, s) && side(r, s, p) !== side(r, s, q)) { k++; bad.add(i); bad.add(j); } }));
  return { k, bad };
};
/** What a drawing hides: two shops on top of each other, or a lane that runs through a shop to which it doesn’t belong. */
const hides = (n: Net) => {
  const all = nodes(n), gap = (p: Spot, q: Spot) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  for (const a of all) for (const b of all) if (a < b && gap(n.at[a], n.at[b]) < 34) return `${a} and ${b} lie on top of each other. Pull them apart.`;
  for (const [a, b] of n.edges) for (const c of all) {
    if (c === a || c === b) continue;
    const [p, q, r] = [n.at[a], n.at[b], n.at[c]], d = [q[0] - p[0], q[1] - p[1]], t = Math.max(0, Math.min(1, ((r[0] - p[0]) * d[0] + (r[1] - p[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)));
    if (gap(r, [p[0] + t * d[0], p[1] + t * d[1]]) < 17) return `The lane ${a}–${b} runs through ${c}. Move one of them.`;
  }
  return "";
};
/** Drag the nodes until no lines cross. The graph stays the same. */
export function Untangle() {
  const [at, setAt] = useState(tangled.at), net = { ...tangled, at }, { k, bad } = crosses(net), hidden = hides(net), [won, reset] = useWon(k === 0 && !hidden, true);
  return (
    <Play task="Dev has drawn six shops and their nine lanes in a hurry. Drag the shops until no two lanes cross." won={won} again={() => { setAt(tangled.at); reset(); }}
      tip={k ? "Orange lanes cross another one. Try to bring shops that share a lane close to each other." : hidden ? <Say>{hidden}</Say> : "Hold it there for a moment."}
      win={<><strong>The same graph, and now you can read it.</strong> The shops stand somewhere else now, but no lane has got a new end. A is still linked with B, D and E. A graph knows only these links, and no positions.</>}
      live={[["Crossings", k], ["Shops", 6], ["Lanes", 9]]}>
      <TapNet net={net} style={{ edge: (_, i) => (bad.has(i) ? "orange" : "") }} onMove={(n, to) => setAt((o) => ({ ...o, [n]: to }))} />
    </Play>
  );
}

const want: Record<string, number> = { A: 4, B: 3, C: 3, D: 2, E: 2 }, spots: Net["at"] = { A: [170, 40], B: [290, 110], C: [244, 214], D: [96, 214], E: [50, 110] };
/** Tap two places to build a lane between them, until every place has the number of lanes that it wants. */
export function Lanes() {
  const [edges, setEdges] = useState<Edge[]>([]), [from, setFrom] = useState<string | null>(null), [guess, setGuess] = useState<number | null>(null), has = (n: string) => edges.filter((e) => e.includes(n)).length;
  const done = nodes({ at: spots } as Net).every((n) => has(n) === want[n]), [won, reset] = useWon(done);
  const tap = (n: string) => {
    if (guess === null) return;
    if (!from) return setFrom(n);
    if (from !== n) setEdges((o) => { const k = o.findIndex((e) => key(e[0], e[1]) === key(from, n)); return k < 0 ? [...o, [from, n]] : o.filter((_, i) => i !== k); });
    setFrom(null);
  };
  return (
    <Play task={guess === null ? "Five places. The number beside each one says how many lanes should end there: 4, 3, 3, 2 and 2. How many lanes do you have to build? Type your guess." : `You guessed ${guess}. Now build them: tap one place, and then another. Tapping the same pair again removes the lane.`} won={won} again={() => { setEdges([]); setFrom(null); setGuess(null); reset(); }}
      tip={guess === null ? "Every lane has two ends." : from ? `From ${from} to …? Tap the other end.` : nodes({ at: spots } as Net).some((n) => has(n) > want[n]) ? <Say>One place has too many lanes. Remove one.</Say> : "Begin with the place that wants the most."}
      win={<><strong>7 lanes.</strong> The numbers add up to 4 + 3 + 3 + 2 + 2 = 14. Each lane was counted twice, once at each end. So it is 14 / 2 = 7.</>}
      live={guess === null ? [["Lanes", 0]] : [["Lanes", edges.length], ["Ends that are used", `${edges.length * 2} of 14`]]}>
      {guess === null && <Guess name="It takes" unit="lanes" onSet={setGuess} />}
      <TapNet net={{ h: 250, at: spots, edges }} style={{ node: (n) => (n === from ? "orange" : has(n) === want[n] ? "green" : ""), note: (n) => `${has(n)} of ${want[n]}` }} onNode={tap} sayNode={(n) => `${n}, has ${has(n)} of ${want[n]} lanes`} label="Five places in a circle" />
    </Play>
  );
}

/** Give every street one direction, so that the cart can still go from everywhere to everywhere. */
export function OneWay() {
  const [turned, setTurned] = useState<boolean[]>(ways.edges.map(() => false)), net: Net = { ...ways, directed: true, edges: ways.edges.map(([a, b], i) => (turned[i] ? [b, a] : [a, b])) };
  const all = nodes(net), pairs = all.flatMap((a) => all.filter((b) => b !== a && reaches(net, a, b)).map((b) => [a, b])), [won, reset] = useWon(pairs.length === 30);
  const stuck = all.find((n) => !net.edges.some((e) => e[0] === n)), closed = all.find((n) => !net.edges.some((e) => e[1] === n));
  return (
    <Play task="All streets become one-way streets. Tap a street to turn its direction around, until the cart can get from every place to every other one." won={won} again={() => { setTurned(ways.edges.map(() => false)); reset(); }}
      tip={stuck ? `From ${stuck}, no arrow leads away. The cart would be stuck there.` : closed ? `No arrow leads to ${closed}. Nobody would ever get tea there.` : "Look for a round trip that visits every place."}
      win={<><strong>All 30 trips are possible.</strong> The secret is a round trip through every place. With arrows, “A to B” and “B to A” are two different questions, and each one needs its own way.</>}
      live={[["Trips that are possible", `${pairs.length} of 30`]]}>
      <TapNet net={net} style={{ node: (n) => (n === stuck || n === closed ? "orange" : "") }} onEdge={(i) => setTurned((o) => o.map((v, k) => (k === i ? !v : v)))} sayEdge={(i) => `Street from ${net.edges[i][0]} to ${net.edges[i][1]}. Turn it around.`} />
    </Play>
  );
}

/** Close one lane at a time, and find those that can’t be missed. */
export function Closed() {
  const [shut, setShut] = useState<number | null>(null), [found, setFound] = useState<number[]>([]), [guess, setGuess] = useState<number | null>(null), net = { ...alleys, edges: alleys.edges.filter((_, i) => i !== shut) }, ps = parts(net), [won, reset] = useWon(found.length === 3);
  const cut = ps.length > 1 ? ps.find((p) => !p.includes("A"))! : [];
  return (
    <Play task={guess === null ? "The old town has eight lanes. Some of them can’t be missed: if one of these is closed, a part of the town is cut off. How many such lanes are there? Type your guess." : `You guessed ${guess}. Tap a lane to close it, and tap it again to open it. Find all lanes that can’t be missed.`} won={won} again={() => { setShut(null); setFound([]); setGuess(null); reset(); }}
      tip={guess === null ? "Look for a second way around." : shut === null ? "All lanes are open." : cut.length ? <Say>Without {alleys.edges[shut].join("–")}, nobody reaches {cut.join(" and ")} any more.</Say> : `${alleys.edges[shut].join("–")} is closed, and every place can still be reached. There is a way around.`}
      win={<><strong>3 lanes: C–H, D–G and G–E.</strong> The other five form a ring, A–C–B–D–F. On a ring, there are always two ways. If one lane is closed, you go around the other side.</>}
      live={[["Parts of the town", ps.length], ["Found", `${found.length}`]]}>
      {guess === null && <Guess name="Can’t be missed" unit="lanes" onSet={setGuess} />}
      <TapNet net={alleys} style={{ node: (n) => (cut.includes(n) ? "orange" : ""), edge: (_, i) => (i === shut ? "dash" : found.includes(i) ? "orange" : "") }} onEdge={guess === null ? undefined : (i) => { const next = shut === i ? null : i; setShut(next); if (next !== null && parts({ ...alleys, edges: alleys.edges.filter((_, k) => k !== next) }).length > 1) setFound((o) => (o.includes(next) ? o : [...o, next])); }} sayEdge={(i) => `Lane ${alleys.edges[i].join(" to ")}, ${i === shut ? "closed" : "open"}`} />
    </Play>
  );
}
