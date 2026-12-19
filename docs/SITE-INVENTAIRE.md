# Inventaire du site Aubuscule (avant refonte)

État du dépôt au commit `93ddf8d` (19/12/2026). Lecture seule, constats uniquement.

## 1. Pages et routes

Toutes les routes existent en `fr`, `en` et `nl`, sous `/{locale}/…` (préfixe obligatoire, `/` redirige en 301 vers `/fr`). Le contenu vient de `src/i18n/messages/{fr,en,nl}.json`.

| Route | Ce qu'elle dit |
|---|---|
| `/` (hub) | Accueil « Aubuscule » : une phrase (sites, apps, automatisation, studio audio/vidéo) et 3 cartes vers Agence, Produits, Ingénierie. |
| `/agency` | Services aux artistes (« Concentrez-vous sur votre art ») : 4 domaines digital, audio, vidéo, admin, équipe (Boris + Éric), témoignages, formulaire mailto. |
| `/products` | Galerie « Nos produits » : Remplate, Zones Tonales, Aubuscores (Gumroad). Prix fixe, sans abonnement. |
| `/products/remplate` (+ `/templates`, `/faq`) | App Mac pour modèles reMarkable (15 €), modèles PNG gratuits, FAQ de connexion. |
| `/products/zones-tonales` | PDF d'harmonie musicale. |
| `/products/[slug]` | Coquille dynamique : renvoie toujours une 404. |
| `/dev` | « Ingénierie & Dev » : logiciels sur mesure Windows/macOS/Linux, outils web, automatisations. Galerie de réalisations, process, principes, contact. |
| `/epk` | Offre unique « site d'une page + EPK pour musiciens », exemple Shale (`epk.aubuscule.com/shale/`). |
| `/automation-ai` | Forfait IA : automatisation de l'admin pour PME de service de 20 à 200 personnes, en Belgique francophone, signé Boris Rorsvort. |
| `/blog`, `/blog/[slug]` | Brouillons « à venir (Epic 8) ». `/blog` est en noindex. `/blog/[slug]` accepte n'importe quel slug, avec une canonique et sans noindex. |

`/epk` et `/automation-ai` n'apparaissent ni dans le menu, ni dans le pied de page, ni sur l'accueil : on n'y arrive que par le sitemap ou par un lien direct.

## 2. Menu, pied de page, accueil

- **Menu** (`src/components/shared/Nav.tsx`, client) : Accueil · Agence · Produits · Ingénierie & Dev (en : Home · Agency · Products · Engineering & Dev ; nl : Home · Bureau · Producten · Engineering & Dev). Il propose aussi un sélecteur de langue et un bouton de thème clair/sombre. Sur mobile, il devient une barre d'onglets avec icônes. Il est masqué sur l'accueil.
- **Pied de page** (`Footer.tsx`) : logo et accroche « On ne livre pas des projets. On éclaire un besoin, on construit une solution, on transmet les clés. » Colonne Naviguer (les 4 mêmes liens), colonne Contact (`contact@aubuscule.com`, lien de réservation `cal.com/aubuscule/quick-call`, Instagram `@aubuscule_agency`). Ligne du bas : « © 2026 Aubuscule · Musiciens · Plasticiens · Artistes ». Il est masqué sur l'accueil.
- **Accueil** (`HubHome.tsx`) : champ d'étoiles animé et marque éclipse en dégradé animé (le dégradé est une exception aux règles de DESIGN.md), un H1 « Aubuscule », puis le sous-titre : « On crée des sites web, des apps sur mesure et des automatisations, et on tient un studio audio/vidéo complet… ». Trois cartes :
  - Agence, « Services aux artistes »
  - Produits, « Logiciels »
  - Ingénierie, « Sur-mesure & Automatisation »

## 3. Anciennes offres (apps, studio, Detour…)

- **Studio audio/vidéo** : on le trouve dans `meta.homeTitle` (« Sites web, Apps sur mesure & Studio Audio/Vidéo »), dans `meta.siteDescription` et dans `home.subtitle`. Sur `/agency`, les catégories audio (mix/mastering, production « radio », journée studio multipiste, création musicale, setup scénique) et vidéo (montage RS, clip, captation live) en parlent aussi.
- **Applications** : la page `/products` et ses sous-pages Remplate et Zones Tonales, la carte Aubuscores et la carte d'accueil « Logiciels ».
- **Galerie de `/dev`** (`dev.showcase.items`) : Aubuscores (Gumroad), Remplate, **Detour** (`detour.aubuscule.com`, clé i18n `tourPlanner`), E-Ink Planner (lien `#contact`), Aubuscule EPKs (`epk.aubuscule.com`), Harmony Composition Tables (lien vers `/products/zones-tonales`).
- **Offre artistes** : tout `/agency` (méta « Artisans numériques pour artistes », admin, droits, distribution) et `/epk`.

## 4. Référencement actuel

