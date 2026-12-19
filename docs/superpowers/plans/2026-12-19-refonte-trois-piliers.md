# Refonte trois piliers : plan de mise en œuvre

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recentrer aubuscule.com sur trois piliers (Développement, Design, Automation) en fr, en et nl, sans perdre de trafic ni de contenu, en cinq lots livrables séparément.

**Architecture:** Next.js 16 App Router sous `src/app/[locale]/`, avec des textes dans `src/i18n/messages/{fr,en,nl}.json` (next-intl). Un composant partagé `ContactButton` porte le seul appel à l'action. Le menu et le pied de page partagés pointent vers `/dev`, `/design` et `/automation-ai`. `/design` est une nouvelle route qui absorbe `/agency` et `/epk`. `/products` part dans `/dev` par redirection 301, déclarée dans `next.config.ts`. La vérification repose sur deux outils ajoutés au lot 1 : un test de parité i18n (`node --test`) et un script de fumée HTTP qu'on lance contre `npm start`, puis contre l'aperçu Cloudflare.

**Tech Stack:** Next.js 16, React 19, next-intl 4, TypeScript, CSS global (`src/styles/`), OpenNext Cloudflare, `node:test`.

**Spec:** `docs/superpowers/specs/2026-12-19-refonte-trois-piliers-design.md` (à lire avec ce plan). Inventaire de départ : `docs/SITE-INVENTAIRE.md`.

## Global Constraints

- **Langues :** `fr`, `en` et `nl`. Chaque clé ajoutée, modifiée ou supprimée l'est dans les trois fichiers JSON. Le test `test/i18n.test.mjs` l'impose.
- **Voix :** tous les textes sont à la première personne du singulier (« je » / « I » / « ik »). Éric est présenté à la troisième personne.
- **Rédaction :** chaque texte nouveau passe par le skill `antialgorithm`, puis par le skill `typography` (locale fr, en ou nl), avant le commit. Les textes donnés dans ce plan sont des brouillons de sens.
- **Bouton Contact :**
  - libellé fr exact « Parler de votre projet » (en « Talk about your project », nl « Vertel over uw project ») ;
  - cible `BOOKING_URL` = `https://cal.com/aubuscule/quick-call` ;
  - attributs `target="_blank" rel="noopener noreferrer"`.
- **Menu, dans cet ordre :**
  - fr : Développement · Design · Automation · Contact
  - en : Development · Design · Automation · Contact
  - nl : Ontwikkeling · Design · Automation · Contact
- **`/automation-ai` :** aucun texte ni tarif modifié (namespace `forfaitIa` intouchable).
- **Aspect :**
  - polices Space Grotesk et JetBrains Mono ;
  - `border-radius` de 2px sur les boutons, 3px sur les cartes ;
  - ombre maximale `0 1px 3px rgba(0,0,0,.07)` ;
  - pas de nouveau token ;
  - l'accent vient de `src/styles/tokens.css` (`#3c296d` en clair, `#bb9af7` en sombre) ;
  - pas d'emoji ;
  - aucun dégradé, sauf la marque animée et le fond étoilé de l'accueil.
- **Transversale :** visible seulement si `NEXT_PUBLIC_SHOW_TRANSVERSALE === '1'`. La valeur par défaut est désactivée, et la production n'active jamais cette variable sans l'OK de Boris, de Nola et de Laurence.
- **Liens externes à conserver :**
  - `https://aubuscule.gumroad.com/l/aubuscores`
  - `https://detour.aubuscule.com`
  - `https://epk.aubuscule.com`
  - `https://epk.aubuscule.com/shale/`
  - `https://www.instagram.com/aubuscule_agency/`
  - `LINKEDIN_URL` = `https://www.linkedin.com/in/borisrorsvort/` (à confirmer par Boris avant la production du lot 1)
- **Après chaque changement de contenu :** `npm run sitemap:stamp`. Avant chaque PR : `npm run sitemap:check`.
- **Un lot = une branche `refonte/lot-N-…` = une PR = un aperçu Cloudflare** (`pr-<n>-aubuscule.workers.dev`, workflow `pr-preview.yml`).
  - La branche part de `main` après la fusion du lot précédent.
  - On ne pousse et on n'ouvre la PR qu'avec l'accord de Boris.
  - La description de la PR contient des captures d'écran (fichiers dans `tmp/`, jamais commités).
  - Rien ne part en production sans l'OK de Boris.

## Review Focus

1. **Pages produit et onglet actif.** Sur `/fr/products/remplate/faq`, le lien « Développement » du menu porte `aria-current="page"`. Aucun autre lien ne le porte. Test : Task 1.3, attente de fumée.
2. **Pages produit et redirections.** `/en/products/zones-tonales` et `/nl/products/remplate/templates` répondent 200 sans redirection, et `/fr/products/inconnu` répond toujours 404, après le lot 5. Test : Task 5.1.
3. **Redirections héritées en une seule étape.** `/apps/remplate` et `/nl/apps/remplate/faq` mènent directement à la page Remplate (un seul 301, puis un 200). `/nl/portfolio/x` mène à `/nl/dev`. Test : Task 5.1.
4. **Changement de langue sur les nouvelles pages.** Sur `/nl/design`, le sélecteur de langue mène à `/en/design`, pas à l'accueil. Test : Task 4.2 (vérification manuelle dans l'aperçu, avec capture).
5. **Contact dans la barre d'onglets mobile.** À 390 px de large, l'onglet Contact ouvre cal.com dans un nouvel onglet, et les quatre onglets tiennent sans retour à la ligne. Test : Task 1.3 (attente de fumée sur `rel` et `href`, et capture à 390 px).

---

## Fichiers touchés (vue d'ensemble)

