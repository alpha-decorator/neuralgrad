/** The graphs of the lessons on graphs, and the algorithms that walk through them. The text, the interactives, the diagrams and the exercises use the same numbers, so check them all after a change here.
    Positions are pixels in a picture that is 340 wide. Neighbors are always visited in the order of the alphabet. */
export type Spot = [x: number, y: number];
export type Edge = [from: string, to: string, weight?: number];
export type Net = { at: Record<string, Spot>; edges: Edge[]; directed?: boolean; h: number; names?: Record<string, string>; /** The words stand inside wide boxes. */ box?: boolean };

/** The seven places of the bottle round. A weight is the time in minutes. */
export const town: Net = {
  h: 262, names: { D: "Depot", S: "Station", M: "Market", L: "Library", P: "Park", B: "Bakery", H: "Harbor" },
  at: { D: [34, 122], S: [112, 34], M: [140, 130], L: [88, 220], P: [222, 42], B: [232, 186], H: [306, 108] },
  edges: [["D", "S", 5], ["D", "M", 3], ["D", "L", 8], ["S", "M", 1], ["S", "P", 4], ["M", "P", 7], ["M", "B", 10], ["M", "L", 4], ["L", "B", 6], ["P", "B", 2], ["P", "H", 7], ["B", "H", 3]],
};
/** The same places. A weight is the price of a cable, in hundreds of rupees. All are different, so the cheapest network is the only one. */
export const cables: Net = { ...town, edges: [["D", "S", 4], ["D", "M", 3], ["D", "L", 12], ["S", "M", 1], ["S", "P", 8], ["M", "P", 9], ["M", "B", 11], ["M", "L", 5], ["L", "B", 10], ["P", "B", 2], ["P", "H", 7], ["B", "H", 6]] };
/** The old town: narrow lanes, one ring and dead ends. */
export const alleys: Net = {
  h: 250, at: { A: [34, 92], C: [108, 42], F: [108, 150], H: [190, 30], B: [186, 108], D: [190, 196], G: [262, 160], E: [306, 84] },
  edges: [["A", "C"], ["A", "F"], ["C", "H"], ["C", "B"], ["F", "D"], ["B", "D"], ["D", "G"], ["G", "E"]],
};
/** Five stops, small enough to be written down as a table. */
export const five: Net = { h: 214, at: { A: [40, 60], B: [150, 34], C: [104, 160], D: [222, 140], E: [302, 66] }, edges: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"], ["C", "D"], ["D", "E"]] };
/** Six crossings for the puzzle with the one-way streets. */
export const ways: Net = { h: 236, at: { A: [40, 118], B: [118, 36], C: [118, 200], D: [220, 36], E: [220, 200], F: [300, 118] }, edges: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"], ["C", "E"], ["D", "E"], ["D", "F"], ["E", "F"]] };
/** What has to happen in the morning before the cart may leave. */
export const morning: Net = {
  h: 330, directed: true, box: true, at: { Brew: [112, 28], Cool: [112, 88], Wash: [262, 88], Fill: [186, 146], Label: [186, 202], Pack: [120, 256], Charge: [262, 256], Go: [186, 308] },
  edges: [["Brew", "Cool"], ["Cool", "Fill"], ["Wash", "Fill"], ["Fill", "Label"], ["Label", "Pack"], ["Pack", "Go"], ["Charge", "Go"]],
};
export const minutes: Record<string, number> = { Brew: 15, Cool: 40, Wash: 45, Fill: 25, Label: 10, Pack: 15, Charge: 60, Go: 0 };
/** Dev’s first plan: two circles that share one arrow, Pack → Check. */
export const stuck: Net = {
  h: 250, directed: true, box: true, at: { Fill: [54, 34], Label: [54, 134], Check: [178, 34], Pack: [178, 134], List: [288, 84], Go: [178, 222] },
  edges: [["Fill", "Label"], ["Fill", "Check"], ["Label", "Pack"], ["Pack", "Check"], ["Check", "Label"], ["Check", "List"], ["List", "Pack"], ["Pack", "Go"]],
};
/** L = (a + b)·b + (a + b), with a = 2 and b = 3. The value s is used twice. */
export const calc: Net = { h: 236, directed: true, at: { a: [40, 60], b: [40, 180], s: [136, 60], m: [218, 160], L: [304, 60] }, edges: [["a", "s"], ["b", "s"], ["b", "m"], ["s", "m"], ["s", "L"], ["m", "L"]] };
export const calcValue: Record<string, number> = { a: 2, b: 3, s: 5, m: 15, L: 20 }, calcSlope: Record<string, number> = { L: 1, m: 1, s: 4, b: 9, a: 4 };
/** On B → A, the cart brings empty bottles back and earns money, so the weight is below zero. */
export const earning: Net = { h: 226, directed: true, at: { S: [36, 112], A: [136, 36], B: [136, 188], C: [232, 36], T: [306, 130] }, edges: [["S", "A", 4], ["S", "B", 5], ["B", "A", -3], ["A", "C", 3], ["C", "T", 2], ["B", "T", 8]] };
/** Seven neighboring shops that want two flavors. */
export const shops: Net = { h: 244, at: { A: [40, 50], B: [150, 30], C: [270, 50], D: [60, 160], E: [170, 128], F: [300, 160], G: [180, 214] }, edges: [["A", "B"], ["B", "C"], ["A", "D"], ["B", "E"], ["C", "F"], ["D", "G"], ["E", "D"], ["F", "G"], ["E", "F"]] };

const order = (a: string, b: string) => (a < b ? -1 : 1);
export const neighbors = (g: Net, n: string) => g.edges.flatMap(([a, b, w = 1]) => (a === n ? [[b, w]] : b === n && !g.directed ? [[a, w]] : []) as [string, number][]).sort((p, q) => order(p[0], q[0]));
export const degree = (g: Net, n: string) => g.edges.filter(([a, b]) => a === n || b === n).length;
export const nodes = (g: Net) => Object.keys(g.at);
export const key = (a: string, b: string) => (a < b ? `${a}–${b}` : `${b}–${a}`);

/** Everything that can be reached, with the number of steps. */
export function hops(g: Net, from: string) {
  const far: Record<string, number> = { [from]: 0 }, line = [from];
  for (const n of line) for (const [m] of neighbors(g, n)) if (!(m in far)) { far[m] = far[n] + 1; line.push(m); }
  return { far, line };
}
/** The connected parts, each as a list of nodes. */
export function parts(g: Net) {
  const out: string[][] = [];
  for (const n of nodes(g)) if (!out.some((p) => p.includes(n))) out.push(hops({ ...g, directed: false }, n).line);
  return out;
}
/** Depth-first: the order of the visits, and the node from which each one was found. */
export function deep(g: Net, from: string) {
  const line: string[] = [], back: Record<string, string> = {};
  const go = (n: string) => { line.push(n); for (const [m] of neighbors(g, n)) if (!line.includes(m)) { back[m] = n; go(m); } };
  go(from);
  return { line, back };
}
/** Each step fixes the open node with the smallest distance, and then looks at its neighbors. */
export function dijkstra(g: Net, from: string) {
  const far: Record<string, number> = { [from]: 0 }, via: Record<string, string> = {}, done: string[] = [];
  for (;;) {
    const n = Object.keys(far).filter((k) => !done.includes(k)).sort((a, b) => far[a] - far[b] || order(a, b))[0];
    if (!n) return { far, via, done };
    done.push(n);
    for (const [m, w] of neighbors(g, n)) if (!done.includes(m) && far[n] + w < (far[m] ?? Infinity)) { far[m] = far[n] + w; via[m] = n; }
  }
}
export function kruskal(g: Net) {
  const take: Edge[] = [], skip: Edge[] = [];
  for (const e of [...g.edges].sort((a, b) => a[2]! - b[2]!)) (parts({ ...g, edges: take }).some((p) => p.includes(e[0]) && p.includes(e[1])) ? skip : take).push(e);
  return { take, skip };
}
export function prim(g: Net, from: string) {
  const inside = [from], take: Edge[] = [];
  while (inside.length < nodes(g).length) {
    const e = g.edges.filter(([a, b]) => inside.includes(a) !== inside.includes(b)).sort((a, b) => a[2]! - b[2]!)[0];
    take.push(e); inside.push(inside.includes(e[0]) ? e[1] : e[0]);
  }
  return { inside, take };
}
export const cost = (es: Edge[]) => es.reduce((t, e) => t + (e[2] ?? 1), 0);
/** Is there a way along the arrows from `from` to `to`? */
export const reaches = (g: Net, from: string, to: string) => to in hops(g, from).far;
export const circle = (g: Net) => g.edges.some(([a, b]) => reaches(g, b, a));
/** The earliest start and end of each task, if everything runs as early as it can, and the tasks that decide the end. */
export function plan(g: Net, time: Record<string, number>) {
  const end: Record<string, number> = {}, start: Record<string, number> = {}, first = (n: string) => g.edges.filter((e) => e[1] === n).map((e) => e[0]);
  const finish = (n: string): number => (end[n] ??= (start[n] = Math.max(0, ...first(n).map(finish))) + time[n]);
  nodes(g).forEach(finish);
  const total = Math.max(...Object.values(end)), late: Record<string, number> = {}, last = (n: string): number => (late[n] ??= Math.min(total, ...g.edges.filter((e) => e[0] === n).map((e) => last(e[1]) - time[e[1]])));
  nodes(g).forEach(last);
  return { start, end, total, critical: nodes(g).filter((n) => late[n] === end[n]) };
}
/** Search on a field of squares. `pull` is the weight of the guess: 0 is Dijkstra, 1 is A*. */
export function search(w: number, h: number, walls: Set<number>, from: number, to: number, pull: number) {
  const guess = (i: number) => Math.abs((i % w) - (to % w)) + Math.abs(Math.floor(i / w) - Math.floor(to / w));
  const g = new Map([[from, 0]]), via = new Map<number, number>(), closed: number[] = [], shut = new Set<number>();
  for (;;) {
    let n = -1;
    for (const k of g.keys()) if (!shut.has(k)) { const f = (i: number) => g.get(i)! + pull * guess(i); if (n < 0 || f(k) < f(n) || (f(k) === f(n) && (pull ? guess(k) < guess(n) : false))) n = k; }
    if (n < 0) return { closed, way: [] as number[] };
    shut.add(n); closed.push(n);
    if (n === to) break;
    const x = n % w, y = Math.floor(n / w);
    for (const [a, b] of [[x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1]]) { const m = b * w + a; if (a < 0 || b < 0 || a >= w || b >= h || walls.has(m) || shut.has(m)) continue; const c = g.get(n)! + 1; if (c < (g.get(m) ?? Infinity)) { g.set(m, c); via.set(m, n); } }
  }
  const way = [to]; while (way[0] !== from) way.unshift(via.get(way[0])!);
  return { closed, way };
}
/** One evening: every place takes the mean of its own number and those of its neighbors. */
export const evening = (g: Net, v: Record<string, number>) => Object.fromEntries(nodes(g).map((n) => { const all = [n, ...neighbors(g, n).map((m) => m[0])]; return [n, all.reduce((t, m) => t + v[m], 0) / all.length]; }));

/** The pictures of the exercises. The key is the id of the exercise. `note` is a value beside a node. */
const n = (h: number, at: Net["at"], edges: string, directed = false, note?: Record<string, number>): Net & { note?: Record<string, number> } => ({ h, at, directed, note, edges: edges.split(" ").map((e) => { const [ab, w] = e.split(":"); return w ? [ab[0], ab[1], +w] : [ab[0], ab[1]]; }) });
const row: Net["at"] = { A: [36, 104], B: [104, 40], C: [104, 168], D: [176, 104], E: [244, 40], F: [244, 168], G: [308, 104] };
const crossed: Net["at"] = { A: [60, 40], B: [260, 40], C: [60, 180], D: [260, 180] };
const seven = n(214, { A: [36, 104], B: [110, 40], D: [110, 170], C: [190, 30], E: [190, 118], F: [272, 56], G: [300, 160] }, "AB AD BC BE DE CF EG FG");
const kitchen = n(210, { A: [36, 44], B: [36, 168], C: [124, 104], D: [216, 44], E: [216, 168], F: [304, 104] }, "AC BC CD CE BE DF EF", true);
const parts6 = n(208, { A: [36, 104], B: [112, 36], C: [112, 172], D: [218, 36], E: [218, 172], F: [304, 104] }, "AB:3 AC:5 BC:4 BD:8 CE:7 DE:2 DF:6 EF:9");
const houses = n(224, { A: [34, 112], B: [116, 32], C: [116, 192], D: [192, 112], E: [306, 112] }, "AC:1 DE:2 BE:3 BD:4 BC:5 AB:6 CE:7 CD:8");
const diamonds = n(208, row, "AB AC BD CD DE DF EG FG");
export const asks: Record<string, Net & { note?: Record<string, number> }> = {
  "gb-degree": n(206, { A: [50, 40], B: [40, 168], C: [150, 168], D: [186, 60], E: [300, 34], F: [286, 140] }, "AB AC AD BC CD DE DF"),
  "gb-kinds": n(214, { A: [170, 34], B: [44, 110], C: [170, 182], D: [298, 110] }, "AB:3 AC:5 BC:1 CB:2 CD:4 DA:2", true),
  "gb-c-read": n(208, { A: [36, 104], B: [112, 36], C: [112, 172], D: [212, 36], E: [304, 80], F: [234, 172] }, "AB:2 AC:6 BD:3 CF:5 DE:1 EF:2 BC:3"),
  "gb-c-comp": n(206, { A: [40, 40], B: [150, 40], C: [150, 160], D: [40, 160], E: [226, 60], F: [304, 60], G: [262, 128], H: [304, 184] }, "AB AC BD EF FG"),
  "st-walks": n(190, { A: [50, 40], B: [50, 150], C: [170, 95], D: [290, 95] }, "AB BC AC CD"),
  "st-c-rows": n(200, crossed, "AB BC CA DB BD CB", true),
  "st-c-rounds": n(214, { A: [60, 60], B: [60, 180], C: [170, 120], D: [286, 120] }, "AC BC CD", false, { A: 0, B: 0, C: 6, D: 10 }),
  "dg-acyc": n(210, { A: [36, 56], B: [130, 56], C: [222, 40], D: [190, 130], E: [70, 176], F: [300, 170] }, "AB BC CD DB AE EF CF", true),
  "dg-c-in": kitchen, "dg-c-orders": kitchen,
  "dg-c-paths": n(224, { A: [36, 110], B: [110, 40], C: [110, 184], D: [190, 96], E: [262, 36], F: [304, 160] }, "AB AC BD CD DE DF EF CF", true),
  "dg-c-stop": n(206, { A: [36, 60], B: [116, 60], C: [200, 60], D: [290, 60], E: [246, 158], F: [130, 172] }, "AB BC CD DE EC EF", true),
  "sg-bfs": seven, "sg-dfs": seven,
  "sg-c-queue": n(208, { A: [40, 104], B: [130, 36], C: [130, 104], D: [130, 172], E: [220, 104], F: [304, 104] }, "AB AC AD BE DE EF"),
  "sg-c-back": n(206, { A: [170, 28], B: [90, 96], E: [250, 96], C: [44, 172], D: [130, 172], F: [212, 172], G: [298, 172] }, "AB AE BC BD EF EG"),
  "sg-c-odd": n(214, { A: [170, 28], B: [70, 96], C: [106, 190], D: [234, 190], E: [270, 96] }, "AB BC CD DE EA BE"),
  "sg-c-walk": alleys,
  "sp-dij": n(208, { A: [36, 104], B: [130, 36], C: [130, 172], D: [226, 36], E: [304, 120] }, "AB:4 AC:1 BC:2 BD:5 CD:8 DE:3 CE:12"),
  "sp-bf": n(208, { S: [40, 104], A: [170, 36], B: [170, 172], T: [300, 104] }, "SA:6 SB:4 BA:-3 AT:2 BT:5", true),
  "sp-c-closed": { ...town, edges: town.edges.filter((e) => e[0] !== "P" || e[1] !== "B") },
  "sp-c-order": n(208, { A: [36, 104], B: [170, 36], C: [120, 176], D: [210, 150], E: [304, 80] }, "AB:7 AC:3 CD:2 BD:1 BE:6 DE:9"),
  "tr-kruskal": parts6, "tr-prim": parts6, "tr-c-kr": houses, "tr-c-max": houses,
  "gp-reach": n(208, { A: [40, 56], B: [150, 40], C: [110, 160], D: [212, 130], E: [304, 60], F: [300, 182] }, "AB BC CA CD DE FD", true),
  "gp-courses": n(208, { A: [36, 44], B: [36, 168], C: [128, 44], D: [218, 44], E: [170, 168], F: [304, 110] }, "AC BC CD DF BE EF", true),
  "gp-rank": n(186, { A: [60, 40], B: [280, 40], C: [170, 152] }, "AB AC BC CA", true),
  "gd-bfs": diamonds, "gd-dfs": diamonds,
  "gd-dij": n(214, { A: [36, 104], B: [120, 36], C: [130, 176], D: [226, 60], E: [304, 170] }, "AB:2 AC:7 BC:3 BD:8 CD:1 DE:4 CE:9"),
  "gd-kr": n(220, { A: [40, 36], B: [300, 36], C: [170, 192], D: [170, 104] }, "AB:1 BC:6 CD:2 AD:7 AC:4 BD:5"),
  "gd-neg": n(208, { A: [40, 60], B: [170, 60], C: [90, 176], D: [300, 60] }, "AB:5 AC:8 CB:-6 BD:3", true),
  "gd-wide": n(208, { A: [40, 104], B: [170, 36], C: [170, 172], D: [300, 104] }, "AB:8 BD:3 AC:5 CD:6 BC:7"),
  "gd-stops": n(214, { A: [40, 60], B: [160, 34], C: [150, 180], D: [300, 110] }, "AB:100 BC:100 CD:100 AC:500 BD:600", true),
  "gd-beam": n(208, { S: [40, 104], a: [170, 36], b: [170, 172], T: [300, 104] }, "Sa:0.6 Sb:0.4 aT:0.3 bT:0.9", true),
};
