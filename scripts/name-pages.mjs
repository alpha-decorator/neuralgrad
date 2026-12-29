// Runs after each build. On Windows, Next.js writes the page data for its links as “__next.math/functions/__PAGE__.txt”, while the browser asks for “__next.math.functions.__PAGE__.txt”.
// Without this, those requests fail, and a page can stay blank when somebody opens it in the same moment. Elsewhere there is nothing to do.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

let n = 0;
const files = (dir, before = "") => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name), `${before}${e.name}/`) : [`${before}${e.name}`]));
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  if (!e.isDirectory() || ["_next", "pyodide"].includes(e.name)) return;
  const at = join(dir, e.name); if (!e.name.startsWith("__next.")) { walk(at); return; }
  for (const f of files(at)) { renameSync(join(at, f), join(dir, `${e.name}.${f.replaceAll("/", ".")}`)); n++; }
  rmSync(at, { recursive: true });
});
walk("out");
if (n) console.log(`Named ${n} files with page data as the browser asks for them.`);
