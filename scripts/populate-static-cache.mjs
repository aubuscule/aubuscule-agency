// Populates the Workers static assets directory with:
//   1. `.open-next/assets/cdn-cgi/_next_cache` — OpenNext's static assets
//      incremental cache (used for RSC navigations and fallback routes).
//   2. `.open-next/assets/cdn-cgi/_static_html` — Raw prerendered HTML files
//      extracted from the localized `.cache` entries so `worker.mjs` can stream
//      HTML directly from `env.ASSETS` without loading OpenNext middleware or
//      calling JSON.parse() on every request.
//
// `opennextjs-cloudflare deploy` populates `_next_cache` itself, but a plain
// `wrangler deploy` (PR previews, production Workers Builds) does not. Wired
// as wrangler's custom build command so every deploy ships both caches.
import fs from 'node:fs'
import path from 'node:path'

const src = '.open-next/cache'
const destCache = '.open-next/assets/cdn-cgi/_next_cache'
const destHtml = '.open-next/assets/cdn-cgi/_static_html'
const LOCALES = new Set(['fr', 'en', 'nl'])

if (!fs.existsSync(src)) {
  console.warn(`[populate-static-cache] ${src} not found, run opennextjs-cloudflare build first`)
  process.exit(0)
}

fs.rmSync(destCache, { recursive: true, force: true })
fs.cpSync(src, destCache, { recursive: true })

fs.rmSync(destHtml, { recursive: true, force: true })
fs.mkdirSync(destHtml, { recursive: true })

let htmlCount = 0
let htmlBytes = 0

function walkCacheDir(dir, relBase) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    const relPath = relBase ? `${relBase}/${entry.name}` : entry.name
    if (entry.isDirectory()) {
      walkCacheDir(fullPath, relPath)
    } else if (entry.isFile() && entry.name.endsWith('.cache')) {
      const routePath = relPath.slice(0, -'.cache'.length)
      const topSegment = routePath.split('/')[0]
      if (!LOCALES.has(topSegment)) continue

      const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'))
      if (parsed?.type !== 'app' || typeof parsed.html !== 'string') continue

      const outFile = path.join(destHtml, `${routePath}.html`)
      fs.mkdirSync(path.dirname(outFile), { recursive: true })
      fs.writeFileSync(outFile, parsed.html, 'utf8')
      htmlCount++
      htmlBytes += Buffer.byteLength(parsed.html, 'utf8')
    }
  }
}

for (const buildDir of fs.readdirSync(src, { withFileTypes: true })) {
  if (!buildDir.isDirectory() || buildDir.name === '__fetch') continue
  walkCacheDir(path.join(src, buildDir.name), '')
}

console.log(
  `[populate-static-cache] copied ${src} to ${destCache} and extracted ${htmlCount} HTML pages (${(htmlBytes / 1024).toFixed(1)} KB) to ${destHtml}`,
)
