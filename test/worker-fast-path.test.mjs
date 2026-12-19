import test from 'node:test'
import assert from 'node:assert/strict'
import worker, { isDirectHtmlRequest, legacyRedirectTarget } from '../worker.mjs'
import { securityHeaders } from '../src/lib/security-headers.mjs'

test('isDirectHtmlRequest: matches localized HTML GET/HEAD routes only', () => {
  for (const path of ['/fr', '/en', '/nl', '/fr/dev', '/fr/automation-ai', '/en/products/remplate/faq', '/fr/dev?utm_source=x']) {
    const req = new Request(`https://www.aubuscule.com${path}`)
    assert.equal(isDirectHtmlRequest(req, new URL(req.url)), true, `expected fast path for ${path}`)
  }

  const headReq = new Request('https://www.aubuscule.com/fr/dev', { method: 'HEAD' })
  assert.equal(isDirectHtmlRequest(headReq, new URL(headReq.url)), true)
})

test('isDirectHtmlRequest: rejects RSC, redirects, trailing slashes, unlocalized paths, and POST', () => {
  const cases = [
    new Request('https://www.aubuscule.com/'),
    new Request('https://www.aubuscule.com/agency'),
    new Request('https://www.aubuscule.com/sitemap.xml'),
    new Request('https://www.aubuscule.com/robots.txt'),
    new Request('https://www.aubuscule.com/fr/'),
    new Request('https://www.aubuscule.com/de/dev'),
    new Request('https://www.aubuscule.com/fr/dev?_rsc=abc123'),
    new Request('https://www.aubuscule.com/fr/dev', { headers: { RSC: '1' } }),
    new Request('https://www.aubuscule.com/fr/dev', { headers: { 'Next-Router-Prefetch': '1' } }),
    new Request('https://www.aubuscule.com/fr/dev', { headers: { 'Next-Router-State-Tree': '[]' } }),
    new Request('https://www.aubuscule.com/fr/dev', { headers: { 'Next-Action': 'abc' } }),
    new Request('https://www.aubuscule.com/fr/dev', { method: 'POST' }),
  ]

  for (const req of cases) {
    assert.equal(isDirectHtmlRequest(req, new URL(req.url)), false, `expected OpenNext fallback for ${req.method} ${req.url}`)
  }
})

test('worker.fetch: serves prerendered HTML from ASSETS with security headers, Cache-Control, Vary, and no Set-Cookie', async () => {
  const requestedUrls = []
  const env = {
    ASSETS: {
      async fetch(req) {
        requestedUrls.push(req.url)
        return new Response('<!doctype html><html><body>ok</body></html>', { status: 200 })
      },
    },
  }

  const res = await worker.fetch(new Request('https://www.aubuscule.com/fr/automation-ai'), env, {})
  assert.equal(res.status, 200)
  assert.deepEqual(requestedUrls, ['http://assets.local/cdn-cgi/_static_html/fr/automation-ai.html'])
  assert.equal(res.headers.get('content-type'), 'text/html; charset=utf-8')
  assert.equal(res.headers.get('set-cookie'), null)
  assert.match(res.headers.get('cache-control') ?? '', /public.*s-maxage=300.*stale-while-revalidate=3600/)
  assert.match(res.headers.get('vary') ?? '', /\bRSC\b/)
  for (const { key, value } of securityHeaders) {
    assert.equal(res.headers.get(key), value, `missing security header ${key}`)
  }
  assert.equal(await res.text(), '<!doctype html><html><body>ok</body></html>')
})

test('worker.fetch: returns empty body for HEAD on prerendered HTML', async () => {
  const env = {
    ASSETS: {
      async fetch() {
        return new Response(null, { status: 200 })
      },
    },
  }

  const res = await worker.fetch(new Request('https://www.aubuscule.com/en', { method: 'HEAD' }), env, {})
  assert.equal(res.status, 200)
  assert.equal(await res.text(), '')
})

test('legacyRedirectTarget: retired indexed pages go to their pillar, product pages are left alone', () => {
  assert.equal(legacyRedirectTarget('/fr/agency'), '/fr/design')
  assert.equal(legacyRedirectTarget('/en/agency/x'), '/en/design')
  assert.equal(legacyRedirectTarget('/nl/epk'), '/nl/design')
  assert.equal(legacyRedirectTarget('/fr/products'), '/fr/dev')
  assert.equal(legacyRedirectTarget('/en/products'), '/en/dev')
  for (const p of ['/fr/products/remplate', '/en/products/zones-tonales', '/nl/products/remplate/faq', '/fr/products/inconnu', '/fr/dev', '/fr/agencyx', '/agency', '/de/agency']) {
    assert.equal(legacyRedirectTarget(p), null, p)
  }
})

test('worker.fetch: redirects retired pages without touching ASSETS or OpenNext', async () => {
  const env = { ASSETS: { async fetch() { throw new Error('ASSETS must not be called') } } }
  const res = await worker.fetch(new Request('https://www.aubuscule.com/nl/epk'), env, {})
  assert.equal(res.status, 308)
  assert.equal(res.headers.get('location'), '/nl/design')
})