| Fichier | Rôle | Lot |
|---|---|---|
| `test/i18n.test.mjs` | Parité des clés fr, en et nl, et règles de contenu | 1, puis complété à chaque lot |
| `scripts/smoke-routes.mjs` | Fumée HTTP : statut, `location`, contenu attendu ou interdit | 1 |
| `scripts/smoke-expectations.mjs` | Attentes par URL, complétées à chaque lot | 1 à 5 |
| `src/lib/site.ts` | `BOOKING_URL`, `LINKEDIN_URL`, `INSTAGRAM_URL`, `SHOW_TRANSVERSALE` | 1, 4 |
| `src/components/shared/ContactButton.tsx` | Le bouton Contact unique | 1 |
| `src/components/shared/Nav.tsx`, `src/styles/nav.css` | Menu à trois piliers et Contact | 1, 4 |
| `src/components/shared/Footer.tsx`, `src/styles/footer.css` | Pied de page | 1, 4 |
| `src/components/hub/HubHome.tsx`, `hub.css` | Accueil à trois blocs | 1 (en-tête), 2, 4 |
| `src/app/[locale]/page.tsx` | Métadonnées et JSON-LD de l'accueil | 2 |
| `src/app/[locale]/dev/*`, `src/components/dev/*` | Pilier Développement | 3 |
| `src/app/[locale]/design/*`, `src/components/design/*` | Pilier Design | 4 |
| `src/app/[locale]/blog/[slug]/page.tsx` | noindex | 1 |
| `next.config.ts` | Redirections 301 | 5 |
| `src/app/sitemap.ts`, `test/sitemap.test.mjs`, `src/lib/sitemap-dates.json` | Sitemap | 4, 5 |
| `DESIGN.md`, `CLAUDE.md` | Documentation | 1 |

---

## Lot 1 : socle et menu

**Branche :** `refonte/lot-1-socle`.

**Boris valide avant la production :**
- l'URL LinkedIn exacte ;
- les libellés du menu et du bouton dans les trois langues ;
- le rendu du menu et du pied de page sur ordinateur et à 390 px, en thème clair et sombre, dans l'aperçu ;
- le fait que l'entrée Design pointe provisoirement vers `/agency`.

### Task 1.1 : outils de vérification

**Files:**
- Create: `test/i18n.test.mjs`
- Create: `scripts/smoke-routes.mjs`
- Create: `scripts/smoke-expectations.mjs`
- Modify: `package.json` (scripts)

**Interfaces:**
- Produces:
  - `scripts/smoke-expectations.mjs` exporte `export const expectations = [ { path, status, location?, contains?: string[], notContains?: string[] } ]`. Chaque lot y ajoute ses entrées.
  - `npm run smoke -- <baseUrl>` sort en code 0 si toutes les attentes passent, et 1 sinon, en listant les échecs.
  - `test/i18n.test.mjs` exporte `flattenKeys(obj): string[]`, qui aplatit un objet en chemins `a.b.c` ; un tableau compte comme une feuille.

- [ ] **Step 1 : écrire le test de parité**

```js
// test/i18n.test.mjs
test('i18n: fr, en et nl ont exactement les mêmes clés', () => {
  const [fr, en, nl] = ['fr', 'en', 'nl'].map(load).map(flattenKeys)
  assert.deepEqual(en.filter(k => !fr.includes(k)), [])
  assert.deepEqual(nl.filter(k => !fr.includes(k)), [])
  assert.deepEqual(fr.filter(k => !en.includes(k) || !nl.includes(k)), [])
})
```

- [ ] **Step 2 : lancer `npm test`**

Attendu : le test sitemap passe. Si la parité échoue, ajouter les clés manquantes en reprenant le sens du fr, puis relancer jusqu'à PASS.

- [ ] **Step 3 : écrire `scripts/smoke-routes.mjs <baseUrl>`**

Le script fait `fetch(baseUrl + path, { redirect: 'manual' })` pour chaque attente. Il compare `status` et l'en-tête `location` (chemin relatif ou URL absolue acceptés). Il cherche chaque chaîne de `contains` et `notContains` dans le HTML. Il affiche une ligne par échec.

- [ ] **Step 4 : remplir `scripts/smoke-expectations.mjs` avec l'état actuel**

| Chemin | Statut attendu | `contains` |
|---|---|---|
| `/fr`, `/en`, `/nl` | 200 | — |
| `/fr/agency`, `/fr/dev`, `/fr/epk`, `/fr/automation-ai` | 200 | — |
| `/fr/products/remplate` | 200 | — |
| `/` | 308 ou 301 vers `/fr` | — |

Ajouter `"smoke": "node scripts/smoke-routes.mjs"` dans les scripts de `package.json`.

- [ ] **Step 5 : vérifier contre un serveur local**

Run : `npm run build && (npm start &) && sleep 5 && npm run smoke -- http://localhost:3000`

Attendu : `0 échec`, puis arrêter le serveur.

- [ ] **Step 6 : commit**

```bash
git add test/i18n.test.mjs scripts/smoke-routes.mjs scripts/smoke-expectations.mjs package.json src/i18n/messages
git commit -m "test: parité i18n et fumée HTTP"
```

### Task 1.2 : constantes et `ContactButton`

**Files:**
- Modify: `src/lib/site.ts`
- Create: `src/components/shared/ContactButton.tsx`
- Modify: `src/styles/shared.css` (classe `.btn-contact` si la classe de bouton primaire existante ne suffit pas)
- Modify: `src/i18n/messages/{fr,en,nl}.json` (clé `nav.contact`, `nav.contactCta`)
- Test: `test/i18n.test.mjs`

**Interfaces:**
- Produces:
  - `export const LINKEDIN_URL = 'https://www.linkedin.com/in/borisrorsvort/'`
  - `export const INSTAGRAM_URL = 'https://www.instagram.com/aubuscule_agency/'`
  - `export function ContactButton({ variant = 'primary', className }: { variant?: 'primary' | 'nav'; className?: string }): JSX.Element`. Il rend un `<a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">` avec le texte `t('nav.contactCta')`.

- [ ] **Step 1 : ajouter au test**

```js
test('i18n: libellés du bouton Contact', () => {
  assert.equal(load('fr').nav.contactCta, 'Parler de votre projet')
  assert.equal(load('en').nav.contactCta, 'Talk about your project')
  assert.equal(load('nl').nav.contactCta, 'Vertel over uw project')
  for (const l of ['fr', 'en', 'nl']) assert.equal(load(l).nav.contact, 'Contact')
})
```

- [ ] **Step 2 : lancer `npm test`**

Attendu : FAIL sur `contactCta`.

- [ ] **Step 3 : ajouter les clés, les constantes et le composant**

Le composant est un composant serveur : `useTranslations` fonctionne sans `'use client'`. Les variantes réutilisent les classes de bouton existantes de `shared.css`.

