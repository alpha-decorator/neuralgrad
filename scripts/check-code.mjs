// Runs every code sample of the lessons in the same Python that learners use.
import { readFileSync } from "node:fs";
import { loadPyodide, version } from "pyodide";
import { exercises as algebraExercises } from "../lib/algebra-exercises.ts";
import { problems as algebraProblems } from "../lib/algebra-problems.ts";
import { exercises as calculusExercises } from "../lib/calculus-exercises.ts";
import { problems as calculusProblems } from "../lib/calculus-problems.ts";
import { exercises } from "../lib/math-exercises.ts";
import { problems } from "../lib/math-problems.ts";
import { AIM_COLUMNS, AIM_ROWS, aims } from "../lib/numpy-aims.ts";
import { code as python } from "../lib/python-code.ts";
import { examples, hide } from "../lib/show-examples.ts";
import { exercises as statisticsExercises } from "../lib/statistics-exercises.ts";
import { problems as statisticsProblems } from "../lib/statistics-problems.ts";
import { exercises as probabilityExercises } from "../lib/probability-exercises.ts";
import { problems as probabilityProblems } from "../lib/probability-problems.ts";
import { exercises as inferenceExercises } from "../lib/inference-exercises.ts";
import { problems as inferenceProblems } from "../lib/inference-problems.ts";
import { exercises as graphExercises } from "../lib/graphs-exercises.ts";
import { problems as graphProblems } from "../lib/graphs-problems.ts";
import { checkArgs } from "./check-args.mjs";