- **Titres** : le gabarit est `%s — Aubuscule`. `/automation-ai` et l'accueil utilisent un titre absolu. Les titres en français :
  - accueil : « Aubuscule, Sites web, Apps sur mesure & Studio Audio/Vidéo »
  - `/agency` : « Aubuscule, Artisans numériques pour artistes »
  - `/dev` : « Logiciels sur mesure & Automatisation »
  - `/epk` : « Site d'une page + EPK pour musiciens »
  - `/automation-ai` : « Automatisation IA de l'admin pour PME de service · Aubuscule »
  - `/products` : « Produits », avec la description générique du site
- **Sitemap** (`src/app/sitemap.ts`) : 10 chemins × 3 langues, soit 30 URL. Chaque URL porte ses alternates hreflang fr/en/nl et `x-default` vers `/fr`. Le `lastmod` vient de `src/lib/sitemap-dates.json`, mis à jour par `npm run sitemap:stamp`. Le blog n'y figure pas.
- **hreflang et canonique** : chaque layout ou page déclare `alternates.canonical` et `languages` à la main, `x-default` vers fr.
- **Open Graph** : fr_BE, nl_BE et en_US. Une seule image, `/img/og-image.png`.
- **Données structurées (JSON-LD)** : `WebSite` sur l'accueil, `Organization` sur `/agency` (adresse, 2 employés, Boris et Éric), `ProfessionalService` sur `/dev`.
- **`robots.ts`** : tout est autorisé, le fichier pointe vers `sitemap.xml`. La balise meta AdSense est présente dans le layout de langue.

## 5. Points techniques

- Next.js 16 (App Router, TS), React 19, `next-intl` 4. Déploiement SSR sur Cloudflare Workers via `@opennextjs/cloudflare`. Images non optimisées. La CSP stricte est définie dans `next.config.ts`.
- **i18n** : `src/i18n/` contient `config.ts` (locales et fr par défaut), `routing.ts` (`localePrefix: 'always'`), le middleware next-intl et un JSON par langue. Les namespaces de premier niveau : contact, dev, epk, footer, forfaitIa, form, hero, home, meta, nav, products, remplate, services, team, testimonials, zonesTonales.
- **Composants partagés** (`src/components/shared/`) : Nav, Footer, Logo, Mark (éclipse SVG), Select, ThemeProvider, ThemeToggle. Chaque section a son dossier et sa propre CSS : `agency/`, `dev/`, `epk/`, `forfait-ia/`, `hub/`, `products/`.
- **Styles** : `src/styles/` contient tokens, reset, shared, nav, footer et responsive, importés par `globals.css`. Le thème sombre passe par `data-theme`. Les tokens sont documentés dans `DESIGN.md` : fond `#e8e6e0`, encre `#141414`, accent `#44579c`, Space Grotesk et JetBrains Mono, rayons 2/3 px, ombre max `0 1px 3px`.
- **Tâches liées au sitemap** : `scripts/sitemap-routes.mjs` et `sitemap-stamp.mjs` dérivent les entrées de chaque route. Après toute modification de contenu, il faut lancer `npm run sitemap:stamp`.
- **Note** : `CLAUDE.md` décrit une architecture ancienne (page unique, composants à la racine de `components/`) qui ne correspond plus au code.

## 6. Risques

- **URL indexées à rediriger en 301** si elles disparaissent ou changent : `/{fr,en,nl}/agency`, `/products`, `/products/remplate` (+ `/templates`, `/faq`), `/products/zones-tonales`, `/dev`, `/epk`, `/automation-ai`.
- **Redirections déjà en place** (`next.config.ts`), à conserver ou à re-cibler : `/shop` vers Gumroad, `/remplate`, `/zones-tonales`, `/products`, `/portfolio`, `/realisations`, `/apps` (avec et sans locale). Toutes visent `/products/…`. Les anciens sous-domaines redirigent en 301 via des règles Cloudflare, hors dépôt (voir TODO.md, Epic 2).
- **Pages produit qui vivent de leur trafic propre** : Remplate est vendue 15 € et ses pages modèles et FAQ répondent à des recherches précises (« modèles reMarkable gratuits », IP reMarkable). Zones Tonales et Aubuscores ont des liens d'achat Gumroad. Les retirer sans redirection fait perdre ces ventes et ce trafic.
- **Contenus à ne pas perdre** :
  - les témoignages et l'équipe de `/agency` (photos dans `public/img/`)
  - les fiches de réalisations de `/dev` (stack, liens Detour, EPKs, Gumroad)
  - l'exemple Shale de `/epk`
  - la preuve « AF Booking (Fabrice Alleman) » du Forfait IA
  - les liens externes `epk.aubuscule.com` et `detour.aubuscule.com`
- **Cohérence des trois langues** : chaque texte touché doit l'être dans les trois JSON. Les titres, descriptions et la phrase d'accueil citent encore le « studio audio/vidéo » dans les trois langues.
- **Pages orphelines et brouillons** :
  - `/epk` et `/automation-ai` sont indexables mais sans lien interne.
  - `/blog/[slug]` sert n'importe quel slug en 200, avec une canonique et sans noindex. Le risque est de faire indexer des pages vides.
  - `/products/[slug]` renvoie toujours une 404.
