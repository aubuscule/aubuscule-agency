# Spec : refonte du site Aubuscule en trois piliers

Date : 19/12/2026. Point de départ : `docs/SITE-INVENTAIRE.md` (état au commit `93ddf8d`).
Statut : spec validée sur les décisions, à relire par Boris avant le lot 1.

## 1. But

Le site doit faire deux choses, avec le même poids :

1. **Convaincre** les visiteurs qui arrivent par la carte de visite ou par LinkedIn.
2. **Être trouvé** par des inconnus sur les moteurs de recherche.

Il présente trois piliers, comme la carte de visite : **Développement, Design, Automation**. Le Forfait IA (`/automation-ai`) est l'offre claire du pilier Automation. LinkedIn ne parle que d'automation, mais le site présente les trois piliers. Le site existe en trois langues : fr, en, nl.

## 2. Décisions (validées par Boris)

- **Approche A : trois pages piliers.** `/dev`, `/design` et `/automation-ai`.
- **Menu** : Développement · Design · Automation · Contact, plus le sélecteur de langue et le bouton de thème.
- **Contact** : un seul bouton, identique sur tout le site, libellé « Parler de votre projet ». Il ouvre la prise de rendez-vous `https://cal.com/aubuscule/quick-call` (constante `BOOKING_URL` de `src/lib/site.ts`).
- **Accueil** : le nom, une phrase, trois blocs de même taille. Le fond étoilé et la marque éclipse restent. La liste de produits disparaît.
- **`/automation-ai` ne change pas** : textes et tarifs restent tels quels.
- **Les applications et le studio audio-vidéo sont absorbés** dans `/dev` et `/design`. Il n'y a pas de page « Autres projets ».
- **`/agency` et `/epk` sont fusionnées dans `/design`. `/products` est fusionnée dans `/dev`.** Les pages Remplate (dont `/templates` et `/faq`) et Zones Tonales gardent leur adresse.
- **Transversale** fait partie de la refonte, mais rien n'est déployé sans le feu vert de Boris, et sans celui de Nola et Laurence pour ce projet (leur identité n'est pas encore choisie).
- **Couleur d'accent** : `src/styles/tokens.css` fait foi (violet `#3c296d` en clair, `#bb9af7` en sombre). `DESIGN.md`, qui indique encore `#44579c`, sera corrigé.
- **Voix** : tous les textes sont à la première personne du singulier (« je »).

## 3. Structure et pages

Toutes les routes restent sous `/{locale}/…` avec `fr`, `en` et `nl` (`localePrefix: 'always'`). Les noms de chemin sont les mêmes dans les trois langues.

| Route | Rôle après refonte | Changement |
|---|---|---|
| `/` | Accueil : nom, phrase, trois blocs vers les piliers | Refait |
| `/dev` | Pilier Développement | Refait |
| `/design` | Pilier Design | Nouvelle page |
| `/automation-ai` | Pilier Automation (Forfait IA) | Inchangée, désormais reliée par le menu |
| `/products/remplate`, `/templates`, `/faq` | Pages produit Remplate | Adresse et contenu conservés, reliées depuis `/dev` |
| `/products/zones-tonales` | Page produit Zones Tonales | Adresse et contenu conservés, reliée depuis `/dev` |
| `/agency`, `/epk`, `/products` | Retirées | Redirection 301 (section 5) |
| `/products/[slug]` | Coquille qui renvoie une 404 | Conservée telle quelle |
| `/blog`, `/blog/[slug]` | Brouillons | Les deux en noindex |

**Menu** (`src/components/shared/Nav.tsx`) :

- Liens dans l'ordre : Développement (`/dev`), Design (`/design`), Automation (`/automation-ai`), puis le bouton Contact. Le logo ramène à l'accueil.
- Le lien Développement reste actif sur `/dev` et sur `/products/*`, pour que les pages produit soient rattachées au pilier.
- Sur mobile, la barre d'onglets compte quatre entrées (les trois piliers et Contact), chacune avec son icône. Contact y ouvre cal.com comme sur ordinateur.
- Le menu s'affiche aussi sur l'accueil, pour que le bouton Contact soit le même partout. Aujourd'hui, l'accueil le masque.

