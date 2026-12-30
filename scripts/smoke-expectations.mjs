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
  ...['/fr/dev', '/fr/design', '/fr/automation-ai', '/fr/products/remplate'].map((p) => ok(p)),
  { path: '/', status: [301, 307, 308], location: '/fr' },

  // Lot 1 : menu à trois piliers et Contact, visible partout (accueil compris)
  ...['fr', 'en', 'nl'].flatMap((l) =>
    ['', '/dev', '/design', '/automation-ai', '/products/remplate'].map((p) =>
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
    notMatch: [activeLink('/fr/design'), activeLink('/fr/automation-ai')],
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

// Lot 2 : accueil et JSON-LD de marque
expectations.push(
  ...['fr', 'en', 'nl'].map((l) =>
    ok(`/${l}`, {
      label: 'accueil',
      contains: [`href="/${l}/dev"`, `href="/${l}/design"`, `href="/${l}/automation-ai"`, 'Automation', '"@type":"Organization"', '"@id":"https://www.aubuscule.com/#organization"', '"founder"', 'linkedin.com/in/borisrorsvort', 'icon.svg'],
      // Un panneau par offre, l'IA en premier, puis « Pour commencer » ; l'appel est proposé en haut et en bas.
      match: new RegExp(['automation', 'dev', 'design', 'start'].map((k) => `id="hub-${k}-heading"`).join('[\\s\\S]*')),
      notMatch: [/class="hub-(card|product)/, /hub-products-heading/, /Services aux artistes|Services for artists|Diensten voor artiesten/, /<title>[^<]*[Ss]tudio/],
      count: [{ pattern: /class="patch-channel"/g, n: 9 }, { pattern: /class="btn-primary hub-cta"/g, n: 2 }],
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

// Lot 4 : page /design, reliée depuis le menu et l'accueil, Transversale toujours affiché
const designTitle = { fr: 'Identité visuelle, logo et site web', en: 'Visual identity, logo and website', nl: 'Visuele identiteit, logo en website' }
const designH1 = {
  fr: 'On dessine votre identité.',
  en: 'We design your identity.',
  nl: 'We ontwerpen uw identiteit.',
}
expectations.push(
  ...['fr', 'en', 'nl'].map((l) =>
    ok(`/${l}/design`, {
      label: '/design',
      contains: [
        `<title>${designTitle[l]}`,
        '/img/sheet/gaffer-affiche.webp',
        '/img/sheet/place-libre-affiche.webp',
        '/img/shale-epk.webp',
        '/img/just-two-lads-epk.webp',
        'https://epk.aubuscule.com/shale/',
        'https://epk.aubuscule.com/just-two-lads/',
        menu[l][3],
        `rel="canonical" href="https://www.aubuscule.com/${l}/design"`,
        `hrefLang="nl" href="https://www.aubuscule.com/nl/design"`,
        '"provider":{"@id":"https://www.aubuscule.com/#organization"}',
        'Transversale',
      ],
      match: [new RegExp(`<h1[^>]*>${designH1[l].replace(/\./g, '\\.')}</h1>`), activeLink(`/${l}/design`)],
      // Transversale is always shown as the four-route sheet. The EPK example is the only place sound-adjacent words appear: no sound offer, no Éric, no EPK site of our own.
      notMatch: [/<form/, /eric\.jpg|"employee"|Éric/, /clip|\bmix\b|mastering|audio|geluid/i, /gaffer-carte|place-libre-mark|remplate-app|Fabrice Alleman|fabrice-alleman|href="\/(fr|en|nl)\/products\//],
      count: [{ pattern: /class="dev-project-card"/g, n: 2 }, { pattern: /class="card design-offer-card"/g, n: 2 }, { pattern: /class="design-sheet-card"/g, n: 4 }, { pattern: /class="design-flow-step"/g, n: 5 }],
    }),
  ),
  ...['/fr', '/fr/dev', '/en/automation-ai'].map((p) =>
    ok(p, { label: 'lien Design', contains: [`href="/${p.split('/')[1]}/design"`], notMatch: /href="\/(fr|en|nl)\/(agency|epk|products)"/ }),
  ),
)

// Lot 5 : redirections permanentes (308 ou 301), une seule étape jusqu'à un 200
const moved = [301, 308]
const hop = (path, location) => ({ path, status: moved, location, follow: true, label: 'redirection' })
expectations.push(
  ...['fr', 'en', 'nl'].flatMap((l) => [
    hop(`/${l}/agency`, `/${l}/design`),
    hop(`/${l}/epk`, `/${l}/design`),
    hop(`/${l}/products`, `/${l}/dev`),
  ]),
  hop('/fr/agency/x', '/fr/design'),
  hop('/agency', '/fr/design'),
  hop('/epk', '/fr/design'),
  hop('/products', '/fr/dev'),
  hop('/portfolio', '/fr/dev'),
  hop('/nl/portfolio/x', '/nl/dev'),
  hop('/realisations', '/fr/dev'),
  hop('/en/realisations', '/en/dev'),
  hop('/apps', '/fr/dev'),
  hop('/nl/apps', '/nl/dev'),
  hop('/nl/apps/autre', '/nl/dev'),
  hop('/apps/remplate', '/fr/products/remplate'),
  hop('/apps/remplate/templates', '/fr/products/remplate/templates'),
  hop('/apps/zones-tonales', '/fr/products/zones-tonales'),
  hop('/nl/apps/remplate/faq', '/nl/products/remplate/faq'),
  hop('/en/apps/zones-tonales', '/en/products/zones-tonales'),
  hop('/remplate', '/fr/products/remplate'),
  hop('/zones-tonales', '/fr/products/zones-tonales'),
  hop('/en/remplate/faq', '/en/products/remplate/faq'),
  hop('/products/remplate', '/fr/products/remplate'),
  { path: '/shop', status: moved, location: 'https://aubuscule.gumroad.com', label: 'redirection' },
  // Pages produit : aucune redirection, 200 direct
  ...['/fr/products/remplate', '/en/products/zones-tonales', '/nl/products/remplate/templates', '/fr/products/remplate/faq'].map((p) => ok(p, { label: 'produit sans redirection' })),
  ...['fr', 'en', 'nl'].flatMap((l) => ['/products/remplate', '/products/remplate/templates', '/products/remplate/faq', '/products/zones-tonales'].map((p) => ok(`/${l}${p}`, { label: 'produit sans redirection' }))),
  { path: '/fr/products/inconnu', status: 404, label: 'produit inconnu' },
)

// Lot 5 : sitemap final, 8 chemins × 3 langues
expectations.push(
  ok('/sitemap.xml', {
    label: 'sitemap',
    contains: ['/nl/design', '/fr/automation-ai', '/en/products/zones-tonales', 'hreflang="x-default"'],
    notMatch: [/\/(agency|epk|products)<\/loc>/],
    count: [{ pattern: /<loc>/g, n: 24 }],
  }),
)

// Lot 5 : titres et descriptions SEO par pilier
const seo = {
  fr: { dev: 'Logiciel sur mesure et applications', design: 'Identité visuelle, logo et site web' },
  en: { dev: 'Custom software and apps', design: 'Visual identity, logo and website' },
  nl: { dev: 'Software op maat en apps', design: 'Visuele identiteit, logo en website' },
}
expectations.push(
  ...['fr', 'en', 'nl'].flatMap((l) =>
    ['dev', 'design'].map((k) =>
      ok(`/${l}/${k}`, { label: 'SEO', match: [new RegExp(`<title>${seo[l][k]}`), /<meta name="description" content="[^"]{60,}"/], notMatch: /studio audio|audio\/video studio/i }),
    ),
  ),
  ...['fr', 'en', 'nl'].map((l) =>
    ok(`/${l}`, { label: 'SEO accueil', match: /<meta name="description" content="[^"]*(?:automatisation IA|AI automation|AI-automatisering)/i }),
  ),
)

// SEO : chaque page relie ses trois versions linguistiques par de vrais liens (pied de page).
expectations.push(
  ...['', '/dev', '/products/zones-tonales'].flatMap((p) =>
    ['fr', 'en', 'nl'].map((l) =>
      ok(`/${l}${p}`, {
        label: 'liens de langue',
        match: ['fr', 'en', 'nl'].map((to) => new RegExp(`<a(?=[^>]*class="footer-lang")(?=[^>]*hrefLang="${to}")(?=[^>]*href="/${to}${p}")[^>]*>`, 'i')),
      }),
    ),
  ),
)

// SEO : /dev relie les pages produits (l'accueil mène à /dev).
expectations.push(
  ...['fr', 'en', 'nl'].map((l) =>
    ok(`/${l}/dev`, {
      label: 'liens produits',
      contains: ['remplate', 'remplate/templates', 'remplate/faq', 'zones-tonales'].map((x) => `href="/${l}/products/${x}"`),
    }),
  ),
  ...['fr', 'en', 'nl'].map((l) => ok(`/${l}/products/zones-tonales`, { label: 'lien /dev', contains: [`href="/${l}/dev"`] })),
)
