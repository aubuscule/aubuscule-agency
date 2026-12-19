import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// Pages are prerendered at build time (generateStaticParams on [locale]).
// The static assets cache serves that HTML read-only, and cache interception
// answers before the Next.js server is even loaded: no per-request rendering,
// which keeps us under the 10 ms CPU limit of the Workers free plan.
// No ISR/revalidation: content changes ship with a new deploy.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
})
