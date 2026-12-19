// Expectations for scripts/smoke-routes.mjs. Each refonte batch adds its own.
const ok = (path, extra = {}) => ({ path, status: 200, ...extra })

export const expectations = [
  // Socle : pages existantes
  ...['/fr', '/en', '/nl'].map((p) => ok(p)),
  ...['/fr/agency', '/fr/dev', '/fr/epk', '/fr/automation-ai', '/fr/products/remplate'].map((p) => ok(p)),
  { path: '/', status: [301, 307, 308], location: '/fr' },
]