- [ ] **Step 4 : lancer `npm test`**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "feat(shared): bouton Contact unique et constantes de liens"
```

### Task 1.3 : menu à trois piliers

**Files:**
- Modify: `src/components/shared/Nav.tsx`
- Modify: `src/styles/nav.css`
- Modify: `src/styles/responsive.css` (barre d'onglets à 4 entrées)
- Modify: `src/components/hub/HubHome.tsx` (retirer l'en-tête `hub-header`, que le menu remplace)
- Modify: `src/i18n/messages/{fr,en,nl}.json` (`nav.dev`, `nav.design`, `nav.automation` ; supprimer `nav.agency`, `nav.products` seulement si plus aucun fichier ne les utilise, sinon au lot 5)
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Consumes: `ContactButton` (Task 1.2).
- Produces:
  - liens du menu : `[{ href: '/dev', key: 'dev' }, { href: '/agency', key: 'design' }, { href: '/automation-ai', key: 'automation' }]`. Le lot 4 change `/agency` en `/design`.
  - règle d'onglet actif : `dev` est actif si le chemin commence par `/dev` ou par `/products` ; chaque autre lien est actif si le chemin commence par son `href`.

- [ ] **Step 1 : ajouter les attentes de fumée**

| Chemin | Attentes |
|---|---|
| `/fr` | `contains: ['Développement', 'Automation', 'Parler de votre projet', 'https://cal.com/aubuscule/quick-call']` (le menu est visible sur l'accueil) |
| `/en/dev` | `contains: ['Development', 'Talk about your project']` |
| `/nl/automation-ai` | `contains: ['Ontwikkeling', 'Vertel over uw project']` |
| `/fr/products/remplate/faq` | une seule occurrence de `aria-current="page"` dans le menu, sur le lien `/fr/dev` |
| toutes les pages | `contains: ['rel="noopener noreferrer"']` sur le lien cal.com |

Pour vérifier le lien qui porte `aria-current`, ajouter dans le script une option `match: RegExp` (par exemple `/href="\/fr\/dev"[^>]*aria-current="page"/`).

- [ ] **Step 2 : build, start, smoke**

Attendu : FAIL sur ces attentes.

- [ ] **Step 3 : réécrire `Nav`**

- Supprimer `if (pathname === '/') return null`.
- Mettre les trois liens, puis `ContactButton variant="nav"`, le `Select` de langue et `ThemeToggle`.
- Barre d'onglets : quatre entrées avec icônes. L'icône Dev existe déjà. Pour Design, un pinceau ou un cadre en SVG ; pour Automation, des engrenages ou un éclair en SVG ; pour Contact, une bulle ou un calendrier en SVG. Tracé `strokeWidth="1.6"`, sur le modèle des icônes actuelles. L'onglet Contact est un `<a>` externe vers `BOOKING_URL`.
- Le logo reste le lien vers l'accueil.

Ajouter les clés i18n :
- fr : `dev` « Développement », `design` « Design », `automation` « Automation »
- en : « Development », « Design », « Automation »
- nl : « Ontwikkeling », « Design », « Automation »

- [ ] **Step 4 : `npm test`, build, start, smoke**

Attendu : PASS.

- [ ] **Step 5 : captures**

Avec Playwright, enregistrer `tmp/lot1-nav-desktop-light.png`, `tmp/lot1-nav-desktop-dark.png` et `tmp/lot1-tabbar-390.png` (page `/fr/dev`). Vérifier sur la capture à 390 px que les quatre onglets tiennent sur une ligne.

- [ ] **Step 6 : commit**

```bash
git commit -am "feat(nav): menu Développement, Design, Automation, Contact"
```

### Task 1.4 : pied de page

**Files:**
- Modify: `src/components/shared/Footer.tsx`
- Modify: `src/styles/footer.css`
- Modify: `src/i18n/messages/{fr,en,nl}.json` (`footer.linkedin` « LinkedIn » ; supprimer `footer.artists`)
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Consumes: `ContactButton`, `LINKEDIN_URL`, `INSTAGRAM_URL` (Task 1.2) et les liens du menu (Task 1.3).

- [ ] **Step 1 : attentes de fumée**

Sur `/fr` et sur `/en/dev` :
- `contains: ['contact@aubuscule.com', 'aubuscule_agency', 'linkedin.com/in/borisrorsvort']`
- `notContains: ['Musiciens · Plasticiens · Artistes', 'Musicians · Visual artists']`

Prendre la chaîne en exacte depuis `en.json` avant de la supprimer.

- [ ] **Step 2 : build, start, smoke**

Attendu : FAIL.

- [ ] **Step 3 : modifier le pied de page**

- Supprimer `if (pathname === '/') return null`.
- Colonne Naviguer : les trois liens du menu.
- Colonne Contact : l'e-mail, `ContactButton`, Instagram (icône existante) et LinkedIn (icône SVG au même tracé).
- Garder l'accroche `footer.tagline`.

- [ ] **Step 4 : `npm test`, build, start, smoke**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "feat(footer): trois piliers, Instagram et LinkedIn"
```

### Task 1.5 : `/blog/[slug]` en noindex

**Files:**
- Modify: `src/app/[locale]/blog/[slug]/page.tsx`
- Modify: `scripts/smoke-expectations.mjs`

- [ ] **Step 1 : attente de fumée**

`/fr/blog/nimporte-quoi` : `contains: ['<meta name="robots" content="noindex']`

- [ ] **Step 2 : smoke**

Attendu : FAIL.

- [ ] **Step 3 : ajouter `robots: { index: false }`**

Dans `generateMetadata`, sur le modèle de `blog/page.tsx`.

- [ ] **Step 4 : smoke**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "seo(blog): noindex sur les articles brouillons"
```

### Task 1.6 : `DESIGN.md` et `CLAUDE.md`

**Files:**
- Modify: `DESIGN.md`
- Modify: `CLAUDE.md`

- [ ] **Step 1 : corriger `DESIGN.md`**

- Section 2 : `--accent #3c296d` en clair, `#bb9af7` en sombre, `--accent-fg #ffffff` en clair, `#1a1b26` en sombre. Valeurs copiées de `src/styles/tokens.css`.
- Mentionner le thème sombre `data-theme`.
- Lister les deux exceptions au « pas de dégradé » : la marque animée et le fond étoilé de l'accueil.

