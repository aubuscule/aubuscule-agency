import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { securityHeaders } from './src/lib/security-headers.mjs'

const withNextIntl = createNextIntlPlugin()

// Single-domain, path-based routing (aubuscule.com/agency, /products, …) — pure Next
// routing, no host inspection. Old subdomains 301 to these paths via Cloudflare
// redirect rules (see TODO.md Epic 2). `shop`/`remplate` shortcuts below have no
// host condition, so the OpenNext `has:host` limitation doesn't apply.
const nextConfig: NextConfig = {
  // SSR on Cloudflare Workers via @opennextjs/cloudflare — no static export.
  //
  // Images are served unoptimized by design for now. Switching to a Cloudflare
  // Images loader is deferred until Image Resizing is enabled on the zone
  // (tracked in TODO.md, Epic 1) — it requires paid zone config, not code.
  images: { unoptimized: true },
  async headers() {
    return [{ source: '/:path*', headers: [...securityHeaders] }]
  },
  async redirects() {
    // Order matters: Next matches the first rule that fits. Exact rules for
    // /products and /apps come before their :path* catch-alls, and the
    // Remplate / Zones Tonales rules come before the generic /apps catch-all,
    // so product pages keep their URLs and legacy paths reach a 200 in one hop.
    const L = ':locale(fr|en|nl)'
    return [
      { source: '/', destination: '/fr', permanent: true },
      { source: '/shop', destination: 'https://aubuscule.gumroad.com', permanent: true },

      // Retired pages: /agency and /epk -> /design
      { source: `/${L}/agency`, destination: '/:locale/design', permanent: true },
      { source: `/${L}/agency/:path*`, destination: '/:locale/design', permanent: true },
      { source: `/${L}/epk`, destination: '/:locale/design', permanent: true },
      { source: `/${L}/epk/:path*`, destination: '/:locale/design', permanent: true },
      { source: '/agency', destination: '/fr/design', permanent: true },
      { source: '/agency/:path*', destination: '/fr/design', permanent: true },
      { source: '/epk', destination: '/fr/design', permanent: true },
      { source: '/epk/:path*', destination: '/fr/design', permanent: true },

      // Product shortcuts (unlocalized)
      { source: '/remplate', destination: '/fr/products/remplate', permanent: true },
      { source: '/remplate/:path*', destination: '/fr/products/remplate/:path*', permanent: true },
      { source: '/zones-tonales', destination: '/fr/products/zones-tonales', permanent: true },
      { source: '/zones-tonales/:path*', destination: '/fr/products/zones-tonales/:path*', permanent: true },

      // Product shortcuts (localized)
      { source: `/${L}/remplate`, destination: '/:locale/products/remplate', permanent: true },
      { source: `/${L}/remplate/:path*`, destination: '/:locale/products/remplate/:path*', permanent: true },
      { source: `/${L}/zones-tonales`, destination: '/:locale/products/zones-tonales', permanent: true },
      { source: `/${L}/zones-tonales/:path*`, destination: '/:locale/products/zones-tonales/:path*', permanent: true },

      // /products index -> /dev (exact rules only; sub-pages keep their URL)
      { source: `/${L}/products`, destination: '/:locale/dev', permanent: true },
      { source: '/products', destination: '/fr/dev', permanent: true },
      { source: '/products/:path*', destination: '/fr/products/:path*', permanent: true },

      // Legacy portfolio / réalisations -> /dev
      { source: '/portfolio', destination: '/fr/dev', permanent: true },
      { source: '/portfolio/:path*', destination: '/fr/dev', permanent: true },
      { source: `/${L}/portfolio`, destination: '/:locale/dev', permanent: true },
      { source: `/${L}/portfolio/:path*`, destination: '/:locale/dev', permanent: true },
      { source: '/realisations', destination: '/fr/dev', permanent: true },
      { source: '/realisations/:path*', destination: '/fr/dev', permanent: true },
      { source: `/${L}/realisations`, destination: '/:locale/dev', permanent: true },
      { source: `/${L}/realisations/:path*`, destination: '/:locale/dev', permanent: true },

      // Legacy apps: product pages first, then everything else -> /dev
      { source: '/apps/remplate', destination: '/fr/products/remplate', permanent: true },
      { source: '/apps/remplate/templates', destination: '/fr/products/remplate/templates', permanent: true },
      { source: '/apps/remplate/faq', destination: '/fr/products/remplate/faq', permanent: true },
      { source: '/apps/zones-tonales', destination: '/fr/products/zones-tonales', permanent: true },
      { source: `/${L}/apps/remplate`, destination: '/:locale/products/remplate', permanent: true },
      { source: `/${L}/apps/remplate/templates`, destination: '/:locale/products/remplate/templates', permanent: true },
      { source: `/${L}/apps/remplate/faq`, destination: '/:locale/products/remplate/faq', permanent: true },
      { source: `/${L}/apps/zones-tonales`, destination: '/:locale/products/zones-tonales', permanent: true },
      { source: '/apps', destination: '/fr/dev', permanent: true },
      { source: '/apps/:path*', destination: '/fr/dev', permanent: true },
      { source: `/${L}/apps`, destination: '/:locale/dev', permanent: true },
      { source: `/${L}/apps/:path*`, destination: '/:locale/dev', permanent: true },
    ]
  },
}

export default withNextIntl(nextConfig)
