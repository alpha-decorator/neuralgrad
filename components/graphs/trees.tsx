"use client";
import { useState } from "react";
import { cables, cost, kruskal, nodes, parts, prim } from "@/lib/net";
import { Guess, Play, useWon } from "../math/kit";
import { Line, Say, TapNet } from "./kit";

const all = cables.edges, best = kruskal(cables), grown = prim(cables, "D"), name = (i: number) => `${all[i][0]}–${all[i][1]}`;
const joined = (on: number[], a: string, b: string) => parts({ ...cables, edges: on.map((i) => all[i]) }).some((p) => p.includes(a) && p.includes(b));

/** Choose cables so that all places have electricity, and pay as little as possible. */
export function Cables() {
  const [on, setOn] = useState<number[]>([]), [guess, setGuess] = useState<number | null>(null), edges = on.map((i) => all[i]), ps = parts({ ...cables, edges }), sum = cost(edges), lit = ps.find((p) => p.includes("D"))!, whole = ps.length === 1, [won, reset] = useWon(whole && sum === 25), ring = on.length > nodes(cables).length - ps.length;
  return (
    <Play task={guess === null ? "The Depot (D) has electricity. Cables can run along the lanes, and the numbers are their prices in hundreds of rupees. How many cables does it take to connect all seven places? Type your guess." : `You guessed ${guess}. Tap lanes to lay or remove a cable. Connect all places, and make it as cheap as you can.`} won={won} again={() => { setOn([]); setGuess(null); reset(); }}
      tip={guess === null ? "Power may pass through one place to the next." : ring ? <Say>There is a ring. One of its cables isn’t needed: remove the most expensive one.</Say> : whole ? `Everybody has light, for ${sum}. It can be done for less.` : on.length ? "Orange places have light." : "Begin with a cable that you would lay in any case."}
      win={<><strong>6 cables for 25.</strong> With one cable less, somebody sits in the dark. With one more, there is a ring, and money is wasted.</>}
      live={[["Cables", on.length], ["Cost", sum], ["With light", `${lit.length} of 7`]]}>
      {guess === null && <Guess name="It takes" unit="cables" onSet={setGuess} />}
      <TapNet net={cables} style={{ node: (n) => (lit.includes(n) ? "orange" : ""), edge: (_, i) => (on.includes(i) ? "blue" : "") }} onEdge={guess === null ? undefined : (i) => setOn((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))} sayEdge={(i) => `Cable ${name(i)}, price ${all[i][2]}, ${on.includes(i) ? "laid" : "not laid"}`} />
    </Play>
  );
}

/** The learner plays Kruskal’s algorithm. */
export function Cheapest() {
  const [on, setOn] = useState<number[]>([]), [say, setSay] = useState(""), [won, reset] = useWon(on.length === 6), next = all.indexOf(best.take[on.length]);
  const tap = (i: number) => {
    const [a, b, w] = all[i];
    if (won) return;
    if (on.includes(i)) return setSay(`${name(i)} is taken already.`);
    if (joined(on, a, b)) return setSay(`${name(i)} costs ${w}, but ${a} and ${b} are already connected. It would close a ring, so it is skipped.`);
    if (i !== next) return setSay(`${name(i)} costs ${w}. There is a cheaper cable that closes no ring.`);
    setSay(""); setOn([...on, i]);
  };
  const ps = parts({ ...cables, edges: on.map((i) => all[i]) });
  return (
    <Play task="Play Kruskal’s algorithm. Tap the cheapest cable in the whole town that doesn’t close a ring, six times." won={won} again={() => { setOn([]); setSay(""); reset(); }}
      tip={say ? <Say>{say}</Say> : on.length === 0 ? "Which number is the smallest one?" : on.length < 3 ? "The next one may lie somewhere else entirely." : "Now be careful: not every cheap cable is useful."}
      win={<><strong>25, the cheapest network.</strong> You never had to change a choice. D–S for 4 and P–H for 7 were skipped, because they would have closed a ring.</>}
      live={[["Cables", `${on.length} of 6`], ["Cost", cost(on.map((i) => all[i]))], ["Separate parts", ps.length]]}>
      <TapNet net={cables} style={{ edge: ([a, b], i) => (on.includes(i) ? "blue" : joined(on, a, b) ? "dash" : ""), node: (n) => (ps.find((p) => p.includes(n))!.length > 1 ? "blue" : "") }} onEdge={tap} sayEdge={(i) => `Cable ${name(i)}, price ${all[i][2]}`} />
      <Line name="Taken" of={on.map((i) => `${name(i)} (${all[i][2]})`).join(", ")} />
    </Play>
  );
}

/** The learner plays Prim’s algorithm, starting at the Depot. */
export function Growing() {
  const [k, setK] = useState(0), [say, setSay] = useState(""), [won, reset] = useWon(k === 6), inside = grown.inside.slice(0, k + 1), on = grown.take.slice(0, k).map((e) => all.indexOf(e)), rim = (i: number) => inside.includes(all[i][0]) !== inside.includes(all[i][1]);
  const tap = (i: number) => {
    const [a, b, w] = all[i];
    if (won) return;
    if (on.includes(i)) return setSay(`${name(i)} is a part of the tree already.`);
    if (inside.includes(a) && inside.includes(b)) return setSay(`Both ends of ${name(i)} are in the tree. It would close a ring.`);
    if (!rim(i)) return setSay(`${name(i)} costs ${w}, but it doesn’t touch the tree yet. Prim only grows from what is there.`);
    if (all[i] !== grown.take[k]) return setSay(`${name(i)} costs ${w}. Another orange cable is cheaper.`);
    setSay(""); setK(k + 1);
  };
  return (
    <Play task="Play Prim’s algorithm. The tree starts at the Depot (D). Orange cables lead out of it. Tap the cheapest of them, again and again." won={won} again={() => { setK(0); setSay(""); reset(); }}
      tip={say ? <Say>{say}</Say> : k === 0 ? "Three cables lead away from D." : `${inside[k]} has joined, and brings its own cables along.`}
      win={<><strong>The same six cables, for 25, in another order.</strong> Kruskal began with S–M and P–B, far apart from each other. Prim always had one connected tree.</>}
      live={[["In the tree", `${k + 1} of 7`], ["Cost", cost(grown.take.slice(0, k))]]}>
      <TapNet net={cables} style={{ node: (n) => (inside.includes(n) ? "blue" : ""), edge: (_, i) => (on.includes(i) ? "blue" : rim(i) ? "orange" : "") }} onEdge={tap} sayEdge={(i) => `Cable ${name(i)}, price ${all[i][2]}${rim(i) ? ", leads out of the tree" : ""}`} />
      <Line name="Joined" of={inside.join(", ")} />
    </Play>
  );
}
