// Finds functions and keywords that a lesson uses, but no topic so far has explained.
import { readFileSync } from "node:fs";

const exported = { python: "code", "python-deep": "deep", numpy: "np", "numpy-deep": "nd", pandas: "pd", "pandas-deep": "pdx", matplotlib: "plt", "matplotlib-deep": "pltx" };
/** What a learner may already know when a book begins. */
const before = { python: [], "python-deep": ["python"], numpy: ["python"], "numpy-deep": ["python", "numpy"], pandas: ["python"], "pandas-deep": ["python", "numpy", "pandas"], matplotlib: ["python", "numpy", "pandas"], "matplotlib-deep": ["python", "numpy", "pandas", "matplotlib"] };
/** The first charts are only looked at. The topic after it explains them. */
const later = new Set(["matplotlib first-plot/why"]);
const plain = (name) => (name.includes(".") ? `.${name.split(".").pop()}` : name);
const named = (call) => [...call.matchAll(/([A-Za-z_][\w.]*|\))\s*\(|(\.\w+)\(/g)].flatMap((m) => { const n = m[2] ?? m[1]; return n.startsWith("statistics.") ? [plain(n), n.slice(11)] : [plain(n)]; }).filter((n) => n !== ")");

const FIND = `
import ast, json, inspect, builtins
def used(src, others="[]"):
    t, out = ast.parse(src), []
    trees = [t] + [ast.parse(o) for o in json.loads(others)]
    every = [n for x in trees for n in ast.walk(x)]
    # What a program defines itself needs no explanation: its functions, classes and parameters, and names or attributes that hold a function.
    mine = {n.name for n in every if isinstance(n, (ast.FunctionDef, ast.ClassDef))} | {a.arg for n in every if isinstance(n, (ast.FunctionDef, ast.Lambda)) for a in n.args.args}
    mine |= {"." + n for n in mine} | {n.id for n in every if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)} | {"." + n.attr for n in every if isinstance(n, ast.Attribute) and isinstance(n.ctx, ast.Store)}
    for n in ast.walk(t):
        if isinstance(n, ast.Call):
            f = n.func
            name = f.id if isinstance(f, ast.Name) else "." + f.attr if isinstance(f, ast.Attribute) else None
            if name and name not in mine and not name.endswith("Error"): out.append([name, [k.arg for k in n.keywords if k.arg] if name not in (".agg", ".assign") else []])
    return json.dumps(out)
def real(call):
    # Compares a call as the lesson writes it with the function itself.
    import re
    who = re.match(r"[\\w.]*", call).group()
    first, *rest = who.split(".")
    space = {}
    for line in ("import numpy as np", "import pandas as pd", "import matplotlib.pyplot as plt", "import math, json, csv, random"):
        try: exec(line, space)
        except ImportError: pass
    for name, of in (("a", "np.ndarray"), ("rng", "np.random.Generator"), ("table", "pd.DataFrame"), ("column", "pd.Series"), ("ax", "plt.Axes"), ("fig", "plt.Figure")):
        try: space[name] = eval(of, space)
        except Exception: pass
    if first == "column" and rest[0] in ("str", "dt"): return ""
    try: sig = inspect.signature(eval(who, space))
    except Exception: return ""
    try: written = ast.parse(call, mode="eval").body
    except SyntaxError: return ""
    loose = any(p.kind == p.VAR_KEYWORD for p in sig.parameters.values())
    for k in written.keywords:
        p = sig.parameters.get(k.arg)
        if p is None:
            if not loose: return f"{who} has no parameter {k.arg}"
            continue
        try: want = ast.literal_eval(k.value)
        except ValueError: continue
        if isinstance(p.default, (int, float, str, bool, type(None))) and p.default is not p.empty and "no_default" not in repr(p.default) and p.default != want: return f"{who}: {k.arg} is {p.default!r}, not {want!r}"
    return ""
`;

export async function checkArgs(py, book, no) {
  py.runPython(FIND);
  const used = py.globals.get("used"), real = py.globals.get("real"), known = new Map();
  let calls = 0, params = 0;
  const learn = async (b, key) => {
    const { args } = await import(`../lib/${b}-args.ts`);
    for (const k of key ? [key] : Object.keys(args)) for (const [call, , ...list] of args[k] ?? []) for (const n of named(call)) {
      if (!known.has(n)) known.set(n, new Set());
      for (const [p] of list) for (const x of p.split(", ")) known.get(n).add(x);
    }
  };
  for (const b of before[book]) await learn(b);
  const code = (await import(`../lib/${book}-code.ts`))[exported[book]], { shown } = await import(`../lib/${book}-shown.ts`), { args } = await import(`../lib/${book}-args.ts`);
  const keys = new Set();
  const [subject, deep] = book.split("-"), outline = (await import(`../lib/${subject}.ts`))[deep ? `${subject}Deep` : subject];
  for (const l of outline) {
    const src = readFileSync(`app${l.href}/page.tsx`, "utf8"), lists = Object.fromEntries([...src.matchAll(/const (\w+) = \[([^\]]*)\]/g)].map((m) => [m[1], m[2]]));
    for (const part of src.split("<Topic ").slice(1)) {
      const key = `${l.href.split("/").pop()}/${part.match(/id="([\w-]+)"/)[1]}`;
      keys.add(key); await learn(book, key);
      if (later.has(`${book} ${key}`)) continue;
      for (const m of part.replace(/<Problems of=\{(\w+)\}/g, (_, n) => lists[n]).matchAll(new RegExp(`\\b(${exported[book]}|shown)\\.(\\w+)`, "g"))) {
        const s = m[1] === "shown" ? shown[m[2]] : code[m[2]];
        for (const text of [s?.fails ? "" : s?.code, s?.task?.solution, s?.move?.solution]) {
          let found; try { found = JSON.parse(used(text ?? "", JSON.stringify(Object.entries(s?.files ?? {}).filter(([f]) => f.endsWith(".py")).map(([, x]) => x).concat(s?.task?.solution ?? [])))); } catch { continue; }
          for (const [name, words] of found) {
            const list = known.get(name);
            if (!list) { no(`${book} ${key}`, `nobody has explained ${name}()`); known.set(name, new Set(words)); }
            else for (const w of words) if (!list.has(w)) { no(`${book} ${key}`, `nobody has explained ${w} of ${name}()`); list.add(w); }
          }
        }
      }
    }
  }
  for (const [key, list] of Object.entries(args)) {
    if (!keys.has(key)) no(`${book} ${key}`, "has parameters, but there is no such topic");
    for (const [call, does, ...ps] of list) {
      for (const one of call.split(" · ")) { calls++; const why = real(one); if (why) no(`${book} ${key}`, why); }
      for (const [, m] of [["", does], ...ps]) if (m.split("`").length % 2 === 0) no(`${book} ${key}`, `a \` is missing: ${m}`);
      params += ps.length;
    }
  }
  return { calls, params };
}
