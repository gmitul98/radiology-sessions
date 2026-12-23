// Cloudflare Worker for the Radiology Core Curriculum site.
// - Serves the built Quartz site (static files in ./public) for every normal page.
// - /api/qbank: loads and saves question-bank results for the signed-in user, in Workers KV.
// The whole Worker sits behind Cloudflare Access, so every request here is already signed in;
// Access tells us who it is in the Cf-Access-Authenticated-User-Email header.

const MAX_BYTES = 5 * 1024 * 1024

function json(body, status = 200) {
  return new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  })
}

function userEmail(req) {
  const h = req.headers.get("cf-access-authenticated-user-email")
  if (h) return h.toLowerCase()
  // Fallback: the email inside the Access token (Access has already checked it)
  const tok = req.headers.get("cf-access-jwt-assertion") ||
    ((req.headers.get("cookie") || "").match(/CF_Authorization=([^;]+)/) || [])[1]
  if (!tok) return null
  try {
    const p = tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
    const claims = JSON.parse(atob(p + "===".slice((p.length + 3) % 4)))
    return claims.email ? String(claims.email).toLowerCase() : null
  } catch (e) {
    return null
  }
}

// Merge two result stores. Per question the newest answer wins; a bank "reset" (stored as
// __reset: time) removes every answer older than the reset, on every device.
function merge(a, b) {
  const out = {}
  const pages = new Set([...Object.keys(a || {}), ...Object.keys(b || {})])
  for (const page of pages) {
    const pa = (a && a[page]) || {}, pb = (b && b[page]) || {}
    const reset = Math.max(pa.__reset || 0, pb.__reset || 0)
    const rec = {}
    if (reset) rec.__reset = reset
    const ids = new Set([...Object.keys(pa), ...Object.keys(pb)])
    for (const id of ids) {
      if (id.startsWith("__")) continue
      const x = pa[id], y = pb[id]
      let pick = x && y ? ((y.at || 0) > (x.at || 0) ? y : x) : x || y
      if (pick && (pick.at || 0) > reset) rec[id] = pick
    }
    out[page] = rec
  }
  return out
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    if (url.pathname === "/api/qbank") {
      const email = userEmail(req)
      if (!email) return json({ error: "not signed in" }, 401)
      if (!env.QBANK) return json({ error: "storage not configured" }, 503)
      const key = "qbank:" + email

      if (req.method === "GET") {
        return json((await env.QBANK.get(key)) || "{}")
      }
      if (req.method === "PUT" || req.method === "POST") {
        const text = await req.text()
        if (text.length > MAX_BYTES) return json({ error: "too large" }, 413)
        let incoming
        try { incoming = JSON.parse(text) } catch (e) { return json({ error: "bad json" }, 400) }
        if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return json({ error: "bad data" }, 400)
        const stored = JSON.parse((await env.QBANK.get(key)) || "{}")
        const merged = merge(stored, incoming)
        const out = JSON.stringify(merged)
        if (out !== JSON.stringify(stored)) await env.QBANK.put(key, out)
        return json(out)
      }
      return json({ error: "method not allowed" }, 405)
    }
    return env.ASSETS.fetch(req)
  },
}
