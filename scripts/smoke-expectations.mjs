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

  // Lot 1 : pied de page (accueil compris)
  ...['/fr', '/en/dev', '/nl/automation-ai'].map((p) =>
    ok(p, {
      label: 'pied de page',
      contains: ['contact@aubuscule.com', '@aubuscule_agency', 'https://www.instagram.com/aubuscule_agency/', 'https://www.linkedin.com/in/borisrorsvort/'],
      // All messages ship in the RSC payload, so look for the rendered footer line only.
      notMatch: /class="footer-copy">(Musiciens|Musicians|Muzikanten)/,
    }),
  ),

  // Lot 1 : brouillons de blog hors index
  ...['fr', 'en', 'nl'].map((l) => ok(`/${l}/blog/nimporte-quoi`, { label: 'noindex', match: /<meta name="robots" content="noindex/ })),
]

// Lot 2 : accueil à trois blocs et JSON-LD de marque
expectations.push(
  ...['fr', 'en', 'nl'].map((l) =>
    ok(`/${l}`, {
      label: 'accueil',
      contains: [`href="/${l}/dev"`, `href="/${l}/agency"`, `href="/${l}/automation-ai"`, 'Automation', '"@type":"Organization"', '"@id":"https://www.aubuscule.com/#organization"', '"founder"', 'linkedin.com/in/borisrorsvort', 'icon.svg'],
      notMatch: [/class="hub-card-title">(Logiciels|Software)</, /Services aux artistes|Services for artists|Diensten voor artiesten/, /<title>[^<]*[Ss]tudio/],
      count: [{ pattern: /class="hub-card"/g, n: 3 }],
    }),
  ),
  ok('/nl', { label: 'accueil nl', contains: ['Ontwikkeling', 'Software en apps op maat'] }),
  ok('/icon.svg', { label: 'logo JSON-LD' }),
)

// Devise du pied de page (version A, validée par Boris)
expectations.push(
  ok('/fr', { label: 'devise', match: /class="footer-tagline">On ne livre pas des projets\. [^<]*on automatise le reste, on transmet les clés\.</ }),
  ok('/en', { label: 'devise', match: /class="footer-tagline">We don’t deliver projects\. [^<]*automate the rest and hand over the keys\.</ }),
  ok('/nl', { label: 'devise', match: /class="footer-tagline">We leveren geen projecten op\. [^<]*automatiseren de rest en geven de sleutels door\.</ }),
)

// Lot 3 : page /dev au « je », réalisations reliées, Contact unique, JSON-LD par langue
expectations.push(
  ...['fr', 'en', 'nl'].map((l) =>
    ok(`/${l}/dev`, {
      label: '/dev',
      contains: [
        'https://aubuscule.gumroad.com/l/aubuscores',
        'https://detour.aubuscule.com',
        `href="/${l}/products/remplate"`,
        `href="/${l}/products/zones-tonales"`,
        `rel="canonical" href="https://www.aubuscule.com/${l}/dev"`,
        'hrefLang="fr" href="https://www.aubuscule.com/fr/dev"',
        '"provider":{"@id":"https://www.aubuscule.com/#organization"}',
      ],
      // Rendered HTML only: no mailto form, no EPK card, no cloud hosting claim.
      notMatch: [/<form/, /href="https:\/\/epk\.aubuscule\.com/, /High-Performance Cloud Hosting/],
      count: [{ pattern: /class="dev-project-card"/g, n: 5 }],
    }),
  ),
  ok('/fr/dev', { label: '/dev fr', contains: ['<title>Logiciel sur mesure et applications', 'Parler de votre projet', '"name":"Développement sur mesure"'] }),
  ok('/en/dev', { label: '/dev en', contains: ['<title>Custom software and apps', 'Talk about your project', '"name":"Custom development"'] }),
  ok('/nl/dev', { label: '/dev nl', contains: ['<title>Software op maat en apps', 'Vertel over uw project', '"name":"Ontwikkeling op maat"'] }),
)

// Lot 3 : la fiche E-Ink Planner n'a pas de page publique, elle propose un appel.
expectations.push(
  ...['fr', 'en', 'nl'].map((l) =>
    ok(`/${l}/dev`, { label: 'E-Ink Planner', match: /class="dev-project-note">[^<]+<\/p><a href="https:\/\/cal\.com\/aubuscule\/quick-call"/, notMatch: /href="dev\.showcase/ }),
  ),
)

// Lot 3 : /dev parle au « on » / « we » / « wij », comme l'accueil (décision de Boris, PR 25).
expectations.push(
  ok('/fr/dev', { label: 'voix /dev', match: /<h1[^>]*>On écrit les outils que personne ne vend\.<\/h1>/ }),
  ok('/en/dev', { label: 'voix /dev', match: /<h1[^>]*>We write the tools nobody sells\.<\/h1>/ }),
  ok('/nl/dev', { label: 'voix /dev', match: /<h1[^>]*>We schrijven de tools die niemand verkoopt\.<\/h1>/ }),
)
