"use client";
import { useState } from "react";
import { calc, calcSlope, calcValue, circle, morning, nodes, stuck, type Net } from "@/lib/net";
import { Play, useWon } from "../math/kit";
import { Line, Say, TapNet } from "./kit";

/** Dev’s plan runs in circles. One arrow is to blame. */
export function Stuck() {
  const [off, setOff] = useState<number | null>(null), net: Net = { ...stuck, edges: stuck.edges.filter((_, i) => i !== off) }, still = circle(net), [won, reset] = useWon(!still);
  // The shortest way back, to show the circle that is left.
  const ring = (() => { for (const e of net.edges) { const line: string[][] = [[e[0], e[1]]]; for (const p of line) { const end = p[p.length - 1]; if (end === e[0]) return p; for (const x of net.edges) if (x[0] === end && (x[1] === e[0] || !p.includes(x[1]))) line.push([...p, x[1]]); } } return []; })();
  return (
    <Play task="An arrow means “has to be finished before”. With this plan, nobody can begin to label, pack or check. Tap one arrow to remove it, so that the plan works." won={won} again={() => { setOff(null); reset(); }}
      tip={off === null ? "Follow the arrows with your finger. Where do you come back to a place where you have been?" : still ? <Say>Without {stuck.edges[off].join(" → ")}, there is still a circle: {ring.join(" → ")}.</Say> : ""}
      win={<><strong>It was Pack → Check.</strong> Dev wanted to check the packed crates. Both circles went through this arrow. If the bottles are checked before they are packed, every arrow points forward.</>}
      live={[["Arrows", net.edges.length], ["Plan works", still ? "no" : "yes"]]}>
      <TapNet net={stuck} style={{ edge: ([a, b], i) => (i === off ? "dash" : off !== null && ring.some((r, k) => k && ring[k - 1] === a && r === b) ? "orange" : "") }} onEdge={(i) => setOff(off === i ? null : i)} sayEdge={(i) => `${stuck.edges[i].join(" before ")}, ${i === off ? "removed" : "part of the plan"}`} />
    </Play>
  );
}

/** Do the tasks one after the other. A task is ready when no arrow from an open task leads to it. */
export function Order() {
  const [done, setDone] = useState<string[]>([]), [say, setSay] = useState(""), [won, reset] = useWon(done.length === 8), open = (n: string) => morning.edges.filter((e) => e[1] === n && !done.includes(e[0])).map((e) => e[0]), ready = nodes(morning).filter((n) => !done.includes(n) && !open(n).length);
  return (
    <Play task="Esha is alone this morning and can do only one thing at a time. Tap the tasks in an order that works." won={won} again={() => { setDone([]); setSay(""); reset(); }}
      tip={say ? <Say>{say}</Say> : done.length ? "The number at a task says how many tasks it still waits for." : "Where can she begin? Look for a task to which no arrow leads."}
      win={<><strong>All arrows point from an earlier task to a later one.</strong> Your order was {done.join(", ")}. It isn’t the only one: this plan has 21 different orders that work.</>}
      live={[["Done", `${done.length} of 8`], ["Ready now", ready.length]]}>
      <TapNet net={morning} style={{ node: (n) => (done.includes(n) ? "blue" : ""), note: (n) => (done.includes(n) ? "" : <tspan dx={52} dy={12}>{open(n).length}</tspan>), edge: ([a]) => (done.includes(a) ? "faint" : "") }}
        onNode={(n) => { if (done.includes(n)) return setSay(`${n} is done already.`); const w = open(n); if (w.length) return setSay(`${n} has to wait for ${w.join(" and ")}.`); setSay(""); setDone([...done, n]); }} sayNode={(n) => `${n}, ${done.includes(n) ? "done" : `waits for ${open(n).length}`}`} />
      <Line name="Order" of={done.join(", ")} />
    </Play>
  );
}

const how: Record<string, string> = { L: "L with respect to itself: 1.", m: "L = m + s, so the slope of m is 1.", s: "Two arrows leave s. Through L directly: 1. Through m = s · b: 1 · 3 = 3. Together 4.", b: "Two arrows leave b. Through s = a + b: 4 · 1 = 4. Through m = s · b: 1 · 5 = 5. Together 9.", a: "Only s uses a: 4 · 1 = 4." };
/** The backward pass: a slope can be worked out only when all nodes that use this value are finished. */
export function Backward() {
  const [done, setDone] = useState<string[]>([]), [say, setSay] = useState(""), [won, reset] = useWon(done.length === 5);
  return (
    <Play task="The values are ready: a = 2, b = 3, and L = 20 at the end. Now find the slope of L for each node. Tap the nodes in an order in which this is possible." won={won} again={() => { setDone([]); setSay(""); reset(); }}
      tip={say ? (say.startsWith("!") ? <Say>{say.slice(1)}</Say> : say) : "Begin where the calculation ended. Its slope with respect to itself is 1."}
      win={<><strong>Every slope is there, and each node was visited only once.</strong> Your order was {done.join(", ")}: a topological order, read backward.</>}
      live={[["Values", "all 5"], ["Slopes", `${done.length} of 5`]]}>
      <TapNet net={calc} style={{ node: (n) => (done.includes(n) ? "blue" : ""), note: (n) => (done.includes(n) ? `${calcValue[n]}, slope ${calcSlope[n]}` : `${calcValue[n]}`), edge: ([, b]) => (done.includes(b) ? "blue" : "") }}
        onNode={(n) => { if (done.includes(n)) return setSay(how[n]); const w = calc.edges.filter((e) => e[0] === n && !done.includes(e[1])).map((e) => e[1]); if (w.length) return setSay(`!${n} is used by ${calc.edges.filter((e) => e[0] === n).map((e) => e[1]).join(" and ")}. The slope of ${w.join(" and of ")} isn’t known yet, so a part would be missing.`); setSay(how[n]); setDone([...done, n]); }} sayNode={(n) => `${n}, value ${calcValue[n]}${done.includes(n) ? `, slope ${calcSlope[n]}` : ""}`} />
      <p className="lab-key"><span>s = a + b</span><span>m = s · b</span><span>L = m + s</span></p>
    </Play>
  );
}

