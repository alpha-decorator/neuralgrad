import type { ReactNode } from "react";
import { alleys, asks, calc, deep, five, hops, key, minutes, morning, neighbors, plan, town, type Edge, type Net, type Spot } from "@/lib/net";
import { Dash, Fig, Pane, T, type V } from "./draw";
import { NetMarks, told, type Style } from "./net";

/* The diagrams of Graphs. All of them draw their graph with components/diagrams/net.tsx, like the interactives. */
const P = ({ net, style, name, w = 340, children }: { net: Net; style?: Style; name?: string; w?: number; children?: ReactNode }) => <Pane w={w} h={net.h} name={name}>{children}<NetMarks net={net} style={style} /></Pane>;
const bare = (g: Net): Net => ({ ...g, edges: g.edges.map(([a, b]) => [a, b] as Edge) });

/** Hari’s town with the names of the places. */
export const HariTown = () => <Fig label={`The town. Seven places: Depot, Station, Market, Library, Park, Bakery and Harbor. ${told(bare(town))}`} note="A dot for each place, and a line for each lane. The Depot is where the bottles are filled."><P net={bare(town)} style={{ names: true }} /></Fig>;

/** The same four places as three kinds of graphs. */
export function Kinds() {
  const at: Net["at"] = { A: [28, 34], B: [128, 28], C: [36, 128], D: [130, 124] }, h = 154;
  return (
    <Fig small label="Three graphs with the same four nodes. Undirected: plain lines. Directed: arrows, and between A and B one in each direction. Weighted: lines with the numbers 4, 2, 7 and 3." note="In the first picture, a lane goes both ways. In the second, an arrow is a one-way street, and a street for both directions gets two arrows. In the third, each lane also has a number.">
      <P w={160} name="Undirected" net={{ h, at, edges: [["A", "B"], ["A", "C"], ["B", "C"], ["C", "D"]] }} />
      <P w={160} name="Directed" net={{ h, at, directed: true, edges: [["A", "B"], ["B", "A"], ["A", "C"], ["C", "B"], ["C", "D"]] }} />
      <P w={160} name="Weighted" net={{ h, at, edges: [["A", "B", 4], ["A", "C", 2], ["B", "C", 7], ["C", "D", 3]] }} />
    </Fig>
  );
}
/** A path, a cycle and two components in the old town. */
export function PathCycle() {
  const ring = ["A", "C", "B", "D", "F", "A"], path = ["A", "C", "B", "D", "G"], on = (l: string[]) => ([a, b]: Edge) => (l.some((n, i) => i && key(n, l[i - 1]) === key(a, b)) ? "blue" : "faint") as "blue" | "faint", split = { ...alleys, edges: alleys.edges.filter((e) => key(e[0], e[1]) !== "D–G") };
  return (
    <Fig label="Three pictures of the old town with eight places. A path: A, C, B, D, G. A cycle: A, C, B, D, F and back to A. Two components: without the lane from D to G, the places G and E are separate from the others." note="A path visits no place twice. A cycle comes back to its start. In the third picture, the lane D–G is missing, and the town falls into two components.">
      <P w={340} name="Path" net={alleys} style={{ edge: on(path), node: (n) => (path.includes(n) ? "blue" : "") }} />
      <P w={340} name="Cycle" net={alleys} style={{ edge: on(ring), node: (n) => (ring.includes(n) ? "blue" : "") }} />
      <P w={340} name="Two components" net={split} style={{ node: (n) => ("GE".includes(n) ? "green" : "blue") }} />
    </Fig>
  );
}
/** The drawing, and the list of neighbors beside it. */
export function ListForm() {
  const all = Object.keys(five.at);
  return (
    <Fig label={`The graph with five stops, and its adjacency list. ${all.map((n) => `${n}: ${neighbors(five, n).map((m) => m[0]).join(", ")}`).join(". ")}.`} note="One row for each node, with its neighbors behind it. The lane A–B stands there twice: B in the row of A, and A in the row of B.">
      <P net={five} style={{ edge: ([a, b]) => (key(a, b) === "A–B" ? "blue" : "") }} />
      <Pane w={220} h={214}>{all.map((n, i) => <g key={n}><rect className="fig-box" x={8} y={6 + i * 41} width={34} height={34} rx={9} /><T at={[25, 28 + i * 41]}>{n}</T><path className="lab-way" d={`M42 ${23 + i * 41}h18`} />{neighbors(five, n).map(([m], k) => <g key={m}><rect className={`fig-box${key(n, m) === "A–B" ? " blue" : ""}`} x={60 + k * 44} y={6 + i * 41} width={36} height={34} rx={9} /><T at={[78 + k * 44, 28 + i * 41]}>{m}</T></g>)}</g>)}</Pane>
    </Fig>
  );
}
function Table({ order, x = 30, y = 26, size = 30, mark }: { order: string[]; x?: number; y?: number; size?: number; mark?: (a: string, b: string) => string }) {
  const has = (a: string, b: string) => five.edges.some((e) => key(e[0], e[1]) === key(a, b));
  return <>{order.map((a, i) => <g key={a}><T soft at={[x + i * size + size / 2, y - 8]}>{a}</T><T soft at={[x - 14, y + i * size + size / 2 + 5]}>{a}</T>{order.map((b, j) => <g key={b}><rect className={`fig-cell ${mark ? mark(a, b) : has(a, b) ? "blue" : ""}`} style={has(a, b) || mark ? undefined : { opacity: 0.45 }} x={x + j * size + 1.5} y={y + i * size + 1.5} width={size - 3} height={size - 3} rx={6} /><T at={[x + j * size + size / 2, y + i * size + size / 2 + 5]}>{has(a, b) ? 1 : 0}</T></g>)}</g>)}</>;
}
/** One graph, two orders of the rows. */
export const TwoOrders = () => (
  <Fig small label="Two matrices of the same graph with five nodes. In the first, the rows are in the order A, B, C, D, E. In the second, the order is D, A, E, C, B. The ones stand in other fields, but there are 12 in both." note="Both tables describe the same graph. Only the order of the rows and columns has changed, and the ones have moved with it.">
    <Pane w={190} h={186} name="Order A, B, C, D, E"><Table order={["A", "B", "C", "D", "E"]} /></Pane>
    <Pane w={190} h={186} name="Order D, A, E, C, B"><Table order={["D", "A", "E", "C", "B"]} /></Pane>
  </Fig>
);
/** How the entry for A and D in the square arises. */
export function TwoSteps() {
  const on = ["A–B", "B–D", "A–C", "C–D"];
  return (
    <Fig label="Left: the walks from A to D with two steps, over B and over C. Right: the row of A is 0 1 1 0 0, and the column of D is 0 1 1 0 1. In two places, B and C, both have a 1. So the entry is 2." note="Row A says where you can go from A. Column D says from where you can get to D. Where both have a 1, you can change: at B and at C. So there are 2 walks.">
      <P net={five} style={{ edge: ([a, b]) => (on.includes(key(a, b)) ? "blue" : "faint"), node: (n) => ("AD".includes(n) ? "orange" : "BC".includes(n) ? "blue" : "") }} />
      <Pane w={250} h={150}>{["A", "B", "C", "D", "E"].map((n, i) => <g key={n}><T soft at={[92 + i * 34, 18]}>{n}</T>{[["from A", [0, 1, 1, 0, 0]], ["to D", [0, 1, 1, 0, 1]], ["product", [0, 1, 1, 0, 0]]].map(([name, v], r) => <g key={r}>{!i && <T soft to="end" at={[66, 48 + r * 40]}>{name as string}</T>}<rect className={`fig-cell ${(v as number[])[i] ? (r === 2 ? "green" : "blue") : ""}`} x={76 + i * 34} y={27 + r * 40} width={31} height={32} rx={6} /><T at={[91.5 + i * 34, 48 + r * 40]}>{(v as number[])[i]}</T></g>)}</g>)}</Pane>
    </Fig>
  );
}
/** One evening at the Park. */
export function Message() {
  const at: Net["at"] = { P: [170, 130], S: [44, 36], M: [44, 212], B: [296, 212], H: [296, 36] }, price: Record<string, number> = { S: 20, M: 20, B: 20, H: 100 };
  return (
    <Fig label="The Park in the middle. Arrows bring the prices 20 from S, 20 from M, 20 from B and 100 from H. Its own price is 20. The mean is 36." note="Each neighbor sends its number along the edge. The Park adds them to its own 20, and takes the mean: 180 / 5 = 36.">
      <P net={{ h: 240, at, directed: true, edges: [["S", "P"], ["M", "P"], ["B", "P"], ["H", "P"]] }} style={{ mark: ([a]) => price[a], node: (n) => (n === "P" ? "orange" : ""), note: (n) => (n === "P" ? <tspan dx={56} dy={27}>20 → 36</tspan> : ""), edge: ([a]) => (a === "H" ? "blue" : "") }} />
    </Fig>
  );
}
/** A tree, a DAG and a graph with a cycle. */
export function Three() {
  const at: Net["at"] = { A: [80, 24], B: [32, 84], C: [128, 84], D: [80, 142] }, h = 168;
  return (
    <Fig small label="Three directed graphs with four nodes. A DAG that is a tree: A to B, A to C, B to D. A DAG that is no tree: A to B, A to C, B to D, C to D. A graph with a cycle: A to B, B to D, D to C, C to A." note="In the second picture, two ways lead to D, and that is allowed. Follow the arrows: you never come back. In the third one, you do.">
      <P w={160} name="DAG, also a tree" net={{ h, at, directed: true, edges: [["A", "B"], ["A", "C"], ["B", "D"]] }} />
      <P w={160} name="DAG, but no tree" net={{ h, at, directed: true, edges: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"]] }} />
      <P w={160} name="No DAG" net={{ h, at, directed: true, edges: [["A", "B"], ["B", "D"], ["D", "C"], ["C", "A"]] }} style={{ edge: () => "orange" }} />
    </Fig>
  );
}
/** The morning in one column: every arrow points down. */
export function InLine() {
  const order = ["Charge", "Wash", "Brew", "Cool", "Fill", "Label", "Pack", "Go"], y = (n: string) => 22 + order.indexOf(n) * 50;
  return (
    <Fig label={`The eight tasks below each other: ${order.join(", ")}. All seven arrows point down.`} note="One topological order of the morning. The tasks stand in one line, and every arrow points down. If one pointed up, the order would be wrong.">
      <Pane w={300} h={396}>
        {morning.edges.map(([a, b]) => { const from = y(a), to = y(b), near = order.indexOf(b) - order.indexOf(a) === 1, x = 190; return near ? <path key={a + b} className="net-arc" d={`M150 ${from + 17}V${to - 24}`} /> : <path key={a + b} className="net-arc" d={`M${x} ${from}C${x + 22 * (order.indexOf(b) - order.indexOf(a))} ${from} ${x + 22 * (order.indexOf(b) - order.indexOf(a))} ${to} ${x + 8} ${to}`} />; })}
        {morning.edges.map(([a, b]) => { const to = y(b), near = order.indexOf(b) - order.indexOf(a) === 1; return <path key={a + b} className="net-tip" d={near ? `M150 ${to - 18}l-5 -10h10Z` : `M190 ${to}l11 -5.5v11Z`} />; })}
        {order.map((n) => <g key={n} className="net-node"><rect x={112} y={y(n) - 17} width={76} height={34} rx={11} /><text x={150} y={y(n) + 5} textAnchor="middle">{n}</text></g>)}
      </Pane>
    </Fig>
  );
}
/** Values go forward, slopes come back. */
export function BothPasses() {
  const back: Net = { ...calc, edges: calc.edges.map(([a, b]) => [b, a] as Edge) };
  const part: Record<string, string> = { Lm: "1", Ls: "1", ms: "3", mb: "5", sa: "4", sb: "4" }, value: Record<string, number> = { a: 2, b: 3, s: 5, m: 15, L: 20 }, slope: Record<string, number> = { L: 1, m: 1, s: 4, b: 9, a: 4 };
  return (
    <Fig label="Two pictures of the same calculation. Forward: a is 2, b is 3, s is 5, m is 15 and L is 20. Backward: the arrows are turned around. L has the slope 1, m 1, s 1 plus 3 is 4, b 4 plus 5 is 9, and a 4." note="In the first picture, each value waits for the values before it. In the second one, the arrows are turned around, and each number is what flows back along this arrow. At s, 1 and 3 arrive: together 4. At b, 4 and 5 arrive: together 9.">
      <P name="Forward: values" net={calc} style={{ note: (n) => value[n] }} />
      <P name="Backward: slopes" net={back} style={{ note: (n) => slope[n], mark: ([a, b]) => part[a + b], edge: ([, b]) => (b === "s" || b === "b" ? "blue" : ""), node: (n) => ("sb".includes(n) ? "blue" : "") }} />
    </Fig>
  );
}
/** The old town, sorted by the distance from A. */
export function Levels() {
  const at: Net["at"] = { A: [30, 110], C: [102, 60], F: [102, 160], H: [174, 34], B: [174, 104], D: [174, 174], G: [246, 174], E: [312, 174] }, far = hops(alleys, "A").far;
  return (
    <Fig label={`The old town in columns, by the number of lanes from A. ${[0, 1, 2, 3, 4].map((k) => `${k}: ${Object.keys(far).filter((n) => far[n] === k).join(", ")}`).join(". ")}.`} note="The same graph, drawn in columns by the distance from A. Breadth-first search finishes one column before it begins the next one.">
      <P net={{ ...alleys, h: 220, at }} style={{ node: (n) => (n === "A" ? "blue" : "") }}>{[0, 1, 2, 3, 4].map((k) => <g key={k}><rect className="fig-sheet" x={6 + k * 71} y={4} width={48 + (k === 4 ? -2 : 0)} height={200} rx={14} style={{ opacity: 0.6 }} /><T soft at={[30 + k * 71 - (k === 4 ? 2 : 0), 218]}>{k}</T></g>)}</P>
    </Fig>
  );
}
/** Queue and stack, with the same three nodes. */
export function QueueStack() {
  const box = (x: number, y: number, n: string, on?: boolean) => <g key={n}><rect className={`fig-box${on ? " blue" : ""}`} x={x} y={y} width={46} height={36} rx={10} /><T at={[x + 23, y + 23]}>{n}</T></g>, arrow = (d: string, tip: string) => <><path className="net-arc" d={d} /><path className="net-tip" d={tip} /></>;
  return (
    <Fig small label="Queue: C, F and H stand in a row. New ones join at the end, and C, the oldest one, leaves first. Stack: C, F and H lie on top of each other. New ones are put on top, and H, the newest one, leaves first." note="C came first, and H last. In a queue, the oldest one leaves first, as at a shop counter. In a stack, it is the newest one, as with a pile of plates.">
      <Pane w={250} h={150} name="Queue">{box(52, 56, "C", true)}{box(102, 56, "F")}{box(152, 56, "H")}{arrow("M48 74H20", "M10 74l11 -5.5v11Z")}{arrow("M244 74H214", "M203 74l11 -5.5v11Z")}<T soft at={[24, 110]}>out</T><T soft at={[226, 110]}>in</T></Pane>
      <Pane w={250} h={150} name="Stack">{box(100, 28, "H", true)}{box(100, 68, "F")}{box(100, 108, "C")}{arrow("M50 14Q92 6 112 14", "M121 21l-12 -2.4l6.6 -8.4Z")}{arrow("M150 40Q180 24 198 16", "M206 10l-6 10.6l-6 -9.2Z")}<T soft at={[32, 20]}>in</T><T soft at={[222, 18]}>out</T></Pane>
    </Fig>
  );
}
/** The edges by which each search has found the places. */
export function TwoTrees() {
  const down = deep(alleys, "A"), used = Object.entries(down.back).map(([a, b]) => key(a, b)), near = hops(alleys, "A"), first = ["A–C", "A–F", "C–H", "B–C", "D–F", "D–G", "E–G"];
  return (
    <Fig label={`The old town twice, numbered in the order of the visits. Breadth-first: ${near.line.join(", ")}. Depth-first: ${down.line.join(", ")}. The edges on which a new place was found are strong.`} note="The numbers show the order of the visits, and the strong edges how each place was found. Breadth-first gets to H as the fifth, and depth-first as the last one. Each search leaves out another lane.">
      <P name="Breadth-first" net={alleys} style={{ note: (n) => near.line.indexOf(n) + 1, edge: ([a, b]) => (first.includes(key(a, b)) ? "blue" : "dash") }} />
      <P name="Depth-first" net={alleys} style={{ note: (n) => down.line.indexOf(n) + 1, edge: ([a, b]) => (used.includes(key(a, b)) ? "orange" : "dash") }} />
    </Fig>
  );
}
/** An even ring works with two colors, an odd one doesn’t. */
export function Rings() {
  const ring = (n: number): Net["at"] => Object.fromEntries(Array.from({ length: n }, (_, i) => ["ABCDEF"[i], [90 + 62 * Math.sin((2 * Math.PI * i) / n), 90 - 62 * Math.cos((2 * Math.PI * i) / n)] as Spot])), net = (n: number): Net => ({ h: 180, at: ring(n), edges: Array.from({ length: n }, (_, i) => ["ABCDEF"[i], "ABCDEF"[(i + 1) % n]] as Edge) }), look = (n: string) => ("ACE".includes(n) ? "blue" : "green") as "blue" | "green";
  return (
    <Fig small label="A ring with six nodes: filled and hollow nodes take turns, and it works out. A ring with five nodes: A and E are both filled, and they are neighbors." note="Go around, and change the color with each step. With six nodes, it works out at the end. With five, the last one meets the first one, and both have the same color.">
      <P w={180} name="6 nodes" net={net(6)} style={{ node: look }} /><P w={180} name="5 nodes" net={net(5)} style={{ node: look, edge: ([a, b]) => (key(a, b) === "A–E" ? "orange" : "") }} />
    </Fig>
  );
}
/** Guests on one side, teas on the other. */
export const TwoSides = () => (
  <Fig label="Four guests on the left and three teas on the right. Dev likes Mint and Ginger, Esha likes Mint, Gita likes Ginger and Lemon, Hari likes Lemon. No edge links two guests or two teas." note="All edges go from one side to the other. Dev and Gita both like ginger tea. So one could recommend lemon tea to Dev, over three edges: Dev – Ginger – Gita – Lemon.">
    <P net={{ h: 224, box: true, at: { Dev: [60, 30], Gita: [60, 84], Esha: [60, 138], Hari: [60, 192], Mint: [276, 44], Ginger: [276, 112], Lemon: [276, 180] }, edges: [["Dev", "Mint"], ["Dev", "Ginger"], ["Esha", "Mint"], ["Gita", "Ginger"], ["Gita", "Lemon"], ["Hari", "Lemon"]] }} style={{ edge: ([a, b]) => (["DevGinger", "GitaGinger", "GitaLemon"].includes(a + b) ? "blue" : ""), node: (n) => (n === "Dev" || n === "Lemon" ? "orange" : "") }} />
  </Fig>
);
/** Why the smallest open number can’t get any better. */
export const WhyFixed = () => (
  <Fig label="Depot is fixed at 0. Open are M with 3, S with 5 and L with 8. A detour to M over S would cost at least 5, and over L at least 8." note="Only D is fixed. Could M still get less than 3? A detour would first have to go to S or L, and that alone costs 5 or 8. So M is safe. S isn’t: over M, it will drop to 4.">
    <P net={{ h: 226, at: { D: [44, 112], S: [180, 36], M: [270, 112], L: [180, 190] }, edges: [["D", "S", 5], ["D", "M", 3], ["D", "L", 8], ["S", "M"], ["M", "L"]] }} style={{ node: (n) => (n === "D" ? "blue" : n === "M" ? "green" : "orange"), note: (n) => ({ D: "0", S: "5", M: "3", L: "8" })[n], edge: ([a]) => (a === "D" ? "" : "dash") }} />
  </Fig>
);
/** A cycle that gets cheaper with every round. */
export const Endless = () => (
  <Fig label="Arrows from S to A with 5, from A to B with 2, from B to C with −4, from C to A with 1, and from C to T with 3. The cycle A, B, C costs −1." note="One round over A, B and C costs 2 − 4 + 1 = −1. Whoever goes around once more pays 1 less, again and again. So there is no cheapest way to T.">
    <P net={{ h: 200, directed: true, at: { S: [36, 60], A: [120, 60], B: [170, 166], C: [220, 60], T: [306, 60] }, edges: [["S", "A", 5], ["A", "B", 2], ["B", "C", -4], ["C", "A", 1], ["C", "T", 3]] }} style={{ edge: ([a, b]) => (["AB", "BC", "CA"].includes(a + b) ? "orange" : "") }} />
  </Fig>
);
/** What A* knows about a field: the way behind it, and a guess about the way ahead. */
export function Estimate() {
  const u = 30, at = (x: number, y: number): V => [14 + x * u, 12 + y * u], mid = (x: number, y: number): V => [at(x, y)[0] + u / 2, at(x, y)[1] + u / 2], line = (pts: V[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${mid(x, y).join(" ")}`).join("");
  return (
    <Fig label="A field of squares. From S, a way of 5 steps leads to the current square. From there, a dashed line goes 4 squares to the right and 2 up to the goal G. g is 5, h is 6, and f is 11." note="The solid way lies behind the search: g = 5 steps. The dashed one is the estimate: 4 to the side and 2 up, so h = 6. Together f = 11.">
      <Pane w={328} h={196}>{Array.from({ length: 60 }, (_, i) => <rect key={i} className="fig-cell" style={{ opacity: 0.4 }} x={at(i % 10, Math.floor(i / 10))[0] + 1.5} y={at(i % 10, Math.floor(i / 10))[1] + 1.5} width={u - 3} height={u - 3} rx={5} />)}
        <path className="lab-tangent mean" style={{ strokeWidth: 3 }} d={line([[1, 4], [1, 3], [5, 3]])} /><Dash from={mid(5, 3)} to={mid(9, 3)} /><Dash from={mid(9, 3)} to={mid(9, 1)} />
        <circle className="fig-dot blue" cx={mid(5, 3)[0]} cy={mid(5, 3)[1]} r={7} />{([["S", 1, 4], ["G", 9, 1]] as const).map(([n, x, y]) => <g key={n}><rect className="fig-cell orange" x={at(x, y)[0] + 1.5} y={at(x, y)[1] + 1.5} width={u - 3} height={u - 3} rx={5} /><T at={[mid(x, y)[0], mid(x, y)[1] + 5]}>{n}</T></g>)}
        <T at={[mid(3, 3)[0], mid(3, 3)[1] - 10]}>g = 5</T><T at={[mid(7, 3)[0], mid(7, 3)[1] - 10]}>h = 6</T></Pane>
    </Fig>
  );
}
/** The morning on a time axis. */
export function Timeline() {
  const p = plan(morning, minutes), order = ["Brew", "Cool", "Wash", "Fill", "Label", "Pack", "Charge"], x = (t: number) => 58 + t * 2.55;
  return (
    <Fig label={`The tasks of the morning on a time axis from 0 to 105 minutes. ${order.map((n) => `${n} from ${p.start[n]} to ${p.end[n]}`).join(", ")}. Wash has 10 minutes to spare, and Charge 45.`} note="Each bar begins as early as it can. The orange ones follow each other without a gap: this is the longest path. Washing could end 10 minutes later, and charging 45, without any harm (dashed).">
      <Pane w={340} h={250}>
        {[0, 30, 60, 90].map((t) => <g key={t}><line className="fig-thin" x1={x(t)} x2={x(t)} y1={8} y2={218} /><T soft at={[x(t), 238]}>{t}</T></g>)}
        {order.map((n, i) => { const free = n === "Wash" ? 10 : n === "Charge" ? 45 : 0; return <g key={n}><T soft to="end" at={[52, 28 + i * 30]}>{n}</T><rect className={`fig-cell ${p.critical.includes(n) ? "orange" : "blue"}`} x={x(p.start[n])} y={12 + i * 30} width={minutes[n] * 2.55 - 2} height={22} rx={6} />{free > 0 && <Dash from={[x(p.end[n]) + 2, 23 + i * 30]} to={[x(p.end[n] + free) - 2, 23 + i * 30]} />}</g>; })}
        <line className="lab-marker" x1={x(105)} x2={x(105)} y1={8} y2={218} /><T at={[x(105), 238]}>105</T>
      </Pane>
    </Fig>
  );
}
/** Too few edges, exactly enough, and one too many. */
export function TreeOrNot() {
  const at: Net["at"] = { A: [80, 26], B: [28, 82], C: [132, 82], D: [46, 146], E: [116, 146] }, h = 172, some: Edge[] = [["A", "B"], ["A", "C"], ["B", "D"]];
  return (
    <Fig small label="Three graphs with five nodes. 3 edges: E stands alone. 4 edges: all are connected, and there is no cycle. 5 edges: B, D, E, C and A form a cycle." note="With 3 edges, E is cut off. With 4, everything is connected in one way only: a tree. The fifth edge closes a cycle, and nobody needs it.">
      <P w={160} name="3 edges" net={{ h, at, edges: some }} style={{ node: (n) => (n === "E" ? "orange" : "") }} />
      <P w={160} name="4 edges: a tree" net={{ h, at, edges: [...some, ["C", "E"]] }} style={{ edge: () => "green" }} />
      <P w={160} name="5 edges" net={{ h, at, edges: [...some, ["C", "E"], ["D", "E"]] }} style={{ edge: () => "orange" }} />
    </Fig>
  );
}
/** The cheapest edge between two sides is always safe. */
export const Crossing = () => (
  <Fig label="Two groups of nodes. Left: A, B and C. Right: D, E and F. Three edges cross from one side to the other, with the weights 9, 4 and 6. The one with 4 is marked." note="Every network has to cross somewhere from the left side to the right side. Suppose that it did so for 9 or 6. Then you could swap this edge for the one with 4, and all would still be connected, for less.">
    <P net={{ h: 226, at: { A: [84, 40], B: [48, 112], C: [92, 184], D: [252, 40], E: [296, 112], F: [248, 184] }, edges: [["A", "B"], ["B", "C"], ["D", "E"], ["E", "F"], ["A", "D", 9], ["B", "E", 4], ["C", "F", 6]] }} style={{ edge: (e) => (e[2] === 4 ? "green" : e[2] ? "dash" : ""), node: (n) => ("ABC".includes(n) ? "blue" : "") }}><line className="lab-drop" x1={172} x2={172} y1={6} y2={220} /></P>
  </Fig>
);

/** The picture of a question. It shows what is given and never the answer. */
export function AskNet({ of }: { of: string }) {
  const net = asks[of], note = net.note;
  return <div className="fig-ask" role="img" aria-label={`${told(net)}${note ? ` Values: ${Object.entries(note).map(([n, v]) => `${n} ${v}`).join(", ")}.` : ""}`}><Pane w={340} h={net.h}><NetMarks net={net} style={{ note: note && ((n) => note[n]) }} /></Pane></div>;
}
/** The pictures for all questions of a set that need one. */
export const askFigs = (ids: { id: string }[]) => Object.fromEntries(ids.filter((p) => p.id in asks).map((p) => [p.id, <AskNet key={p.id} of={p.id} />]));