**Pied de page** (`Footer.tsx`) :

- La colonne Naviguer reprend les trois piliers.
- La colonne Contact garde `contact@aubuscule.com` et le bouton « Parler de votre projet ».
- Elle garde aussi Instagram `@aubuscule_agency` (`https://www.instagram.com/aubuscule_agency/`) et ajoute un lien LinkedIn vers le profil de Boris. L'URL probable est `https://www.linkedin.com/in/borisrorsvort/` (trouvée dans les notes de Boris) : Boris la confirme avant la mise en production du lot 1. Elle est stockée dans la constante `LINKEDIN_URL` de `src/lib/site.ts`.
- La ligne « Musiciens · Plasticiens · Artistes » disparaît.
- Le pied de page s'affiche aussi sur l'accueil.

**Composants** :

- Un composant partagé `ContactButton` (dans `src/components/shared/`) sert au menu, au pied de page et aux appels à l'action des pages.
- Les formulaires mailto (`agency/ContactForm.tsx`, `dev/DevContactForm.tsx`) sont remplacés par ce bouton.

## 4. Contenu par page

Chaque texte nouveau ou modifié existe en fr, en et nl. Les textes ci-dessous fixent le sens. La formulation finale passe par les étapes de la section 7.

### Accueil

- **Nom** : H1 « Aubuscule ».
- **Phrase** : une seule, qui nomme les trois piliers (sens : « Je développe des logiciels, je dessine des identités et j'automatise l'admin des équipes »).
- **Trois blocs de même taille**, chacun relié à sa page pilier :
  - **Développement** : logiciels et applications sur mesure.
  - **Design** : identité, logo, site, audio-vidéo.
  - **Automation** : l'admin de l'équipe, au forfait.
- **Fond et marque** : le champ d'étoiles (`Starfield`) et la marque éclipse sont conservés.
- **Retiré** : les cartes Agence, Produits et Ingénierie, et toute liste de produits.

### `/dev` : Développement

1. **Ouverture** : je développe des logiciels et des applications sur mesure (Windows, macOS, Linux, web) et des passerelles de données. Cette partie reprend `dev.hero` en le réécrivant au « je ».
2. **Façon de travailler** : un besoin, une solution, les clés remises. Cette partie reprend l'accroche actuelle du pied de page, ainsi que `dev.process` et `dev.principles`.
3. **Réalisations**, chacune avec son lien :
   - **Remplate** → `/products/remplate`
   - **Aubuscores** → `https://aubuscule.gumroad.com/l/aubuscores`
   - **Detour** → `https://detour.aubuscule.com`
   - **E-Ink Planner** : lien à définir (question ouverte 1). Le lien actuel est `#contact`.
   - **Zones Tonales** → `/products/zones-tonales`
4. **Appel à l'action** : le bouton Contact.

Les fiches réutilisent `dev.showcase.items` (num, type, résumé, tags). La fiche « Aubuscule EPKs » quitte `/dev` et passe dans `/design`. La fiche « Harmony Composition Tables » est fusionnée dans la fiche Zones Tonales. La clé i18n `tourPlanner` est renommée `detour`.

### `/design` : Design

1. **Ouverture** : je conçois l'identité, le site et les contenus audio-vidéo.
2. **Trois offres** :
   - **Identité et logo.**
   - **Site** : comprend le site d'une page, repris de `/epk`.
   - **Audio-vidéo avec les EPKs** : reprend les catégories audio et vidéo de `services` et l'offre EPK de `/epk`.
3. **Réalisations** :
   - le branding Aubuscule (marque éclipse, tokens) ;
   - le travail récent pour Transversale, derrière un interrupteur (section 8) ;
   - un EPK, celui de Shale (`https://epk.aubuscule.com/shale/`) ;
   - le lien vers `https://epk.aubuscule.com`.
4. **Témoignages** : les témoignages existants de `/agency`, avec leurs photos dans `public/img/`.
5. **Collaborateur** : Éric est cité comme collaborateur sur l'audio-vidéo (enregistrement, mix et master, vidéo, clip), avec sa photo `/img/eric.jpg` et un texte court repris de `team.members.eric`. Le texte de la page reste au « je » ; Éric est présenté à la troisième personne (« je travaille avec Éric… »).
6. **Appel à l'action** : le bouton Contact.

