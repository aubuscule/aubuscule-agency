import { securityHeaders } from './src/lib/security-headers.mjs'

// Matches prerendered localized HTML routes (/fr, /en, /nl and subpages,
// without a trailing slash so canonical trailing-slash redirects still flow
// through Next.js).
const LOCALIZED_HTML_RE = /^\/(?:fr|en|nl)(?:\/[a-z0-9-]+)*$/

// Browsers revalidate on reload (max-age=0) so deploys are visible immediately;
// shared/edge caches may keep HTML for 5 min + 1 h SWR instead of OpenNext's
// 1-year s-maxage default.
const HTML_CACHE_CONTROL = 'public, max-age=0, s-maxage=300, stale-while-revalidate=3600'
const HTML_VARY = 'Accept-Encoding, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Url'

// Retired pages that were indexed (/{locale}/agency, /epk, /products). Redirecting
// them here, before OpenNext loads, keeps these hits at ~0 ms of CPU. The same
// rules live in next.config.ts (redirects()), which stays the source of truth
// for every other legacy path and is the fallback if this fast path is removed.
const RETIRED_RE = /^\/(fr|en|nl)\/(agency|epk)(?:\/.*)?$|^\/(fr|en|nl)\/products$/

export function legacyRedirectTarget(pathname) {
  const m = RETIRED_RE.exec(pathname)
  if (!m) return null
  return m[1] ? `/${m[1]}/design` : `/${m[3]}/dev`
}

let openNextWorkerPromise

function getOpenNextWorker() {
  openNextWorkerPromise ??= import('./.open-next/worker.js').then((m) => m.default)
  return openNextWorkerPromise
}

export function isDirectHtmlRequest(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false
  if (!LOCALIZED_HTML_RE.test(url.pathname)) return false
  if (url.searchParams.has('_rsc')) return false
  const h = request.headers
  if (
    h.has('rsc') ||
    h.has('next-router-state-tree') ||
    h.has('next-router-prefetch') ||
    h.has('next-action')
  ) {
    return false
  }
  return true
}

// Preview and *.workers.dev copies must stay out of search engines. Static
// assets never reach this worker: public/_headers carries the same rule for them.
export function withPreviewNoindex(response, url) {
  if (!url.hostname.endsWith('.workers.dev')) return response
  const res = new Response(response.body, response)
  res.headers.set('X-Robots-Tag', 'noindex')
  return res
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    return withPreviewNoindex(await handle(request, env, ctx, url), url)
  },
}

async function handle(request, env, ctx, url) {
  if (request.method === 'GET' || request.method === 'HEAD') {
    const target = legacyRedirectTarget(url.pathname)
    if (target) {
      const headers = new Headers({ Location: target })
      for (const { key, value } of securityHeaders) headers.set(key, value)
      return new Response(null, { status: 308, headers })
    }
  }

  // Fast path: stream prerendered HTML directly from Workers static assets
  // without loading OpenNext middleware or JSON.parse'ing .cache files.
  // Keeps Worker CPU around ~0–1 ms (well below the 10 ms Free plan limit).
  if (env.ASSETS && isDirectHtmlRequest(request, url)) {
    const assetUrl = `http://assets.local/cdn-cgi/_static_html${url.pathname}.html`
    const assetRes = await env.ASSETS.fetch(new Request(assetUrl, { method: request.method }))
    if (assetRes.ok) {
      const headers = new Headers()
      headers.set('Content-Type', 'text/html; charset=utf-8')
      headers.set('Cache-Control', HTML_CACHE_CONTROL)
      headers.set('Vary', HTML_VARY)
      for (const { key, value } of securityHeaders) {
        headers.set(key, value)
      }
      return new Response(request.method === 'HEAD' ? null : assetRes.body, {
        status: 200,
        headers,
      })
    }
    await assetRes.body?.cancel()
  }

  const openNextWorker = await getOpenNextWorker()
  return openNextWorker.fetch(request, env, ctx)
}