// `npm run check-code -- math` checks only the math problems, `-- numpy` one book, and `-- numpy 1/3` the first third of it, so that several can run at the same time.
const names = ["python", "python-deep", "numpy", "numpy-deep", "pandas", "pandas-deep", "matplotlib", "matplotlib-deep"], some = names.filter((x) => process.argv.includes(x)), books = some.length || process.argv.includes("math") ? some : names;
const exported = { python: "code", "python-deep": "deep", numpy: "np", "numpy-deep": "nd", pandas: "pd", "pandas-deep": "pdx", matplotlib: "plt", "matplotlib-deep": "pltx" }, code = {}, inText = {};
for (const b of books) {
  Object.assign(code, (await import(`../lib/${b}-code.ts`))[exported[b]]);
  for (const [k, s] of Object.entries((await import(`../lib/${b}-shown.ts`)).shown)) inText[`${b} ${k}`] = s;
}
const py = await loadPyodide({ indexURL: `public/pyodide/${version}/` });
py.runPython(readFileSync("public/py/harness.py", "utf8"));
for (const n of ["numpy", ...(books.some((b) => names.indexOf(b) > 3) ? ["pandas"] : []), ...(books.some((b) => b.startsWith("matplotlib")) ? ["matplotlib"] : [])]) { await py.loadPackage(n, { messageCallback() {} }); py.globals.get("prepare")(n); }
const [part, of] = process.argv.find((x) => /^\d\/\d$/.test(x))?.split("/").map(Number) ?? [1, 1], mine = Object.values(code).filter((_, i) => i % of === part - 1);
const handle = py.globals.get("handle"), show = process.argv.includes("--show");
let bad = 0, slips = 0, shown = 0, changes = 0;
const no = (id, why) => { bad++; console.log(`✗ ${id}: ${why}`); };
const run = (s, kind, text = s.code) => {
  let out = "";
  const r = JSON.parse(handle(JSON.stringify({ kind, code: text, name: s.file, files: s.files, tests: s.task && (s.move ? s.task.tests : hide(s.task, s.files)), start: s.code, slips: s.task?.slips?.map(([from, to, why]) => [s.task.solution.replace(from, () => to), why]) }), (t) => { out += t; }));
  return { ...r, out };
};
for (const s of mine) {
  const r = run(s, "run");
  if (show) console.log(`--- ${s.id}\n${r.out}${r.error ? r.error.text : ""}`);
  if (s.task) {
    const rows = examples(s), same = new Set(rows.map((r) => r.input));
    if (rows.length !== 8) no(s.id, `has ${rows.length} cases instead of 4 public and 4 private ones`);
    if (same.size < rows.length) no(s.id, "shows an example twice");
    if (rows.some((r) => !r.input || / = $/m.test(r.input))) no(s.id, "has an example without input");
    shown += rows.length;
    const first = run(s, "check"), end = run(s, "check", s.task.solution);
    if (!first.error && first.results.every((t) => t.ok)) no(s.id, "passes before the learner has done anything");
    if (end.error) no(s.id, `the solution stops: ${end.error.last}`);
    for (const t of end.results) if (!t.ok) no(s.id, `the solution fails: ${t.say}`);
    for (const [from, to, why] of s.task.slips ?? []) {
      if (s.task.solution.split(from).length !== 2) { no(s.id, `a mistake must replace something that appears once: ${from}`); continue; }
      const r = run(s, "check", s.task.solution.replace(from, () => to));
      if (!r.error && r.results.every((t) => t.ok)) no(s.id, `this mistake passes every test: ${to}`);
      else if (r.teach !== why) no(s.id, `a mistake gets another explanation: ${to}\n    → ${r.teach}`);
      slips++;
    }
    if (!s.task.slips) no(s.id, "has no typical mistakes");
    if (show) for (const t of first.results) console.log(`   ${t.ok ? "✓" : "·"} ${t.say}`);
  } else if ((r.error?.kind ?? undefined) !== s.fails) no(s.id, `expected ${s.fails ?? "no error"}, got ${r.error?.last ?? "no error"}`);
  if (s.move) {
    const m = { ...s, task: s.move }, first = run(m, "check"), end = run(m, "check", s.move.solution);
    if (!first.error && first.results.every((t) => t.ok)) no(s.id, "the change passes before it is made");
    if (end.error) no(s.id, `the change stops: ${end.error.last}`);
    for (const t of end.results) if (!t.ok) no(s.id, `the change fails: ${t.say}`);
    changes++;
  } else if (!s.task && s.id !== "homeNet") no(s.id, "has nothing for the learner to write");
  if (s.guess) {
    if (!r.out.split("\n").includes(s.guess.answer)) console.log(`check by hand, ${s.id}: ${s.guess.q} → ${s.guess.answer}`);
  }
  if (s.steps) { const t = run(s, "trace"); if (t.error || t.steps.length < 3) no(s.id, `can’t be stepped through: ${t.error?.last ?? t.steps.length}`); }
}
for (const [id, s] of Object.entries(inText)) {
  const r = run({ id, file: "main.py", files: s.files ?? (s.week ? python.open.files : {}) }, "run", s.code), saw = (r.out + (r.error ? r.error.text : "")).trimEnd();
  if (saw !== s.out) no(id, `the example in the text shows:\n${saw}`);
}
for (const a of Object.values(aims).flat()) {
  const got = JSON.parse(py.runPython(`import json, numpy as np\na = np.arange(${AIM_ROWS * AIM_COLUMNS}).reshape(${AIM_ROWS}, ${AIM_COLUMNS})\njson.dumps(sorted(np.asarray(a[${a.answer}]).ravel().tolist()))`));
  const want = Array.from({ length: AIM_ROWS * AIM_COLUMNS }, (_, i) => i).filter((i) => a.on(Math.floor(i / AIM_COLUMNS), i % AIM_COLUMNS));
  if (`${got}` !== `${want}`) no(a.say, `a[${a.answer}] selects ${got}`);
}
const work = (by) => JSON.parse(py.runPython(`import json, math, statistics as st\njson.dumps([float(v) for v in ${by}])`)), alike = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= 0.006);
let sums = 0;
const seen = new Set();
for (const p of [...Object.values(problems), ...Object.values(exercises), ...Object.values(algebraProblems), ...Object.values(algebraExercises), ...Object.values(calculusProblems), ...Object.values(calculusExercises), ...Object.values(statisticsProblems), ...Object.values(statisticsExercises), ...Object.values(probabilityProblems), ...Object.values(probabilityExercises), ...Object.values(inferenceProblems), ...Object.values(inferenceExercises), ...Object.values(graphProblems), ...Object.values(graphExercises)].flat()) {
  if (seen.has(p.id)) no(p.id, "is the id of two problems");
  seen.add(p.id);
  const right = p.fields.map((x) => x.answer), all = [right];
  if (!alike(work(p.by), right)) no(p.id, `the answer is ${work(p.by)}, not ${right}`);
  for (const m of p.slips) {
    if (!alike(work(m.by), m.got)) no(p.id, `this mistake gives ${work(m.by)}, not ${m.got}`);
    if (all.some((a) => alike(a, m.got))) no(p.id, `${m.got} is listed twice, or is right`);
    all.push(m.got); slips++;
  }
  sums++;
}
const told = { calls: 0, params: 0 };
if (part === 1) for (const b of books) { const t = await checkArgs(py, b, no); told.calls += t.calls; told.params += t.params; }
if (told.calls) console.log(`${told.calls} functions and ${told.params} parameters are explained.`);
console.log(bad ? `${bad} problems` : `${books.join() || "math"} ${part}/${of}: all ${mine.length} samples, ${changes} changes, ${shown} examples and ${sums} math problems are right, and all ${slips} mistakes get their own explanation.`);
process.exit(bad ? 1 : 0);
