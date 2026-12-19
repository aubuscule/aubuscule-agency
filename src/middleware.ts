import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Match only unlocalized pathnames that need locale detection/redirect.
  // Localized routes (/fr, /en, /nl and subpaths) are prerendered with
  // setRequestLocale(locale) and served straight from static assets — skipping
  // next-intl middleware on them avoids per-request CPU overhead and removes
  // Set-Cookie: NEXT_LOCALE (which also prevents shared/edge HTTP caching).
  matcher: [
    '/((?!api|_next|fr(?:/|$)|en(?:/|$)|nl(?:/|$)|icon\\.svg|robots\\.txt|sitemap\\.xml|.*\\..*).*)',
  ],
}
