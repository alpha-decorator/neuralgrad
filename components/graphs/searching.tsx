"use client";
import { useState } from "react";
import { alleys, deep, hops, key, neighbors, shops } from "@/lib/net";
import { Play, useWon } from "../math/kit";
import { Line, Say, TapNet } from "./kit";

const near = hops(alleys, "A").line, far = hops(alleys, "A").far, down = deep(alleys, "A").line;

/** The learner plays breadth-first search: which place comes next? */
export function Breadth() {
  const [k, setK] = useState(1), [say, setSay] = useState(""), [won, reset] = useWon(k === 8), line = near.slice(0, k);
  // The queue: everything that was discovered from the visited places, and wasn’t visited yet.
  const wait = near.filter((n) => !line.includes(n) && neighbors(alleys, n).some((m) => line.includes(m[0])));
  const tap = (n: string) => {
    if (line.includes(n)) return setSay(`${n} has been searched already.`);
    if (n === near[k]) { setSay(""); return setK(k + 1); }
    if (!wait.includes(n)) return setSay(`Nobody has seen ${n} yet. No searched place has a lane to it.`);
    setSay(`${n} is in the queue, but ${near[k]} has been waiting longer. First come, first served.`);
  };
  return (
    <Play task="Esha searches the old town, starting at A, and always nearest places first. New places go to the end of the queue, in the order of the alphabet. Tap the place that comes next." won={won} again={() => { setK(1); setSay(""); reset(); }}
      tip={say ? <Say>{say}</Say> : k === 1 ? "From A, she sees C and F. Both are waiting now." : "The next one is always at the front of the queue."}
      win={<><strong>{near.join(", ")}.</strong> The numbers never go down: first everything that is 1 lane away, then 2, 3 and 4. So each number is also the fewest lanes from A.</>}
      live={[["Searched", `${k} of 8`], ["Farthest so far", far[line[k - 1]]]]}>
      <TapNet net={alleys} style={{ node: (n) => (line.includes(n) ? "blue" : wait.includes(n) ? "orange" : ""), note: (n) => (line.includes(n) ? far[n] : ""), edge: ([a, b]) => (line.includes(a) && line.includes(b) ? "blue" : "") }} onNode={tap} />
      <Line name="Queue" of={wait.join(", ")} />
    </Play>
  );
}

/** The learner plays depth-first search, and has to walk back out of the dead ends. */
export function Depth() {
  const [path, setPath] = useState(["A"]), [seen, setSeen] = useState(["A"]), [say, setSay] = useState(""), [backs, setBacks] = useState(0), [won, reset] = useWon(seen.length === 8);
  const here = path[path.length - 1], open = neighbors(alleys, here).map((m) => m[0]).filter((n) => !seen.includes(n));
  const tap = (n: string) => {
    if (n === here) return setSay(`You are standing at ${n}.`);
    if (open.length) {
      if (n === open[0]) { setPath([...path, n]); setSeen([...seen, n]); return setSay(""); }
      return setSay(open.includes(n) ? `${n} is possible too, but of several new places, take the first one in the alphabet: ${open[0]}.` : seen.includes(n) ? `Don’t go back yet. From ${here}, there is still a new place: ${open[0]}.` : `There is no lane from ${here} to ${n}.`);
    }
    if (n === path[path.length - 2]) { setPath(path.slice(0, -1)); setBacks(backs + 1); return setSay(""); }
    setSay(`A dead end: ${here} has no new neighbor. Go back the way you came, to ${path[path.length - 2]}.`);
  };
  return (
    <Play task="Now Hari’s way. Start at A, and always go on to a new place, the first one in the alphabet. If there is none, go back one step. Tap each of his steps, also the steps back." won={won} again={() => { setPath(["A"]); setSeen(["A"]); setSay(""); setBacks(0); reset(); }}
      tip={say ? <Say>{say}</Say> : open.length ? "Is there a neighbor where he hasn’t been yet?" : `Nothing new at ${here}. So, back one step.`}
      win={<><strong>{down.join(", ")}.</strong> H is only two lanes from A, but Hari found it last. He took the first lane to its end before he tried the second one.</>}
      live={[["Searched", `${seen.length} of 8`], ["Steps back", backs]]}>
      <TapNet net={alleys} style={{ node: (n) => (n === here ? "orange" : seen.includes(n) ? "blue" : ""), note: (n) => (seen.includes(n) ? seen.indexOf(n) + 1 : ""), edge: ([a, b]) => (path.some((p, i) => i && key(p, path[i - 1]) === key(a, b)) ? "orange" : "") }} onNode={tap} />
      <Line name="Stack" of={path.join(" → ")} />
    </Play>
  );
}

/** Give neighboring shops different flavors. */
export function Flavors() {
  const [is, setIs] = useState<Record<string, number>>({}), clash = shops.edges.filter(([a, b]) => is[a] && is[a] === is[b]), set = Object.values(is).filter(Boolean).length, [won, reset] = useWon(set === 7 && !clash.length);
  return (
    <Play task="Each shop sells mint tea or lemon tea. Two shops that share a lane should not sell the same. Tap a shop to change its flavor." won={won} again={() => { setIs({}); reset(); }}
      tip={clash.length ? <Say>{clash[0][0]} and {clash[0][1]} share a lane and sell the same.</Say> : set ? "Each choice decides the neighbors, and they decide theirs." : "Start anywhere. Is there still a choice after the first shop?"}
      win={<><strong>A, C, E and G sell one flavor, and B, D and F the other one.</strong> After the first shop, there was no choice left. With all flavors swapped, it works as well, and that’s all there is.</>}
      live={[["Shops with a flavor", `${set} of 7`], ["Lanes with the same twice", clash.length]]}>
      <TapNet net={shops} style={{ node: (n) => (is[n] === 1 ? "blue" : is[n] === 2 ? "green" : ""), note: (n) => (is[n] ? (is[n] === 1 ? "mint" : "lemon") : ""), edge: ([a, b]) => (is[a] && is[a] === is[b] ? "orange" : "") }} onNode={(n) => setIs((o) => ({ ...o, [n]: ((o[n] ?? 0) + 1) % 3 }))} sayNode={(n) => `Shop ${n}, ${["no flavor", "mint", "lemon"][is[n] ?? 0]}`} />
    </Play>
  );
}
