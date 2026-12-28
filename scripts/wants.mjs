// Works out what the test cases of the exercises give, from the solutions, and draws the charts to make.
// npm run wants -- pandas | matplotlib | matplotlib-deep | pandas-deep | numpy | numpy-deep | python-deep (one or more), with --show to read the results.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { loadPyodide, version } from "pyodide";
import { isTable, parts } from "../lib/lab.ts";

const books = ["numpy", "numpy-deep", "pandas", "pandas-deep", "matplotlib", "matplotlib-deep", "python-deep"].filter((b) => process.argv.includes(b));
if (!books.length) throw new Error("Say which: numpy, numpy-deep, pandas, pandas-deep, matplotlib, matplotlib-deep or python-deep");
const py = await loadPyodide({ indexURL: `public/pyodide/${version}/` });
py.runPython(readFileSync("public/py/harness.py", "utf8"));
for (const n of [...(books.join() === "python-deep" ? [] : ["numpy"]), ...(books.some((b) => b.startsWith("pandas") || b.startsWith("matplotlib")) ? ["pandas"] : []), ...(books.some((b) => b.startsWith("matplotlib")) ? ["matplotlib"] : [])]) { await py.loadPackage(n, { messageCallback() {} }); py.globals.get("prepare")(n); }
const handle = py.globals.get("handle");
// Results as code, beside the way the learner sees them.
// The NumPy Deep dive has results from linear algebra, where a 0 often comes out as 1e-17.
py.runPython(`def neat(v):
    np = sys.modules.get("numpy")
    if isinstance(v, tuple):
        return tuple(map(neat, v))
    return v.round(10) + 0.0 if array(v) and v.dtype.kind == "f" else v
NEAT = ${books.includes("numpy-deep") ? "True" : "False"}`);
py.runPython("def results(solution, name, files, calls):\n    err, marks, _ = judge(solution, name, json.loads(files), [{'call': c, 'want': 'None'} for c in json.loads(calls)])\n    if err:\n        raise RuntimeError(err['text'])\n    for m in marks:\n        if NEAT and 'got' in m: m['got'] = neat(m['got'])\n    return json.dumps([[source_of(m['got']) if 'got' in m else '!!' + m['say'], plain(m)] for m in marks])");
const results = py.globals.get("results"), table = (a) => py.runPython(`words(table(${JSON.stringify(a)}))`);
for (const book of books) {
  const { tasks, raw } = await import(`../lib/${book}-tasks.ts`), all = {};
  for (const s of Object.values(tasks)) {
    const out = JSON.parse(results(s.task.solution, s.file, JSON.stringify(s.files ?? {}), JSON.stringify(s.task.tests.filter((t) => !t.say).map((t) => t.call))));
    out.forEach(([code, text], i) => { if (code.startsWith("!!") || text.endsWith("...")) throw new Error(`${s.id}, case ${i + 1}: ${code.slice(0, 300)}`); });
    if (book === "numpy") { all[s.id] = out.map(([, text]) => text); continue; }
    if (book === "numpy-deep") {
      all[s.id] = out.map(([, text]) => text);
      if (process.argv.includes("--show")) console.log(`== ${s.id}\n${out.map(([, text], i) => `${s.task.tests[i].call.replaceAll("\n", " ; ")}  →  ${text.replaceAll("\n", " ")}`).join("\n")}`);
      continue;
    }
    if (book === "python-deep") {
      all[s.id] = out.map(([want]) => ({ want }));
      if (process.argv.includes("--show")) console.log(`== ${s.id}\n${out.map(([want], i) => `${s.task.tests[i].call.replaceAll("\n", " ; ")}  →  ${want}`).join("\n")}`);
      continue;
    }
    const t = raw[s.id], { name, params } = parts(t), given = book.startsWith("matplotlib") ? params.slice(1) : params, first = book.startsWith("matplotlib") ? [params[0]] : [];
    all[s.id] = out.map(([want, show], i) => {
      const c = t.cases[i], call = `${name}(${[...first, ...c.map((a, k) => (isTable(a) ? given[k] : a))].join(", ")})`;
      return { want, ...(show === want ? {} : { show }), input: [call, ...c.flatMap((a, k) => (isTable(a) ? `${given[k]}:\n${table(a)}` : []))].join("\n\n") };
    });
    if (process.argv.includes("--show")) console.log(`== ${s.id}\n${all[s.id].map((x) => `${x.input}\n→ ${x.show ?? x.want}`).join("\n")}`);
    if (book.startsWith("matplotlib")) {
      const r = JSON.parse(handle(JSON.stringify({ kind: "run", code: s.task.solution, name: s.file, files: s.files })));
      if (r.error || r.pictures?.length !== 1) throw new Error(`${s.id}: ${r.error?.text ?? "it should show one chart"}`);
      if (!existsSync("public/charts")) mkdirSync("public/charts");
      writeFileSync(`public/charts/${s.id}.png`, Buffer.from(r.pictures[0].data, "base64"));
    }
  }
  writeFileSync(`lib/${book}-wants.ts`, `/** Made by \`npm run wants -- ${book}\` from the solutions in ${book}-tasks.ts. Don’t edit it by hand. */\n${book.startsWith("numpy") ? "" : 'import type { Want } from "./lab.ts";\n'}export const wants: Record<string, ${book.startsWith("numpy") ? "string" : "Want"}[] | undefined> = ${JSON.stringify(all, null, 1)};\n`);
  console.log(`${book}: ${Object.keys(all).length} exercises`);
}
process.exit(0);