Les catégories « admin » de `/agency` (distribution, droits, fiche technique) ne sont pas reprises telles quelles. Leur partie automatisation relève de `/automation-ai`.

### `/automation-ai` : Automation

Aucun changement de texte ni de tarif. Seuls changent le menu, le pied de page et le bouton Contact partagés autour de la page.

## 5. Redirections 301

Toutes les redirections sont définies dans `next.config.ts` (`permanent: true`), où les redirections existantes sont re-ciblées. Dans le tableau, `:locale` vaut `fr`, `en` ou `nl`. Une adresse sans locale part vers `fr`, comme aujourd'hui.

| Source | Destination | Origine |
|---|---|---|
| `/:locale/agency` | `/:locale/design` | Nouvelle |
| `/:locale/agency/:path*` | `/:locale/design` | Nouvelle |
| `/:locale/epk` | `/:locale/design` | Nouvelle |
| `/agency`, `/epk` | `/fr/design` | Nouvelle |
| `/:locale/products` (exacte) | `/:locale/dev` | Nouvelle |
| `/products` (exacte) | `/fr/dev` | Re-ciblée (était `/fr/products`) |
| `/products/:path*` | `/fr/products/:path*` | Conservée (Remplate, Zones Tonales) |
| `/remplate`, `/remplate/:path*` | `/fr/products/remplate…` | Conservée |
| `/zones-tonales`, `/zones-tonales/:path*` | `/fr/products/zones-tonales…` | Conservée |
| `/:locale/remplate…`, `/:locale/zones-tonales…` | `/:locale/products/…` | Conservée |
| `/portfolio`, `/portfolio/:path*` | `/fr/dev` | Re-ciblée (était `/fr/products…`) |
| `/:locale/portfolio`, `/:locale/portfolio/:path*` | `/:locale/dev` | Re-ciblée |
| `/realisations`, `/realisations/:path*` | `/fr/dev` | Re-ciblée |
| `/:locale/realisations`, `/:locale/realisations/:path*` | `/:locale/dev` | Re-ciblée |
| `/apps` | `/fr/dev` | Re-ciblée |
| `/apps/remplate`, `/apps/remplate/templates`, `/apps/remplate/faq` | `/fr/products/remplate…` | Conservée |
| `/apps/zones-tonales` | `/fr/products/zones-tonales` | Conservée |
| `/:locale/apps` | `/:locale/dev` | Re-ciblée |
| `/:locale/apps/remplate…`, `/:locale/apps/zones-tonales…` | `/:locale/products/…` | Conservée (à écrire explicitement à la place de `/:locale/apps/:path*`) |
| `/:locale/apps/:path*` (autre) | `/:locale/dev` | Re-ciblée |
| `/shop` | `https://aubuscule.gumroad.com` | Conservée |
| `/` | `/fr` | Conservée |

Liste développée des adresses indexées qui changent (9 URL) :

- `/fr/agency`, `/en/agency`, `/nl/agency` → `/fr/design`, `/en/design`, `/nl/design`
- `/fr/epk`, `/en/epk`, `/nl/epk` → `/fr/design`, `/en/design`, `/nl/design`
- `/fr/products`, `/en/products`, `/nl/products` → `/fr/dev`, `/en/dev`, `/nl/dev`

L'ordre des règles compte : la règle exacte `/:locale/products` vient avant tout motif `/:locale/products/:path*`, pour que les pages Remplate et Zones Tonales ne soient pas redirigées. Les sous-domaines déjà redirigés par Cloudflare (hors dépôt) ne visent que des chemins conservés ou couverts par ce tableau. À vérifier au lot 5.

## 6. Référencement

