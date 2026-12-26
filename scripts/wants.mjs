// Works out what the test cases of the exercises give, from the solutions, and draws the charts to make.
// npm run wants -- pandas | matplotlib | numpy (one or more), with --show to read the results.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { loadPyodide, version } from "pyodide";
import { isTable, parts } from "../lib/lab.ts";

const books = ["numpy", "pandas", "matplotlib"].filter((b) => process.argv.includes(b));
if (!books.length) throw new Error("Say which: numpy, pandas or matplotlib");
const py = await loadPyodide({ indexURL: `public/pyodide/${version}/` });
py.runPython(readFileSync("public/py/harness.py", "utf8"));
for (const n of ["numpy", ...(books.join() === "numpy" ? [] : ["pandas"]), ...(books.includes("matplotlib") ? ["matplotlib"] : [])]) { await py.loadPackage(n, { messageCallback() {} }); py.globals.get("prepare")(n); }
const handle = py.globals.get("handle");
// Results as code, beside the way the learner sees them.
py.runPython("def results(solution, name, files, calls):\n    err, marks, _ = judge(solution, name, json.loads(files), [{'call': c, 'want': 'None'} for c in json.loads(calls)])\n    if err:\n        raise RuntimeError(err['text'])\n    return json.dumps([[source_of(m['got']) if 'got' in m else '!!' + m['say'], plain(m)] for m in marks])");
const results = py.globals.get("results"), table = (a) => py.runPython(`words(table(${JSON.stringify(a)}))`);
for (const book of books) {
  const { tasks, raw } = await import(`../lib/${book}-tasks.ts`), all = {};
  for (const s of Object.values(tasks)) {
    const out = JSON.parse(results(s.task.solution, s.file, JSON.stringify(s.files ?? {}), JSON.stringify(s.task.tests.map((t) => t.call))));
    out.forEach(([code, text], i) => { if (code.startsWith("!!") || text.endsWith("...")) throw new Error(`${s.id}, case ${i + 1}: ${code.slice(0, 300)}`); });
    if (book === "numpy") { all[s.id] = out.map(([, text]) => text); continue; }
    const t = raw[s.id], { name, params } = parts(t), given = book === "matplotlib" ? params.slice(1) : params, first = book === "matplotlib" ? [params[0]] : [];
    all[s.id] = out.map(([want, show], i) => {
      const c = t.cases[i], call = `${name}(${[...first, ...c.map((a, k) => (isTable(a) ? given[k] : a))].join(", ")})`;
      return { want, ...(show === want ? {} : { show }), input: [call, ...c.flatMap((a, k) => (isTable(a) ? `${given[k]}:\n${table(a)}` : []))].join("\n\n") };
    });
    if (process.argv.includes("--show")) console.log(`== ${s.id}\n${all[s.id].map((x) => `${x.input}\n→ ${x.show ?? x.want}`).join("\n")}`);
    if (book === "matplotlib") {
      const r = JSON.parse(handle(JSON.stringify({ kind: "run", code: s.task.solution, name: s.file, files: s.files })));
      if (r.error || r.pictures?.length !== 1) throw new Error(`${s.id}: ${r.error?.text ?? "it should show one chart"}`);
      if (!existsSync("public/charts")) mkdirSync("public/charts");
      writeFileSync(`public/charts/${s.id}.png`, Buffer.from(r.pictures[0].data, "base64"));
    }
  }
  writeFileSync(`lib/${book}-wants.ts`, `/** Made by \`npm run wants -- ${book}\` from the solutions in ${book}-tasks.ts. Don’t edit it by hand. */\n${book === "numpy" ? "" : 'import type { Want } from "./lab.ts";\n'}export const wants: Record<string, ${book === "numpy" ? "string" : "Want"}[] | undefined> = ${JSON.stringify(all, null, 1)};\n`);
  console.log(`${book}: ${Object.keys(all).length} exercises`);
}
process.exit(0);
