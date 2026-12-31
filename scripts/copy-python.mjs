// Puts Python and the library of the tutor (WebLLM) next to the site’s own files, so no code is loaded from another company. Runs before dev and build.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
const from = "node_modules/pyodide", all = "public/pyodide";
const { version } = JSON.parse(readFileSync(`${from}/package.json`, "utf8")), to = `${all}/${version}`;
mkdirSync(to, { recursive: true });
const llm = JSON.parse(readFileSync("node_modules/@mlc-ai/web-llm/package.json", "utf8")).version, lib = "public/tutor/lib";
mkdirSync(lib, { recursive: true });
for (const old of readdirSync(lib)) if (old !== `web-llm-${llm}.js`) rmSync(`${lib}/${old}`);
if (!existsSync(`${lib}/web-llm-${llm}.js`)) cpSync("node_modules/@mlc-ai/web-llm/lib/index.js", `${lib}/web-llm-${llm}.js`);
for (const old of readdirSync(all)) if (old !== version) rmSync(`${all}/${old}`, { recursive: true });
for (const f of ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) if (!existsSync(`${to}/${f}`)) cpSync(`${from}/${f}`, `${to}/${f}`);
// The libraries aren’t part of the npm package. They come from cdn.jsdelivr.net/pyodide, and their hashes must match pyodide-lock.json. A new Pyodide needs new files.
const { packages } = JSON.parse(readFileSync(`${from}/pyodide-lock.json`, "utf8")), need = new Set();
const add = (name) => { if (need.has(name)) return; need.add(name); packages[name].depends.forEach(add); };
["numpy", "pandas", "matplotlib"].forEach(add);
for (const { file_name } of [...need].map((n) => packages[n])) {
  if (!existsSync(`vendor/pyodide/${file_name}`)) throw new Error(`vendor/pyodide/${file_name} is missing. Download it from https://cdn.jsdelivr.net/pyodide/v${version}/full/`);
  if (!existsSync(`${to}/${file_name}`)) cpSync(`vendor/pyodide/${file_name}`, `${to}/${file_name}`);
}
