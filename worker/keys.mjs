// The learners’ own API keys, saved in their account so that the tutor works on all their devices.
// The database gets them only encrypted. The secret (KEYS_SECRET, 32 bytes as base64) lies in Cloudflare and never in the database or in git, so a thief needs both.
// Never log a key, a request or an answer of this file.

/** The services whose terms don’t forbid it (read on 2026-12-31). OpenAI and Mistral forbid passing a key to a third party, so their keys stay in the browser. Only the value `one` differs: a service that takes a single key. */
const WHO = { openrouter: { one: true }, claude: {}, huggingface: {}, together: {} };
const MOST = 10;

const pack = (b) => btoa(String.fromCharCode(...b)), unpack = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
/** Whose token this is. The database checks the token itself; here it only ties a key to its owner. */
const owner = (token) => { try { return JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub || null; } catch { return null; } };
const lock = (env) => crypto.subtle.importKey("raw", unpack(env.KEYS_SECRET), "AES-GCM", false, ["encrypt", "decrypt"]);
/** Tied to the learner, the key and its service: a box that is moved to another account can’t be opened. */
const tied = (me, k) => new TextEncoder().encode(`${me}|${k.id}|${k.who}`);
async function shut(env, me, k, key) { const iv = crypto.getRandomValues(new Uint8Array(12)); return `1.${pack(iv)}.${pack(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: tied(me, k) }, await lock(env), new TextEncoder().encode(key))))}`; }
/** Null if it can’t be opened. */
async function unshut(env, me, k) { try { const [v, iv, data] = k.box.split("."); if (v !== "1") return null; return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unpack(iv), additionalData: tied(me, k) }, await lock(env), unpack(data))); } catch { return null; } }

/** GET: what is there, with the keys that this browser doesn’t have yet (?have=id,id). POST: one change. Null if the database no longer takes the token. */
export async function keys(request, env, token, cookies, { say, wrong, reach }) {
  if (!env.KEYS_SECRET) return wrong(503, "NOT_READY");
  const me = owner(token); if (!me) return null;
  const ask = (query, init = {}) => fetch(`${env.NEON_DATA_URL}/tutor_keys${query}`, { signal: AbortSignal.timeout(15_000), ...init, headers: { Authorization: `Bearer ${token}`, Accept: "application/json", ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers } });
  const get = async () => { const r = await reach(true, () => ask("?select=data,rev")); if (r.status === 401) return null; if (!r.ok) throw new Error(`keys ${r.status}`); const [row] = await r.json(); return { only: row?.data?.only === true, keys: Array.isArray(row?.data?.keys) ? row.data.keys : [], rev: row?.rev ?? 0 }; };

  if (request.method === "GET") {
    const d = await get(); if (!d) return null;
    const have = new Set((new URL(request.url).searchParams.get("have") ?? "").split(",")), list = [];
    for (const k of d.keys) { if (have.has(k.id)) { list.push({ id: k.id, who: k.who }); continue; } const key = await unshut(env, me, k); if (key) list.push({ id: k.id, who: k.who, model: k.model, key }); }
    return say(200, { only: d.only, keys: list }, cookies);
  }
  if (request.method !== "POST") return wrong(405, "NOT_FOUND");
  const text = await request.text(); if (text.length > 2000) return wrong(413, "TOO_LARGE");
  let b; try { b = JSON.parse(text); } catch { return wrong(400, "BAD_REQUEST"); }
  const adds = b?.do === "add" && Object.hasOwn(WHO, b.who) && typeof b.key === "string" && /^[\x21-\x7e]{8,400}$/.test(b.key) && typeof b.model === "string" && b.model.length < 100, drops = b?.do === "drop" && typeof b.id === "string", turns = b?.do === "only" && typeof b.is === "boolean";
  if (!adds && !drops && !turns) return wrong(400, "BAD_REQUEST");

  // Written only if nobody else has written in between. Otherwise it reads again.
  for (let i = 0; i < 4; i++) {
    const d = await get(); if (!d) return null; let { only, keys } = d, id;
    if (adds) {
      if (only) return wrong(409, "ONLY_HERE", cookies);
      for (const k of keys) if (k.who === b.who && (await unshut(env, me, k)) === b.key) id = k.id;
      if (id) return say(200, { id }, cookies);
      if (WHO[b.who].one) keys = keys.filter((k) => k.who !== b.who); if (keys.length >= MOST) return wrong(409, "TOO_MANY_KEYS", cookies);
      const k = { id: crypto.randomUUID(), who: b.who, model: b.model }; id = k.id; keys = [...keys, { ...k, box: await shut(env, me, k, b.key) }];
    } else if (drops) { if (!keys.some((k) => k.id === b.id)) return say(200, {}, cookies); keys = keys.filter((k) => k.id !== b.id); }
    else { if (only === b.is && !(only && keys.length)) return say(200, {}, cookies); only = b.is; if (only) keys = []; }
    const data = { only, keys }, r = d.rev === 0
      ? await ask("", { method: "POST", body: JSON.stringify({ data, rev: 1 }), headers: { Prefer: "return=minimal" } })
      : await ask(`?rev=eq.${d.rev}&select=rev`, { method: "PATCH", body: JSON.stringify({ data, rev: d.rev + 1, updated_at: new Date().toISOString() }), headers: { Prefer: "return=representation" } });
    if (r.status === 401) return null;
    if (r.status === 409 || (r.ok && d.rev > 0 && !(await r.json()).length)) continue;
    return r.ok ? say(200, { id }, cookies) : wrong(503, "BUSY");
  }
  return wrong(503, "BUSY");
}
