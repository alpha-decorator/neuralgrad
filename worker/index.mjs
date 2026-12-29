// The only server code of the site. Pages are static files; requests to /api/ come here.
// It stands between the browser and Neon, so that the session cookie belongs to our own domain: Safari blocks cookies of other domains, and no script can read this one.
// The addresses are in wrangler.jsonc. They aren’t secret: the database lets each learner see only their own row (db/progress.sql).

const COOKIE = "__Secure-neon-auth", BIG = 700_000;
/** Everything that a learner needs. Other parts of Neon Auth, such as its admin functions, can’t be reached from here. */
const PATHS = {
  "get-session": "GET", "sign-up/email": "POST", "sign-in/email": "POST", "sign-in/social": "POST", "sign-out": "POST",
  "email-otp/send-verification-otp": "POST", "email-otp/verify-email": "POST", "email-otp/reset-password": "POST",
};

const say = (status, body, cookies = []) => {
  const h = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  cookies.forEach((c) => h.append("Set-Cookie", c));
  return new Response(JSON.stringify(body), { status, headers: h });
};
const wrong = (status, code, cookies) => say(status, { code }, cookies);

/** Neon’s cookies, and no others. */
const sent = (request) => (request.headers.get("Cookie") ?? "").split(/;\s*/).filter((c) => c.startsWith(COOKIE)).join("; ");
/** Neon sets its cookie for its own domain and for use across sites. Here it belongs to this site alone. */
const ours = (response) => response.headers.getSetCookie().filter((c) => c.startsWith(COOKIE)).map((c) =>
  [...c.split(/;\s*/).filter((p) => !/^(domain|samesite|partitioned|secure|httponly|path)\b/i.test(p)), "Path=/", "HttpOnly", "Secure", "SameSite=Lax"].join("; "));

const call = (env, request, path, init = {}) => fetch(`${env.NEON_AUTH_URL}/${path}`, {
  redirect: "manual", signal: AbortSignal.timeout(15_000), ...init,
  headers: { Origin: new URL(request.url).origin, Cookie: sent(request), "User-Agent": request.headers.get("User-Agent") ?? "", "x-neon-auth-middleware": "true", ...(init.body ? { "Content-Type": "application/json" } : {}) },
});
const person = (u) => (u ? { id: u.id, name: u.name, email: u.email } : null);

async function auth(request, env, url) {
  const path = url.pathname.slice("/api/auth/".length);
  if (PATHS[path] !== request.method) return wrong(404, "NOT_FOUND");
  let body;
  if (request.method === "POST") {
    const text = await request.text(); if (text.length > 8000) return wrong(413, "TOO_LARGE");
    try { body = JSON.parse(text || "{}"); } catch { return wrong(400, "BAD_REQUEST"); }
    // Only what the forms have.
    body = Object.fromEntries(["name", "email", "password", "otp", "type"].filter((k) => typeof body?.[k] === "string").map((k) => [k, body[k]]));
    // Google sends the learner back to this site, whatever the request says.
    if (path === "sign-in/social") body = { provider: "google", callbackURL: `${url.origin}/account`, errorCallbackURL: `${url.origin}/login?google=failed`, disableRedirect: true };
  }
  const v = path === "get-session" ? url.searchParams.get("neon_auth_session_verifier") : null;
  const r = await call(env, request, path + (v ? `?neon_auth_session_verifier=${encodeURIComponent(v)}` : ""), body ? { method: "POST", body: JSON.stringify(body) } : {});
  const data = await r.json().catch(() => null);
  if (!r.ok) return wrong(r.status, typeof data?.code === "string" ? data.code : "FAILED", ours(r));
  // The session token stays in the cookie. The page learns only who is there.
  return say(200, { user: person(data?.user), signed: path === "get-session" ? !!data?.session : !!(data?.token ?? data?.session), url: path === "sign-in/social" ? data?.url : undefined }, ours(r));
}

async function progress(request, env) {
  if (!sent(request)) return wrong(401, "SIGNED_OUT");
  // The cookie is exchanged for a token of 15 minutes, which tells the database whose row it is.
  const s = await call(env, request, "get-session"), who = s.ok ? await s.json().catch(() => null) : null;
  if (s.status >= 500 || s.status === 429) return wrong(503, "BUSY");
  if (!who?.session) return wrong(401, "SIGNED_OUT", ours(s));
  let token = s.headers.get("set-auth-jwt"); if (!token) { const t = await call(env, request, "token"); token = t.ok ? (await t.json()).token : null; }
  if (!token) return wrong(503, "BUSY");
  const ask = (query, init = {}) => fetch(`${env.NEON_DATA_URL}/progress${query}`, { signal: AbortSignal.timeout(15_000), ...init, headers: { Authorization: `Bearer ${token}`, Accept: "application/json", ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers } });

  if (request.method === "GET") {
    const r = await ask("?select=data,rev"); if (!r.ok) return wrong(503, "BUSY");
    const [row] = await r.json(); return say(200, row ? { data: row.data, rev: row.rev } : { data: null, rev: 0 }, ours(s));
  }
  if (request.method !== "PUT") return wrong(405, "NOT_FOUND");
  const text = await request.text(); if (text.length > BIG) return wrong(413, "TOO_LARGE");
  let body; try { body = JSON.parse(text); } catch { return wrong(400, "BAD_REQUEST"); }
  const { data, rev } = body ?? {}; if (!data || typeof data !== "object" || Array.isArray(data) || !Number.isInteger(rev) || rev < 0) return wrong(400, "BAD_REQUEST");
  // Written only if nobody else has written since `rev` was read. Otherwise the browser reads again and joins the two.
  const r = rev === 0
    ? await ask("", { method: "POST", body: JSON.stringify({ data, rev: 1 }), headers: { Prefer: "return=minimal" } })
    : await ask(`?rev=eq.${rev}&select=rev`, { method: "PATCH", body: JSON.stringify({ data, rev: rev + 1, updated_at: new Date().toISOString() }), headers: { Prefer: "return=representation" } });
  if (r.status === 409 || (r.ok && rev > 0 && !(await r.json()).length)) return wrong(409, "CHANGED");
  return r.ok ? say(200, { rev: rev + 1 }, ours(s)) : wrong(503, "BUSY");
}

export async function api(request, env) {
  const url = new URL(request.url);
  if (!env.NEON_AUTH_URL || !env.NEON_DATA_URL) return wrong(503, "NOT_READY");
  // Another site can’t act for the learner.
  if (request.method !== "GET" && request.headers.get("Origin") !== url.origin) return wrong(403, "INVALID_ORIGIN");
  try {
    if (url.pathname.startsWith("/api/auth/")) return await auth(request, env, url);
    if (url.pathname === "/api/progress") return await progress(request, env);
    return wrong(404, "NOT_FOUND");
  } catch { return wrong(503, "BUSY"); }
}

/** A file that isn’t there. While a new version spreads, its files can be missing for a moment, and public/_headers tells browsers to keep files for a year. Once, a browser kept a 404 in place of the styles, and the site stayed broken there. */
async function missing(request, env) {
  const page = await env.ASSETS.fetch(new Request(new URL("/404", request.url))), h = new Headers(page.headers);
  h.set("Cache-Control", "no-store"); h.delete("ETag");
  return new Response(request.method === "HEAD" ? null : page.body, { status: 404, headers: h });
}

export default { fetch: (request, env) => (new URL(request.url).pathname.startsWith("/api/") ? api(request, env) : missing(request, env)) };