- **Titres et descriptions** : un titre et une description par pilier, en fr, en et nl. Les mots que les gens tapent dans les moteurs de recherche doivent y figurer. Brouillons à affiner (section 7) :

  | Page | fr | en | nl |
  |---|---|---|---|
  | `/dev` titre | Logiciel sur mesure et applications | Custom software and apps | Software op maat en apps |
  | `/dev` description | Je développe des logiciels et des applications sur mesure pour Windows, macOS, Linux et le web. Un besoin, une solution, les clés remises. | Je → I, même sens | Je → ik, même sens |
  | `/design` titre | Identité visuelle, logo et site web | Visual identity, logo and website | Visuele identiteit, logo en website |
  | `/design` description | Identité visuelle, logo, site d'une page et EPK, vidéo et audio : je conçois l'image de votre projet. | même sens | même sens |
  | `/automation-ai` | Titre et description actuels conservés (« Automatisation IA de l'admin pour PME de service ») | conservés | conservés |

- **Accueil** :
  - une seule description de marque qui nomme les trois piliers (logiciel sur mesure, identité visuelle, automatisation IA) ;
  - « studio audio/vidéo » n'apparaît plus dans `meta.homeTitle` ni dans `meta.siteDescription` ;
  - les clés `meta.agency*` sont supprimées.
- **Sitemap** (`src/app/sitemap.ts`) :
  - liste des chemins : `''`, `/dev`, `/design`, `/automation-ai`, `/products/remplate`, `/products/remplate/templates`, `/products/remplate/faq`, `/products/zones-tonales` ;
  - `/agency`, `/epk` et `/products` en sont retirés ;
  - lancer `npm run sitemap:stamp` puis `npm run sitemap:check`.
- **hreflang et canonique** : chaque page pilier déclare `canonical` et `languages` (fr, en, nl, `x-default` vers fr), sur le modèle des layouts actuels.
- **JSON-LD** :
  - accueil : `WebSite` et `Organization` (Aubuscule, avec Boris Rorsvort en `founder`) ;
  - `/dev` et `/design` : un `ProfessionalService` chacun, dont le `provider` renvoie à l'Organization ;
  - le JSON-LD `Organization` de `/agency` (2 employés, Boris et Éric) part avec la page ; sur `/design`, Éric figure comme `Person` dans un champ `employee` ou `contributor` du `ProfessionalService` ;
  - le `ProfessionalService` de `/dev` est réécrit, avec le nom « Développement sur mesure ».
- **Brouillons de blog** : `/blog/[slug]` passe en `robots: { index: false }`, comme `/blog`.
- **Liens internes** : `/automation-ai` et le contenu repris de `/epk` deviennent accessibles depuis le menu ou depuis `/design`. Il ne reste aucune page indexable sans lien interne.

## 7. Aspect et garde-fous de rédaction

- **Langage visuel conservé** : Space Grotesk et JetBrains Mono, coins nets (2 px pour les boutons, 3 px pour les cartes), ombre au plus `0 1px 3px rgba(0,0,0,.07)`, thème clair et sombre via `data-theme`, accent pris dans `tokens.css`.
- **Exceptions à DESIGN.md** : le dégradé animé de la marque sur l'accueil et le fond étoilé restent les deux seules exceptions à la règle « pas de dégradé ». `DESIGN.md` les mentionne comme telles.
- **Pas de nouveau token.** Les pages `/design` et `/dev` réutilisent les classes et tokens existants.
- **Rédaction** : chaque texte touché, dans les trois langues, passe dans cet ordre :
  1. le skill `antialgorithm` ;
  2. le skill `typography` (espaces insécables françaises, guillemets selon la langue) ;
  3. un contrôle de la voix « je ».

## 8. Transversale

- Le bloc Transversale de `/design` est codé et visible en préproduction et en local.
- En production, il est masqué par un interrupteur dans le code (une constante dans `src/lib/site.ts`, désactivée par défaut). Il n'apparaît ni dans la page, ni dans le JSON-LD, ni dans les images.
- Pour l'activer, il faut deux accords : celui de Boris, puis celui de Nola et Laurence, qui valident le contenu une fois leur identité choisie.

## 9. Risques

- **Perte de trafic produit** : les recherches sur Remplate (« modèles reMarkable gratuits », IP reMarkable) et les ventes Gumroad passent par des pages qui ne bougent pas. Il faut vérifier au lot 5 qu'aucune règle de redirection ne les capture (section 5).
- **Liens d'achat cassés** : tous les liens Gumroad et Remplate sont contrôlés (statut 200) avant la mise en ligne.
- **Textes oubliés dans une langue** : à chaque lot, une clé ajoutée ou modifiée en fr l'est aussi en en et nl. Le même jeu de clés dans les trois JSON est vérifié par un script ou par un `jq` comparatif.
- **Contenus à ne pas perdre** : témoignages et photos, présentation d'Éric, fiches de réalisations, exemple Shale, preuve AF Booking (Fabrice Alleman) de `/automation-ai`, liens `epk.aubuscule.com` et `detour.aubuscule.com`.
- **Transversale publié trop tôt** : couvert par l'interrupteur de la section 8.
- **Phase intermédiaire** : entre deux lots, le menu ne doit jamais pointer vers une page absente (voir le découpage).

## 10. Critères de réussite

1. Le menu affiche Développement · Design · Automation · Contact dans les trois langues, sur ordinateur et sur mobile, y compris sur l'accueil.
2. Le bouton « Parler de votre projet » ouvre `https://cal.com/aubuscule/quick-call` partout où il apparaît.
3. L'accueil montre le nom, une phrase et trois blocs de même taille, sans liste de produits. Les mots « studio audio/vidéo » n'y apparaissent plus, ni dans le titre ni dans la description.
4. `/automation-ai` est identique au texte près à la version actuelle.
5. Les 9 URL retirées répondent par un 301 vers la bonne page pilier. Les pages Remplate et Zones Tonales répondent par un 200 à leur adresse actuelle. Chaque redirection héritée aboutit à un 200 en une seule étape.
6. `sitemap.xml` liste 8 chemins × 3 langues, avec hreflang, et `npm run sitemap:check` passe.
7. `/blog/[slug]` renvoie `noindex`.
8. Chaque page pilier a un titre, une description et une canonique propres dans les trois langues.
9. Le bloc Transversale est absent du build de production tant que l'interrupteur est désactivé.
10. `DESIGN.md` indique l'accent de `tokens.css`. `CLAUDE.md` décrit l'architecture réelle : routes `[locale]`, next-intl, dossiers de composants, `src/styles/`, Cloudflare.
11. Un aperçu (préproduction ou `npm run preview`) a été montré à Boris et validé avant la mise en production.

## 11. Découpage en lots

Chaque lot fait l'objet de sa propre PR, avec captures d'écran dans la description, et peut être mis en ligne seul après l'OK de Boris.

1. **Socle et menu.**
   - `ContactButton`, menu et pied de page à trois piliers, affichés aussi sur l'accueil.
   - Tant que le lot 4 n'est pas livré, l'entrée Design pointe vers `/agency`.
   - Correction de `DESIGN.md` (accent) et réécriture de `CLAUDE.md`.
   - `/blog/[slug]` en noindex.
2. **Accueil.** Phrase, trois blocs, titre et description de marque dans les trois langues, JSON-LD de l'accueil. Tant que le lot 4 n'est pas livré, le bloc Design pointe vers `/agency`.
3. **`/dev`.**
   - Réécriture au « je », façon de travailler, réalisations avec liens, titre, description et JSON-LD.
   - `/products` reste en ligne jusqu'au lot 5, mais n'est plus relié par le menu.
4. **`/design`.**
   - Nouvelle page : trois offres, réalisations, témoignages, Transversale derrière l'interrupteur.
   - Le menu et le bloc d'accueil passent de `/agency` à `/design`.
5. **Redirections et SEO.**
   - Redirections de la section 5, puis retrait des pages `/agency`, `/epk` et `/products` et de leurs composants devenus inutiles.
   - Mise à jour de la liste du sitemap, `sitemap:stamp`, et contrôle des 301 et des 200 en fr, en et nl.

## 12. Questions ouvertes

1. **E-Ink Planner** : quel lien sur la fiche ? Il n'existe pas d'adresse publique aujourd'hui (le lien actuel est `#contact`). Faut-il le remplacer par le bouton Contact, ou faut-il une page dédiée ?
2. **Transversale** : quels visuels et quel texte, et quand l'identité sera-t-elle choisie par Nola et Laurence ?
3. **Branding Aubuscule** : quelles images montrer (marque éclipse, carte de visite, tokens) ? Les fichiers existent-ils déjà ?
4. **Image de partage** : faut-il une image Open Graph par pilier, ou garder l'unique `/img/og-image.png` ?
