// The film of the home page. Cloudflare sends a static file only as a whole, but Safari plays a video only from a server that sends parts of it, and every browser needs parts to skip. So requests for /videos/*.mp4 come here (`run_worker_first` in wrangler.jsonc). Nothing else does.

/** The file stays in Cloudflare's cache and in browsers for a week. Its name holds a version, so another film has another address and is seen at once. */
const KEEP = "public, max-age=604800";

/** "bytes=0-99", "bytes=100-" or "bytes=-100" as the first and the last byte. null: no such request, so the whole file is right. false: outside the file. */
export function part(range, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range ?? ""); if (!m || (!m[1] && !m[2])) return null;
  const from = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2])), to = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return from <= to && from < size ? [from, to] : false;
}

/** null if there is no such film. */
export async function film(request, env) {
  const url = new URL(request.url); url.search = ""; const range = request.headers.get("Range"), plain = () => new Request(url);
  const read = async () => { const r = await env.ASSETS.fetch(plain()); if (!r.ok) return null; const h = new Headers(r.headers); h.set("Cache-Control", KEEP); h.set("Accept-Ranges", "bytes"); h.set("Content-Type", "video/mp4"); return new Response(r.body, { headers: h }); };
  if (request.method !== "GET" || !range) { const r = await read(); return r && (request.method === "HEAD" ? new Response(null, r) : r); }
  // Cloudflare's cache cuts the parts itself, without work for the Worker.
  const store = caches.default, ask = () => store.match(new Request(url, { headers: { Range: range } }));
  let hit = await ask(); if (hit) return hit;
  let whole = await read(); if (!whole) return null;
  try { await store.put(plain(), whole); hit = await ask(); } catch { /* Then it is cut here. */ }
  if (hit) return hit;
  whole = await read(); if (!whole) return null;
  const all = await whole.arrayBuffer(), cut = part(range, all.byteLength), h = new Headers(whole.headers); h.delete("Content-Length");
  if (cut === null) return new Response(all, { headers: h });
  if (!cut) { h.set("Content-Range", `bytes */${all.byteLength}`); return new Response(null, { status: 416, headers: h }); }
  h.set("Content-Range", `bytes ${cut[0]}-${cut[1]}/${all.byteLength}`); return new Response(all.slice(cut[0], cut[1] + 1), { status: 206, headers: h });
}
