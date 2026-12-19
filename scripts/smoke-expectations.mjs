// Expectations for scripts/smoke-routes.mjs. Each refonte batch adds its own.
const ok = (path, extra = {}) => ({ path, status: 200, ...extra })

const BOOKING = 'https://cal.com/aubuscule/quick-call'
// The booking link must always open in a new tab.
const bookingLink = /href="https:\/\/cal\.com\/aubuscule\/quick-call"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/

// An <a> carrying both aria-current="page" and the given href, in any attribute order.
const activeLink = (href) =>
  new RegExp(`<a(?=[^>]*aria-current="page")(?=[^>]*href="${href.replace(/\//g, '\\/')}")[^>]*>`)

const menu = {
  fr: ['Développement', 'Design', 'Automation', 'Parler de votre projet'],
  en: ['Development', 'Design', 'Automation', 'Talk about your project'],
  nl: ['Ontwikkeling', 'Design', 'Automation', 'Vertel over uw project'],
}

export const expectations = [
  // Socle : pages existantes
  ...['/fr', '/en', '/nl'].map((p) => ok(p)),
  ...['/fr/agency', '/fr/dev', '/fr/epk', '/fr/automation-ai', '/fr/products/remplate'].map((p) => ok(p)),
  { path: '/', status: [301, 307, 308], location: '/fr' },

  // Lot 1 : menu à trois piliers et Contact, visible partout (accueil compris)
  ...['fr', 'en', 'nl'].flatMap((l) =>
    ['', '/dev', '/agency', '/automation-ai', '/products/remplate'].map((p) =>
      ok(`/${l}${p}`, {
        label: 'menu',
        contains: [...menu[l], BOOKING, `href="/${l}/dev"`, `href="/${l}/automation-ai"`],
        match: bookingLink,
      }),
    ),
  ),
  // Pages produit rattachées au pilier Développement (menu + barre d'onglets)
  ok('/fr/products/remplate/faq', {
    label: 'onglet actif',
    count: [{ pattern: activeLink('/fr/dev'), n: 2 }],
    notMatch: [activeLink('/fr/agency'), activeLink('/fr/automation-ai')],
  }),
  ok('/en/automation-ai', {
    label: 'onglet actif',
    count: [{ pattern: activeLink('/en/automation-ai'), n: 2 }],
  }),
]
