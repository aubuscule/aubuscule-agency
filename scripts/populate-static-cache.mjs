// Copies the prerendered pages produced by `opennextjs-cloudflare build`
// (.open-next/cache) into the Workers static assets, where the OpenNext
// static assets incremental cache reads them (see open-next.config.ts).
//
// `opennextjs-cloudflare deploy` does this itself, but a plain `wrangler deploy`
// (PR previews, possibly the production build) does not. Wired as wrangler's
// custom build command so every deploy ships the cache, whatever runs it.
// Without it, every page is rendered per request again (Error 1102 on the
// Workers free plan).
import fs from 'node:fs'

const src = '.open-next/cache'
const dest = '.open-next/assets/cdn-cgi/_next_cache'

if (!fs.existsSync(src)) {
  console.warn(`[populate-static-cache] ${src} not found, run opennextjs-cloudflare build first`)
  process.exit(0)
}
fs.cpSync(src, dest, { recursive: true })
console.log(`[populate-static-cache] copied ${src} to ${dest}`)