- [ ] **Step 2 : réécrire la section Architecture de `CLAUDE.md`**

Y décrire :
- les routes `src/app/[locale]/` (accueil, `dev`, `design`, `automation-ai`, `products/remplate…`, `products/zones-tonales`, `blog`) ;
- next-intl (`src/i18n/`, `localePrefix: 'always'`, fr par défaut) ;
- les dossiers `src/components/{shared,hub,dev,design,forfait-ia,products}` ;
- les styles dans `src/styles/` importés par `globals.css`, et les CSS propres à chaque section ;
- le déploiement OpenNext Cloudflare et l'aperçu par PR ;
- `npm test`, `npm run smoke`.

Mettre à jour les règles d'aspect avec l'accent de `tokens.css`, et les points de rupture réels de `src/styles/responsive.css`, lus dans le fichier.

- [ ] **Step 3 : vérifier les deux fichiers**

Run : `grep -n "44579c" DESIGN.md CLAUDE.md`

Attendu : aucune ligne.

- [ ] **Step 4 : commit**

```bash
git commit -am "docs: DESIGN.md et CLAUDE.md alignés sur le code"
```

### Task 1.7 : aperçu du lot 1

- [ ] **Step 1 : vérifications locales**

Run : `npm run sitemap:stamp && npm test && npm run sitemap:check && npm run build`

Attendu : tout passe. Commiter `src/lib/sitemap-dates.json` s'il a changé.

- [ ] **Step 2 : fumée sur le serveur local**

Run : `npm start` puis `npm run smoke -- http://localhost:3000`

Attendu : `0 échec`.

- [ ] **Step 3 : demander l'accord de Boris pour pousser**

Avec son accord, pousser `refonte/lot-1-socle` et ouvrir la PR. La description contient les captures de la Task 1.3 (hébergées hors dépôt) et la liste « Boris valide » du lot.

- [ ] **Step 4 : fumée sur l'aperçu**

Le workflow publie `https://pr-<n>-aubuscule.workers.dev`. Run : `npm run smoke -- https://pr-<n>-aubuscule.workers.dev`

Attendu : `0 échec`.

- [ ] **Step 5 : fusion**

Fusion et mise en production seulement après l'OK de Boris.

---

## Lot 2 : accueil

**Branche :** `refonte/lot-2-accueil`, depuis `main` après le lot 1.

**Boris valide avant la production :**
- la phrase d'accueil et les trois blocs dans les trois langues ;
- le titre et la description de l'accueil ;
- le rendu clair et sombre, sur ordinateur et à 390 px, avec le fond étoilé et la marque conservés.

### Task 2.1 : textes de l'accueil et métadonnées de marque

**Files:**
- Modify: `src/i18n/messages/{fr,en,nl}.json`. Clés :
  - `home.subtitle`
  - `home.pillars.{dev,design,automation}.{label,title,desc}`
  - `meta.homeTitle`
  - `meta.siteDescription`
  - supprimer `home.cards`
- Test: `test/i18n.test.mjs`

**Interfaces:**
- Produces : les clés `home.pillars.dev`, `home.pillars.design` et `home.pillars.automation`, lues par la Task 2.2.

- [ ] **Step 1 : ajouter au test**

```js
test('i18n: accueil sans studio, trois piliers', () => {
  for (const l of ['fr', 'en', 'nl']) {
    const m = load(l)
    assert.doesNotMatch(m.meta.homeTitle + m.meta.siteDescription, /studio/i)
    assert.deepEqual(Object.keys(m.home.pillars), ['dev', 'design', 'automation'])
    assert.equal(m.home.cards, undefined)
  }
})
```

- [ ] **Step 2 : `npm test`**

Attendu : FAIL.

- [ ] **Step 3 : écrire les textes**

Brouillons de sens :

| Clé | fr | en | nl |
|---|---|---|---|
| `home.subtitle` | Je développe des logiciels sur mesure, je dessine des identités visuelles et j'automatise l'admin des équipes. | I build custom software, design visual identities and automate team admin. | Ik bouw software op maat, ontwerp visuele identiteiten en automatiseer de administratie van teams. |
| `pillars.dev` | Développement : logiciels et apps sur mesure | Development: custom software and apps | Ontwikkeling: software en apps op maat |
| `pillars.design` | Design : identité, logo, site, audio-vidéo | Design: identity, logo, website, audio and video | Design: identiteit, logo, website, audio en video |
| `pillars.automation` | Automation : l'admin de l'équipe, au forfait | Automation: your team's admin, at a fixed price | Automation: de administratie van uw team, tegen een vaste prijs |
| `meta.homeTitle` | Aubuscule · Logiciel sur mesure, identité visuelle, automatisation IA | Aubuscule · Custom software, visual identity, AI automation | Aubuscule · Software op maat, visuele identiteit, AI-automatisering |
| `meta.siteDescription` | une phrase qui nomme les trois piliers et les mots « logiciel sur mesure », « identité visuelle », « automatisation IA » | idem en anglais | idem en néerlandais |

Faire passer les textes par `antialgorithm`, puis par `typography`.

- [ ] **Step 4 : `npm test`**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "content(home): phrase et trois piliers en fr, en, nl"
```

### Task 2.2 : trois blocs égaux

**Files:**
- Modify: `src/components/hub/HubHome.tsx`
- Modify: `src/components/hub/hub.css`
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Consumes : `home.pillars.*` (Task 2.1).
- Produces : `const pillars = [{ key: 'dev', href: '/dev' }, { key: 'design', href: '/agency' }, { key: 'automation', href: '/automation-ai' }]`. Le lot 4 change `/agency` en `/design`.

- [ ] **Step 1 : attentes de fumée**

- `/fr` : `contains: ['href="/fr/dev"', 'href="/fr/automation-ai"', 'Automation']` et `notContains: ['Logiciels', 'Services aux artistes']`
- `/nl` : `contains: ['Ontwikkeling']`

- [ ] **Step 2 : smoke**

Attendu : FAIL.

- [ ] **Step 3 : remplacer `cards` par `pillars`**

Dans `hub.css`, `.hub-cards` devient une grille `repeat(3, 1fr)` sur ordinateur et une colonne sous 720 px. Les trois blocs ont la même hauteur. Garder `Starfield`, `Mark` et le H1 « Aubuscule ».

- [ ] **Step 4 : build, start, smoke**

Attendu : PASS.

Captures : `tmp/lot2-home-desktop-light.png`, `tmp/lot2-home-desktop-dark.png`, `tmp/lot2-home-390.png`.

- [ ] **Step 5 : commit**

```bash
git commit -am "feat(home): trois blocs égaux vers les piliers"
```

### Task 2.3 : JSON-LD de l'accueil

**Files:**
- Modify: `src/app/[locale]/page.tsx`
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Produces : un `Organization` avec `@id` = `${SITE_URL}/#organization`. Les Tasks 3.3 et 4.2 le référencent par `provider: { '@id': … }`.

