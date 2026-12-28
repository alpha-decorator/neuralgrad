/** Builds the exercises of the Pandas and Matplotlib lessons from short descriptions. */
import type { Snippet, Task } from "./python-code.ts";
import type { Slip } from "./python-slips.ts";

/** What a case gives: Python code for the result, and what the learner sees of the result and the input. Made by scripts/wants.mjs. */
export type Want = { want: string; show?: string; input?: string };
export type Lab = {
  title: string; level?: Task["level"]; text: string; hint: string; def: string; body: string; slips: Slip[];
  /** Eight inputs: four public, then four private. Each is a list of arguments. One with a | in it is a table, written as CSV with | between the rows. */
  cases: string[][];
  /** What stands in the function at first, for an exercise with blanks. */
  start?: string;
  /** Lines below the function. By default it is tried with the first case. */
  post?: string; /** Import lines that the exercise needs beside the usual ones. */ also?: string; files?: Snippet["files"]; numpy?: boolean;
  /** Compare the colors too. */ colors?: boolean;
};
export const isTable = (a: string) => a.includes("|");
const cell = (s: string) => (s === "" ? "None" : /^-?[\d.]+$/.test(s) ? s : s === "True" || s === "False" ? s : JSON.stringify(s));
/** The table of a case as the learner would type it. */
export const literal = (a: string) => {
  const [names, ...rows] = a.split("|").map((r) => r.split(","));
  return `pd.DataFrame({\n${names.map((n, i) => `    ${JSON.stringify(n)}: [${rows.map((r) => cell(r[i] ?? "")).join(", ")}],`).join("\n")}\n})`;
};
export const parts = (t: Lab) => { const [, name, list] = t.def.match(/def (\w+)\((.*)\):/)!; return { name, params: list.split(",").map((p) => p.trim().split("=")[0]) }; };
const flat = (a: string) => (isTable(a) ? `table(${JSON.stringify(a)})` : a);

export function build(raw: Record<string, Lab>, wants: Record<string, Want[] | undefined>, chart: boolean): Record<string, Snippet> {
  return Object.fromEntries(Object.entries(raw).map(([id, t]) => {
    const { name, params } = parts(t), whole = params[0] === "fig", given = chart ? params.slice(1) : params;
    const head = `${chart ? "import matplotlib.pyplot as plt\n" : ""}${t.numpy ? "import numpy as np\n" : ""}${!chart || t.cases[0].some(isTable) || t.post?.includes("pd.") ? "import pandas as pd\n" : ""}${t.also ? `${t.also}\n` : ""}\n${t.def}\n`;
    const sets = t.cases[0].flatMap((a, i) => (isTable(a) ? `${given[i]} = ${literal(a)}` : [])), args = t.cases[0].map((a, i) => (isTable(a) ? given[i] : a));
    const tail = `\n\n${t.post ?? [...sets, chart ? `${whole ? "fig = plt.figure()" : "fig, ax = plt.subplots()"}\n${name}(${[whole ? "fig" : "ax", ...args].join(", ")})\nplt.show()` : `print(${name}(${args.join(", ")}))`].join("\n")}`;
    const calls = t.cases.map((c) => (chart ? `chart(${[name, ...c.map(flat)].join(", ")}${t.colors ? ", colors=True" : ""})` : `${name}(${c.map(flat).join(", ")})`));
    const task: Task = { title: t.title, level: t.level, text: t.text, hint: t.hint, solution: head + t.body + tail, slips: t.slips, goal: chart ? `/charts/${id}.png` : undefined, tests: calls.map((call, i) => ({ call, want: "None", ...wants[id]?.[i] })) };
    return [id, { id, file: `${name}.py`, code: `${head}${t.start ?? "    # your code here\n    pass"}${tail}`, files: t.files, task }];
  }));
}

type Test = Task["tests"][number];
export type Sample = Omit<Snippet, "id" | "move" | "task"> & { move: { text: string; hint: string; tests: Test[]; add?: string; swap?: [from: string, to: string] } };
/** Samples, each with the change that the learner makes afterward. */
export const samples = (raw: Record<string, Sample>): Record<string, Snippet> => Object.fromEntries(Object.entries(raw).map(([id, { move: { add, swap, ...m }, ...s }]) => [id, { id, ...s, move: { ...m, solution: swap ? s.code.replace(swap[0], () => swap[1]) : `${s.code}\n${add}` } }]));
export const last = (want: string): Test => ({ call: "(output.splitlines() or [''])[-1].strip()", as: "the last line", want: JSON.stringify(want) });
/** The last word of the output, for tables and columns with changing spaces. */
export const final = (want: string): Test => ({ call: "(output.split() or [''])[-1]", as: "the last value", want: JSON.stringify(want) });
/** Something that the last chart of the program must contain. `what` is a line of look() in the harness. */
export const has = (what: string, say: string): Test => ({ call: `any(${JSON.stringify(what)} in c for c in charts)`, say });
export const py = (s: TemplateStringsArray) => s.raw[0].trim();
