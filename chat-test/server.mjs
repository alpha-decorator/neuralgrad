// Serves the chatbot test page together with the last build of the site, only on this computer unless it is started with --wifi.
// It is not a part of the site: `out/` never contains this folder. Run `npm run chat-test`.
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const here = import.meta.dirname, out = resolve(here, "../out"), katex = resolve(here, "../node_modules/katex/dist"), port = Number(process.env.PORT ?? 4317);
// `npm run chat-test -- --wifi` also lets phones on the same network open it.
const wifi = process.argv.includes("--wifi");
if (!existsSync(join(out, "index.html"))) { console.error("There is no build yet. Run `npm run build` first."); process.exit(1); }
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".wasm": "application/wasm", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".py": "text/plain; charset=utf-8" };

import { api } from "../worker/index.mjs";
/** The addresses of Neon for this computer: .dev.vars, as for wrangler. */
const vars = resolve(here, "../.dev.vars"), env = { ...Object.fromEntries((existsSync(vars) ? readFileSync(vars, "utf8") : "").split(/\r?\n/).map((l) => l.match(/^(\w+)="?([^"]*)"?$/)?.slice(1)).filter(Boolean)), ...process.env };
async function answer(req, res) {
  const parts = []; for await (const p of req) parts.push(p);
  const r = await api(new Request(`http://${req.headers.host}${req.url}`, { method: req.method, headers: req.headers, body: parts.length ? Buffer.concat(parts) : undefined }), env);
  res.writeHead(r.status, { ...Object.fromEntries([...r.headers].filter(([k]) => k !== "set-cookie")), "Set-Cookie": r.headers.getSetCookie() });
  // Piece by piece, as a stream arrives.
  for await (const c of r.body ?? []) res.write(c); res.end();
}

/** The headers for every page (`/*` in public/_headers), also the ones that say what may load. The test page itself loads other libraries. */
const common = Object.fromEntries(readFileSync(resolve(here, "../public/_headers"), "utf8").split(/\r?\n(?=\/)/).find((b) => b.startsWith("/*")).split(/\r?\n/).slice(1).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
/** Our own models. They have no place in out/, because one file is up to 200 MB. */
const models = resolve(here, "../models");
createServer((req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, "http://localhost").pathname); } catch { res.writeHead(400).end(); return; }
  if (path.startsWith("/api/")) { answer(req, res).catch(() => res.writeHead(500).end("{}")); return; }
  const mine = path === "/chat-test" || path.startsWith("/chat-test/");
  const own = path.match(/^\/models\/([\w-][\w.-]*)\/resolve\/main\/([\w-][\w.-]*)$/);
  if (own) {
    const f = join(models, own[1], own[2]);
    if (!existsSync(f)) { res.writeHead(404).end("Not found"); return; }
    // A download that was interrupted asks only for the rest.
    const size = statSync(f).size, from = Number(req.headers.range?.match(/^bytes=(\d+)-$/)?.[1] ?? 0), type = types[extname(f)] ?? "application/octet-stream";
    if (from >= size) { res.writeHead(416, { "Content-Range": `bytes */${size}` }).end(); return; }
    res.writeHead(from ? 206 : 200, { "Content-Type": type, "Content-Length": size - from, "Accept-Ranges": "bytes", ...(from ? { "Content-Range": `bytes ${from}-${size - 1}/${size}` } : {}) }); createReadStream(f, { start: from }).pipe(res); return;
  }
  if (path === "/chat-test") { res.writeHead(302, { Location: "/chat-test/" }).end(); return; }
  const tex = path.startsWith("/chat-test/katex/"), root = tex ? katex : mine ? here : out;
  const base = resolve(root, `.${path.slice(tex ? "/chat-test/katex".length : mine ? "/chat-test".length : 0)}`);
  const file = [base, `${base}.html`, join(base, "index.html")].find((f) => (f === root || f.startsWith(root + sep)) && existsSync(f) && statSync(f).isFile());
  if (!file) { res.writeHead(404).end("Not found"); return; }
  // The test page shows a lesson in a frame, which these headers forbid.
  res.writeHead(200, { ...(mine || req.headers["sec-fetch-dest"] === "iframe" ? {} : common), "Content-Type": types[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-cache" });
  createReadStream(file).pipe(res);
}).on("error", (e) => { console.error(e.code === "EADDRINUSE" ? `Port ${port} is in use. Set another one in PORT.` : e.message); process.exit(1); }).listen(port, wifi ? "0.0.0.0" : "127.0.0.1", () => console.log(`Chatbot test: http://localhost:${port}/chat-test/`));