- [ ] **Step 1 : attente de fumée**

`/fr` : `contains: ['"@type":"Organization"', '"@id":"https://www.aubuscule.com/#organization"', '"founder"', 'linkedin.com/in/borisrorsvort']`

- [ ] **Step 2 : smoke**

Attendu : FAIL.

- [ ] **Step 3 : écrire le JSON-LD**

Garder `WebSite`. Ajouter un `Organization` avec :
- `name: 'Aubuscule'`, `url`, `logo` `/icon.svg` ;
- `founder: { '@type': 'Person', name: 'Boris Rorsvort' }` ;
- `sameAs: [INSTAGRAM_URL, LINKEDIN_URL]` ;
- `address` Bruxelles, BE, repris de `dev/layout.tsx`.

Rendre les deux objets dans un seul `@graph`.

- [ ] **Step 4 : smoke**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "seo(home): Organization et WebSite en JSON-LD"
```

### Task 2.4 : aperçu du lot 2

Mêmes étapes que la Task 1.7 (stamp, tests, build, fumée locale, accord de Boris, PR avec captures, fumée sur l'aperçu, fusion après OK).

---

## Lot 3 : `/dev`

**Branche :** `refonte/lot-3-dev`.

**Boris valide avant la production :**
- les textes au « je » dans les trois langues ;
- la liste et l'ordre des réalisations ;
- le lien de la fiche E-Ink Planner (par défaut, le bouton Contact, voir la Task 3.1) ;
- le titre et la description SEO ;
- le fait que `/products` reste en ligne sans lien jusqu'au lot 5.

### Task 3.1 : textes de `/dev`

**Files:**
- Modify: `src/i18n/messages/{fr,en,nl}.json`, namespace `dev`
- Test: `test/i18n.test.mjs`

**Interfaces:**
- Produces : clés `dev.showcase.items.{remplate,aubuscores,detour,einkPlanner,zonesTonales}`, dans cet ordre, chacune avec `num`, `title`, `type`, `summary`, `tags` et `linkText`. Les champs `linkHref` et `external` sont gardés. Pour `einkPlanner`, `linkHref` vaut `null` : la carte affiche alors `ContactButton`.

- [ ] **Step 1 : ajouter au test**

```js
test('i18n: /dev réalisations et méta', () => {
  for (const l of ['fr', 'en', 'nl']) {
    const d = load(l).dev
    assert.deepEqual(Object.keys(d.showcase.items), ['remplate', 'aubuscores', 'detour', 'einkPlanner', 'zonesTonales'])
    assert.equal(d.showcase.items.aubuscores.linkHref, 'https://aubuscule.gumroad.com/l/aubuscores')
    assert.equal(d.showcase.items.detour.linkHref, 'https://detour.aubuscule.com')
    assert.equal(d.showcase.items.remplate.linkHref, '/products/remplate')
    assert.equal(d.showcase.items.zonesTonales.linkHref, '/products/zones-tonales')
    assert.equal(d.contact.form, undefined)
    assert.equal(d.why, undefined)
  }
  assert.equal(load('fr').dev.meta.title, 'Logiciel sur mesure et applications')
  assert.equal(load('en').dev.meta.title, 'Custom software and apps')
  assert.equal(load('nl').dev.meta.title, 'Software op maat en apps')
})
```

- [ ] **Step 2 : `npm test`**

Attendu : FAIL.

- [ ] **Step 3 : réécrire le namespace `dev` au « je »**

- **`hero` :** logiciels et apps sur mesure (Windows, macOS, Linux, web), passerelles de données.
- **`process` et `principles` :** un besoin, une solution, les clés remises.
- **`showcase` :**
  - renommer `tourPlanner` en `detour` ;
  - fusionner `harmony` dans `zonesTonales` (titre « Zones Tonales ») ;
  - supprimer `epks`, qui va dans `design` au lot 4 : copier d'abord son texte dans une note du commit.
- **`meta` :**
  - titres de la Global Constraints ;
  - description fr « Je développe des logiciels et des applications sur mesure pour Windows, macOS, Linux et le web. Un besoin, une solution, les clés remises. », traduite en en et nl.
- **Suppressions :** `dev.why` et `dev.contact.form`.

Faire passer les textes par `antialgorithm`, puis par `typography`.

- [ ] **Step 4 : `npm test`**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "content(dev): textes au je, réalisations à jour, fr en nl"
```

### Task 3.2 : composants de `/dev`

