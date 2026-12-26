import type { Snippet, Task, Test } from "./python-code.ts";

/** `n` is the position of the example in the tests of the task, to match it with the results of a check. `of` is what the output is called. */
export type Example = { n: number; input: string; output: string; of: string };

const first = (program: string, name: string) => program.match(new RegExp(`^${name} = (.*?)(?:\\s{2,}#.*)?$`, "m"))?.[1] ?? "";
const plain = (s: string) => s.replace(/\\n/g, "\n");
const result = (t: Test) => {
  if (t.show !== undefined) return t.show;
  if (!t.as) return t.want!;
  return t.want![0] === "[" ? [...t.want!.matchAll(/'([^']*)'/g)].map((m) => m[1]).join("\n") || "(empty)" : plain(t.want!.slice(1, -1));
};

/** The cases of an exercise that the learner can read. The others are private. Everything is in the page’s own code, so private means “not shown”, not “secret”. */
export const PUBLIC = 4;
export const hide = (task: Pick<Task, "tests" | "solution">, files?: Snippet["files"]): Test[] => {
  const late = new Set(examples({ task, files }).slice(PUBLIC).map((c) => c.n));
  return task.tests.map((t, n) => (late.has(n) ? { ...t, hidden: true } : t));
};

/** The tests of a task as examples with input and output. Tests with their own sentence check something else and are left out. */
export function examples({ task, files = {} }: { task?: Pick<Task, "tests" | "solution">; files?: Snippet["files"] }): Example[] {
  const all = (task?.tests ?? []).map((t, n) => ({ t, n })).filter(({ t }) => t.want && !t.say);
  const names = [...new Set(all.flatMap(({ t }) => Object.keys(t.with ?? {})))], data = [...new Set(all.flatMap(({ t }) => Object.keys(t.files ?? {})))];
  const input = (t: Test) => t.input ? t.input : data.length ? data.map((f) => (t.files?.[f] ?? files[f]).trimEnd() || "(empty file)").join("\n\n")
    : names.length ? names.map((k) => `${k} = ${t.with?.[k] ?? first(task!.solution, k)}`).join("\n")
    : !t.as && t.call.includes("(") && !t.call.startsWith("(") ? t.call : "The program as it is";
  return all.map(({ t, n }) => { const i = input(t); return { n, input: i, output: result(t), of: i === t.call || t.input ? "" : t.as === "the output" ? "what it prints" : (t.as ?? t.call).replace(/^\((.*)\)$/, "$1") }; });
}