**Files:**
- Modify: `src/app/[locale]/dev/page.tsx`. Ordre : `DevHero`, `DevDomains`, `DevProcess`, `DevPrinciples`, `DevShowcase`, `DevContact`.
- Modify: `src/components/dev/DevShowcase.tsx` (nouvelles clés ; si `linkHref` est `null`, afficher `ContactButton`)
- Modify: `src/components/dev/DevContact.tsx` (`ContactButton` à la place du formulaire)
- Modify: `src/components/dev/DevHero.tsx` (le CTA d'appel devient `ContactButton`)
- Delete: `src/components/dev/DevContactForm.tsx`, `src/components/dev/DevWhy.tsx`
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Consumes : `ContactButton` (Task 1.2) et les clés de la Task 3.1.

- [ ] **Step 1 : attentes de fumée**

- `/fr/dev` : `contains: ['https://aubuscule.gumroad.com/l/aubuscores', 'https://detour.aubuscule.com', 'href="/fr/products/remplate"', 'href="/fr/products/zones-tonales"', 'Parler de votre projet']` et `notContains: ['<form', 'epk.aubuscule.com']`
- `/en/dev` et `/nl/dev` : mêmes liens

- [ ] **Step 2 : smoke**

Attendu : FAIL.

- [ ] **Step 3 : modifier les composants comme listé**

- [ ] **Step 4 : `npm test`, build, start, smoke**

Attendu : PASS.

Captures `tmp/lot3-dev-*.png` (ordinateur clair et sombre, 390 px).

- [ ] **Step 5 : commit**

```bash
git commit -am "feat(dev): page Développement recomposée"
```

### Task 3.3 : métadonnées et JSON-LD de `/dev`

**Files:**
- Modify: `src/app/[locale]/dev/layout.tsx`
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Consumes : `@id` de l'Organization (Task 2.3).

- [ ] **Step 1 : attentes de fumée**

- `/nl/dev` : `contains: ['<title>Software op maat en apps', 'rel="canonical" href="https://www.aubuscule.com/nl/dev"', 'hreflang="fr"', '"provider":{"@id":"https://www.aubuscule.com/#organization"}']`
- `/fr/dev` : `contains: ['Développement sur mesure']`

- [ ] **Step 2 : smoke**

Attendu : FAIL.

- [ ] **Step 3 : réécrire le JSON-LD `ProfessionalService`**

- `name` : « Développement sur mesure » (en « Custom development », nl « Ontwikkeling op maat »).
- `description` lue dans `dev.meta.description` pour les trois langues (le code actuel ne gère que fr et en).
- `provider` par `@id`.
- `knowsAbout` conservé, sans « High-Performance Cloud Hosting ».

- [ ] **Step 4 : smoke**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "seo(dev): titre, description et JSON-LD en fr, en, nl"
```

### Task 3.4 : liens d'achat et aperçu du lot 3

- [ ] **Step 1 : vérifier les liens externes**

Run : `for u in https://aubuscule.gumroad.com/l/aubuscores https://detour.aubuscule.com https://www.aubuscule.com/fr/products/remplate https://www.aubuscule.com/fr/products/zones-tonales; do curl -s -o /dev/null -w "%{http_code} $u\n" -L "$u"; done`

Attendu : `200` sur chaque ligne. Si une ligne n'est pas 200, prévenir Boris avant la PR.

- [ ] **Step 2 : aperçu**

Mêmes étapes que la Task 1.7.

---

## Lot 4 : `/design`

**Branche :** `refonte/lot-4-design`.

**Boris valide avant la production :**
- les trois offres et leurs textes dans les trois langues ;
- la présentation d'Éric ;
- les réalisations : branding, Shale, EPKs ;
- le titre et la description SEO.

Le bloc Transversale reste désactivé en production : son activation demande l'accord de Boris, puis celui de Nola et Laurence.

### Task 4.1 : textes de `/design`

**Files:**
- Modify: `src/i18n/messages/{fr,en,nl}.json`, nouveau namespace `design`
- Test: `test/i18n.test.mjs`

**Interfaces:**
- Produces :
  - `design.meta.{title,description}`
  - `design.hero.{eyebrow,h1,sub}`
  - `design.offers.{identity,site,av}.{title,desc,items[]}`
  - `design.work.{h2,branding,transversale,shale,epks}.{title,type,summary,linkText}`
  - `design.collaborator.{h2,name,role,bio,photoAlt}`
  - `design.cta.{h2,text}`
  - Le namespace `testimonials` est réutilisé tel quel.

- [ ] **Step 1 : ajouter au test**

```js
test('i18n: /design', () => {
  for (const l of ['fr', 'en', 'nl']) {
    const d = load(l).design
    assert.deepEqual(Object.keys(d.offers), ['identity', 'site', 'av'])
    assert.deepEqual(Object.keys(d.work).filter(k => k !== 'h2'), ['branding', 'transversale', 'shale', 'epks'])
    assert.equal(d.collaborator.name, 'Éric')
  }
  assert.equal(load('fr').design.meta.title, 'Identité visuelle, logo et site web')
  assert.equal(load('en').design.meta.title, 'Visual identity, logo and website')
  assert.equal(load('nl').design.meta.title, 'Visuele identiteit, logo en website')
})
```

- [ ] **Step 2 : `npm test`**

Attendu : FAIL.

- [ ] **Step 3 : écrire le namespace au « je »**

Sources à reprendre :
- **`offers.site`** : `epk.offer` et `epk.included` (prix et contenu de l'offre une page, sans changer les montants) ;
- **`offers.av`** : `services.categories.audio` et `services.categories.videos`, plus l'EPK ;
- **`work.epks`** : le texte de l'ancienne fiche `dev.showcase.items.epks` ;
- **`work.shale`** : `epk.proof` ;
- **`collaborator`** : `team.members.eric` réécrit à la troisième personne (« Je travaille avec Éric, musicien, compositeur et ingénieur du son… ») ;
- **`work.transversale`** : texte factuel provisoire (« Identité visuelle en cours pour Transversale »), en attendant les visuels (question ouverte 2 de la spec) ;
- **`meta.description`** : brouillon de la spec, section 6.

Faire passer les textes par `antialgorithm`, puis par `typography`.

- [ ] **Step 4 : `npm test`**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "content(design): textes de la page Design en fr, en, nl"
```

### Task 4.2 : route et composants de `/design`

**Files:**
- Create: `src/app/[locale]/design/layout.tsx`. Il contient :
  - `generateMetadata` avec `canonical` `/${locale}/design` ;
  - `languages` fr, en, nl et `x-default` `/fr/design` ;
  - `openGraph` et `twitter` sur le modèle de `dev/layout.tsx` ;
  - le JSON-LD `ProfessionalService`, avec `provider` par `@id` et `employee: { '@type': 'Person', name: 'Éric' }`.
- Create: `src/app/[locale]/design/page.tsx`. Ordre : `DesignHero`, `DesignOffers`, `DesignWork`, `Testimonials`, `DesignCollaborator`, `DesignContact`.
- Create: `src/components/design/{DesignHero,DesignOffers,DesignWork,DesignCollaborator,DesignContact}.tsx` et `src/components/design/design.css`.
- Move: `src/components/agency/Testimonials.tsx` → `src/components/design/Testimonials.tsx`. `agency/page.tsx` importe depuis le nouveau chemin jusqu'au lot 5.
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Consumes : `ContactButton`, `@id` de l'Organization, les clés de la Task 4.1, `SHOW_TRANSVERSALE` (Task 4.3).
- Produces : `export function DesignWork({ showTransversale }: { showTransversale: boolean }): JSX.Element`.
  - La carte branding affiche `<Mark idPrefix="dw" />` : pas de fichier image à fournir.
  - La carte Shale renvoie vers `https://epk.aubuscule.com/shale/` et la carte EPKs vers `https://epk.aubuscule.com`. Les deux s'ouvrent dans un nouvel onglet.
  - `DesignCollaborator` affiche `/img/eric.jpg`.

- [ ] **Step 1 : attentes de fumée**

- `/fr/design`, `/en/design`, `/nl/design` : statut 200.
- `/fr/design` : `contains: ['https://epk.aubuscule.com/shale/', 'https://epk.aubuscule.com', '/img/eric.jpg', 'Parler de votre projet', 'rel="canonical" href="https://www.aubuscule.com/fr/design"', '"provider":{"@id":"https://www.aubuscule.com/#organization"}']`
- `/en/design` : `contains: ['<title>Visual identity, logo and website']`

- [ ] **Step 2 : build, start, smoke**

Attendu : FAIL (404).

- [ ] **Step 3 : créer la route et les composants**

Réutiliser les classes existantes (`.section`, `.card`, `.section-header`, `.eyebrow`). Dans `design.css`, seulement la mise en page des grilles.

- [ ] **Step 4 : `npm test`, build, start, smoke**

Attendu : PASS.

Captures `tmp/lot4-design-*.png` (ordinateur clair et sombre, 390 px). Vérifier dans le navigateur que le sélecteur de langue mène de `/nl/design` à `/en/design`.

- [ ] **Step 5 : commit**

```bash
git commit -am "feat(design): page Design, offres, réalisations, Éric"
```

### Task 4.3 : interrupteur Transversale

**Files:**
- Modify: `src/lib/site.ts`
- Modify: `src/app/[locale]/design/page.tsx`
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Produces : `export const SHOW_TRANSVERSALE = process.env.NEXT_PUBLIC_SHOW_TRANSVERSALE === '1'`.

- [ ] **Step 1 : attente de fumée par défaut**

`/fr/design` : `notContains: ['Transversale']`

- [ ] **Step 2 : passer la constante à `DesignWork`**

Passer `showTransversale={SHOW_TRANSVERSALE}`. La carte et toute mention de Transversale dans le JSON-LD sont absentes quand la valeur est `false`.

- [ ] **Step 3 : build par défaut, start, smoke**

Attendu : PASS (Transversale absent).

- [ ] **Step 4 : build avec la variable activée**

Run : `NEXT_PUBLIC_SHOW_TRANSVERSALE=1 npm run build && npm start`, puis `curl -s localhost:3000/fr/design | grep -c Transversale`

Attendu : `1` ou plus. Rebuilder ensuite sans la variable.

- [ ] **Step 5 : commit**

```bash
git commit -am "feat(design): Transversale derrière NEXT_PUBLIC_SHOW_TRANSVERSALE"
```

Note pour Boris : l'aperçu par PR est construit sans la variable. Pour voir Transversale dans un aperçu, il faut ajouter `NEXT_PUBLIC_SHOW_TRANSVERSALE: '1'` à l'étape de build de `pr-preview.yml`. Ce changement demande un jeton avec le droit `workflow`, donc Boris le fait lui-même. Sinon, on le montre en local.

### Task 4.4 : brancher `/design` partout et sitemap

**Files:**
- Modify: `src/components/shared/Nav.tsx` (`/agency` → `/design`, actif sur `/design`)
- Modify: `src/components/shared/Footer.tsx`
- Modify: `src/components/hub/HubHome.tsx` (pilier design → `/design`)
- Modify: `src/app/sitemap.ts` (ajouter `'/design'`)
- Modify: `test/sitemap.test.mjs` (liste attendue + `/design`, nombre de routes 11)
- Modify: `src/lib/sitemap-dates.json` (via stamp)
- Modify: `scripts/smoke-expectations.mjs`

- [ ] **Step 1 : attentes**

- `/fr`, `/fr/dev` : `contains: ['href="/fr/design"']` et `notContains: ['href="/fr/agency"']`
- `test/sitemap.test.mjs` : attend `/design`

- [ ] **Step 2 : `npm test` et smoke**

Attendu : FAIL.

- [ ] **Step 3 : changer les trois `href` et ajouter `/design` à `sitemapPaths`**

Puis lancer `npm run sitemap:stamp`.

- [ ] **Step 4 : `npm test`, `npm run sitemap:check`, build, start, smoke**

Attendu : PASS.

- [ ] **Step 5 : commit**

```bash
git commit -am "feat(nav): Design pointe vers /design, sitemap à jour"
```

### Task 4.5 : aperçu du lot 4

Mêmes étapes que la Task 1.7.

---

## Lot 5 : redirections et SEO

**Branche :** `refonte/lot-5-redirections`.

**Boris valide avant la production :**
- le tableau des redirections, testé dans l'aperçu ;
- la disparition de `/agency`, `/epk` et `/products` ;
- après la mise en ligne, que les règles Cloudflare des anciens sous-domaines visent des chemins encore valides (contrôle dans le tableau de bord Cloudflare, hors dépôt).

### Task 5.1 : redirections 301

**Files:**
- Modify: `next.config.ts` (`redirects()`)
- Modify: `scripts/smoke-expectations.mjs`

**Interfaces:**
- Produces : le tableau de la section 5 de la spec, à l'identique.

- [ ] **Step 1 : attentes de fumée**

Chacune avec `status: 308` (Next renvoie 308 pour `permanent: true`, accepter 301 ou 308) et la `location` exacte :

| Source | `location` |
|---|---|
| `/fr/agency`, `/en/agency`, `/nl/agency` | `/{l}/design` |
| `/fr/agency/x` | `/fr/design` |
| `/fr/epk`, `/en/epk`, `/nl/epk` | `/{l}/design` |
| `/agency`, `/epk` | `/fr/design` |
| `/fr/products`, `/en/products`, `/nl/products` | `/{l}/dev` |
| `/products` | `/fr/dev` |
| `/portfolio` | `/fr/dev` |
| `/nl/portfolio/x` | `/nl/dev` |
| `/realisations` | `/fr/dev` |
| `/en/realisations` | `/en/dev` |
| `/apps` | `/fr/dev` |
| `/nl/apps` | `/nl/dev` |
| `/nl/apps/autre` | `/nl/dev` |
| `/apps/remplate` | `/fr/products/remplate` |
| `/nl/apps/remplate/faq` | `/nl/products/remplate/faq` |
| `/en/apps/zones-tonales` | `/en/products/zones-tonales` |
| `/remplate` | `/fr/products/remplate` |
| `/shop` | `https://aubuscule.gumroad.com` |

Attentes 200 sans redirection :
- `/fr/products/remplate`
- `/en/products/zones-tonales`
- `/nl/products/remplate/templates`
- `/fr/products/remplate/faq`

Attente 404 : `/fr/products/inconnu`.

Ajouter une option `follow: true` au script : il suit la redirection et vérifie que l'arrivée est en 200, en une seule étape. L'appliquer aux sources de ce tableau.

- [ ] **Step 2 : build, start, smoke**

Attendu : FAIL sur les nouvelles redirections.

- [ ] **Step 3 : réécrire `redirects()`**

Suivre la spec. Ordre obligatoire :
1. les règles exactes (`/:locale(fr|en|nl)/products`, `/products`) avant `/products/:path*` ;
2. les règles `/:locale/apps/remplate…` et `/:locale/apps/zones-tonales…` avant `/:locale/apps/:path*`.

- [ ] **Step 4 : build, start, smoke**

Attendu : PASS (statut, `location` et arrivée en 200).

- [ ] **Step 5 : commit**

```bash
git commit -am "seo(redirects): /agency et /epk vers /design, /products vers /dev"
```

### Task 5.2 : retrait des anciennes pages

**Files:**
- Delete: `src/app/[locale]/agency/`, `src/app/[locale]/epk/`, `src/app/[locale]/products/page.tsx`
- Delete: `src/components/agency/`, `src/components/epk/`, `src/components/products/ProductsGallery.tsx`
- Modify: `src/i18n/messages/{fr,en,nl}.json`. Supprimer les namespaces `hero`, `services`, `team`, `contact`, `form`, `epk`, `products` et les clés `meta.agency*`, `nav.agency`, `nav.products`. Avant chaque suppression, lancer `grep -rn "<namespace>" src` pour confirmer que plus rien ne l'utilise.

- [ ] **Step 1 : supprimer les fichiers et les clés listés**

- [ ] **Step 2 : vérifier les références**

Run : `grep -rn "components/agency\|components/epk\|ProductsGallery\|useTranslations('services')\|useTranslations('team')" src`

Attendu : aucune ligne.

- [ ] **Step 3 : `npm test`, `npm run build`, start, smoke**

Attendu : PASS. Les attentes 308 de la Task 5.1 restent vertes, ce qui prouve que la redirection passe avant la route.

- [ ] **Step 4 : commit**

```bash
git commit -am "chore: retrait de /agency, /epk et /products"
```

### Task 5.3 : sitemap final

**Files:**
- Modify: `src/app/sitemap.ts`. `sitemapPaths` vaut :
  - `''`
  - `/dev`
  - `/design`
  - `/automation-ai`
  - `/products/remplate`
  - `/products/remplate/templates`
  - `/products/remplate/faq`
  - `/products/zones-tonales`
- Modify: `test/sitemap.test.mjs` (même liste, 8 routes)
- Modify: `src/lib/sitemap-dates.json`
- Modify: `scripts/smoke-expectations.mjs`

- [ ] **Step 1 : mettre à jour la liste attendue du test**

Lancer `npm test`. Attendu : FAIL.

- [ ] **Step 2 : modifier `sitemapPaths`**

Lancer `npm run sitemap:stamp`. Retirer de `sitemap-dates.json` les entrées `/agency`, `/epk` et `/products` si le stamp ne le fait pas.

- [ ] **Step 3 : vérifier le sitemap**

Run : `npm test && npm run sitemap:check`

Attendu : PASS.

Attente de fumée `/sitemap.xml` :
- `contains: ['/nl/design', 'hreflang="x-default"']`
- `notContains: ['/agency</loc>', '/epk</loc>', '/products</loc>']`

Compter les balises `<loc>` : `curl -s localhost:3000/sitemap.xml | grep -c "<loc>"` doit renvoyer `24`.

- [ ] **Step 4 : commit**

```bash
git commit -am "seo(sitemap): 8 chemins × 3 langues"
```

### Task 5.4 : contrôle final et aperçu du lot 5

- [ ] **Step 1 : vérifier les mots retirés**

Run : `grep -rn -i "studio audio" src/i18n/messages/*.json | grep -i "homeTitle\|siteDescription"`

Attendu : aucune ligne.

- [ ] **Step 2 : contrôler `/automation-ai`**

Run : `git diff main -- src/i18n/messages | grep -n '"forfaitIa' ; git diff main --stat -- src/components/forfait-ia`

Attendu : aucune modification du namespace ni des composants.

- [ ] **Step 3 : liens externes**

Relancer la boucle `curl` de la Task 3.4, en y ajoutant `https://epk.aubuscule.com/shale/` et `LINKEDIN_URL`. Attendu : 200 partout. LinkedIn peut renvoyer 999 aux robots : dans ce cas, vérifier à la main dans un navigateur.

- [ ] **Step 4 : aperçu**

Mêmes étapes que la Task 1.7. La fumée complète tourne contre `https://pr-<n>-aubuscule.workers.dev`.

- [ ] **Step 5 : contrôles après la mise en production**

Après la mise en production (OK de Boris) :
- lancer `npm run smoke -- https://www.aubuscule.com` ;
- soumettre `https://www.aubuscule.com/sitemap.xml` dans Google Search Console (action de Boris).

---

## Nombre de tâches par lot

| Lot | Tâches |
|---|---|
| 1. Socle et menu | 7 (1.1 à 1.7) |
| 2. Accueil | 4 (2.1 à 2.4) |
| 3. `/dev` | 4 (3.1 à 3.4) |
| 4. `/design` | 5 (4.1 à 4.5) |
| 5. Redirections et SEO | 4 (5.1 à 5.4) |
| **Total** | **24** |
