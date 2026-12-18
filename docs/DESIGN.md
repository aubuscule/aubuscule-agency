# Design System

Périmètre : la page Forfait IA (`/fr/forfait-ia`). Le système du site reste celui de `DESIGN.md` à la racine du dépôt (polices, accent, rayons, ombres) : cette page s'y plie et n'ajoute aucun jeton. Phases 4 à 7 du skill `create-website`. Chaque choix ci-dessous est une recommandation appliquée dans le code, en attente de la validation de Boris (voir CREATE-WEBSITE-PLAN.md, Key Decisions).

## Design Direction

Phase 4, skill `top-design`.

- **Essence** : sobre.
- **Tension visuelle** : le bruit de la ressaisie (la même ligne tapée cinq fois) contre le calme d'une info saisie une fois.
- **Moment signature** : la « chaîne de ressaisie ». Une carte montre la même info (« 12 mars · 180 invités · Namur ») dans cinq outils : Mail, Tableur, Devis, Planning, Facture. Dans l'en-tête, les lignes arrivent l'une après l'autre (90 ms d'écart, courbe `cubic-bezier(0.16, 1, 0.3, 1)`), chacune avec un curseur qui clignote, comme si quelqu'un la retapait. Légende : « Une seule info, cinq saisies. » Plus bas, dans « Ce qui change », la même carte revient : la ligne Mail est tapée, les quatre autres sont grisées avec l'étiquette « rempli tout seul ». Légende : « Une seule info, une seule saisie. » C'est l'accroche de la phase 3 mise en image, sans chiffre de gain.
- **Deuxième moment** : « 1 426 » en JetBrains Mono, à 148 px sur grand écran, dans la couleur d'accent : la seule preuve chiffrée, à l'échelle d'un titre.
- **Couleurs** : celles du site (`--accent`, `--ink`, `--bg`, thème clair et sombre). Aucune couleur nouvelle, aucun dégradé (règles du dépôt).
- **Curseur** : natif. **Défilement** : natif (pas de bibliothèque de défilement doux : une page de vente légère, rien à gagner).
- **Mouvement** : seulement `opacity` et `transform`, seulement dans la chaîne de l'en-tête ; coupé si `prefers-reduced-motion`. La chaîne du bas est statique (une animation de chargement y jouerait hors de l'écran).

Score `top-design` (sur 10) :

| Catégorie | Poids | Score | Pourquoi |
|---|---|---|---|
| Typographie | 25 % | 6 | Polices imposées par le site ; rapport titre/corps d'environ 3:1, 9:1 seulement pour « 1 426 ». |
| Composition | 25 % | 7 | En-tête asymétrique (1.15fr / 0.85fr), alternance de sections denses et aérées, une seule colonne sur mobile. |
| Mouvement | 20 % | 6 | Une seule séquence, courbe sur mesure, qui raconte l'idée de la page. |
| Couleur | 15 % | 6 | Palette du site, cohérente, pas inventée pour la page. |
| Détails | 15 % | 7 | Focus visibles, sélection à l'accent, chevron dessiné, mouvement réduit respecté. |
| **Total** | | **6,4** | Pour monter : une police d'affichage à part (interdit par les règles du site) ou une couleur propre à l'offre (à décider avec la refonte du site). |

## Typography

Phase 5, skill `web-typography`.

- **Familles** : Space Grotesk (titres, corps, interface) et JetBrains Mono (étiquettes, la chaîne, « 1 426 »), les deux seules permises. Chargées par `next/font/google`, auto-hébergées, `display: swap`, déjà chargées par tout le site : **zéro octet ajouté** par la page.
- **Échelle** : titre `clamp(34px, 4.6vw, 54px)`, sections `clamp(26px, 3.2vw, 38px)`, chapeau 17 px, corps 16,5 px, textes de cartes 15 px, étiquettes mono 10,5 à 12 px, chiffre `clamp(72px, 11vw, 148px)`.
- **Mesure** : 62ch pour le corps, 54ch pour le chapeau, 22ch pour les titres de section larges ; `text-wrap: balance` sur les titres.
- **Interlignage** : 1,06 (titre), 1,1 (sections), 1,6 à 1,65 (corps).
- **Typographie française** : espace fine insécable dans « 1 426 », espaces avant « : » et « ? » comme dans les textes validés.

## Tokens

Phase 6, skill `refactoring-ui`. Aucun jeton nouveau : la page utilise ceux de `src/styles/tokens.css`.

- **Espacement** : l'échelle `--sp-*` du site (4 à 96 px). Entre sections 72 px (56 px sur mobile), entre groupes 40 à 56 px, dans un groupe 12 à 24 px : l'espace entre groupes reste plus grand que l'espace dedans.
- **Couleurs** : `--ink` (titres, texte fort), `--ink-soft` (corps, étiquettes de formulaire), `--ink-mute` (étiquettes mono), `--accent` (bouton, chiffre, puces, étiquette « rempli tout seul »).
- **Ombre** : une seule, celle des cartes (`0 1px 3px rgba(0,0,0,.07)`). Le reste est séparé par des filets.
- **Hiérarchie** : taille, graisse et couleur combinées seulement pour le titre ; ailleurs un levier à la fois.

## Components

| Component | Decision | Status |
|---|---|---|
| Bouton principal | `.btn-primary` du site, même libellé partout : « Parlons 45 minutes de votre admin » (en-tête, plan) puis « Envoyer ma demande d'appel » (formulaire). Une seule action principale par section, pas de bouton secondaire. | fait |
| Lien cal.com | Absent de la page (règle 8D : jamais un lien d'agenda seul à un entrant). | fait |
| Chaîne de ressaisie | Composant `RetypeChain` (serveur), variante `after`. | fait |
| Formulaire | `CallRequestForm` : 4 champs requis, 1 facultatif, `select` natif (accessible au clavier), compose un mail vers contact@aubuscule.com comme le formulaire de l'agence. Après envoi : état de confirmation avec l'adresse en secours. | fait |
| Preuves | Le chiffre seul en grand, puis trois colonnes à filet noir. | fait |
| Questions | Liste de définitions en trois colonnes, pas d'accordéon (trois questions, rien à cacher). | fait |
| Navigation | La barre du site reste (chrome partagé). Une barre réduite pour cette page est proposée en audit, pas faite. | à décider |

## UX Audit Findings

Phase 7, skill `ux-heuristics`. Test du tronc (arrivée à froid sur la page) : le logo dit le site, l'étiquette « Forfait IA · Boris Rorsvort » et le titre disent la page, le bouton dit quoi faire. Réussi.

| Issue | Heuristic | Severity (0-4) | Fix | Status |
|---|---|---|---|---|
| Le formulaire ouvre la messagerie : sans logiciel de mail, rien ne part | Visibilité de l'état, récupération d'erreur | 3 | Adresse visible à côté du formulaire et dans la confirmation | corrigé |
| La valeur de la chaîne était coupée sur mobile (« Nam… ») | Esthétique, lisibilité | 2 | Colonnes et taille réduites sous 480 px | corrigé |
| Étiquettes mono trop pâles en mode sombre | Lisibilité, accessibilité | 2 | `--ink-soft` pour les étiquettes de champ et d'outil | corrigé |
| Le pied de page du site parle au « nous » (« On ne livre pas des projets… ») | Cohérence | 2 | Chrome partagé, hors mission : à reprendre avec la simplification du site | reporté |
| La barre de navigation mène au studio et aux produits, loin du seul geste de la page | Focus, minimalisme | 2 | Barre réduite (logo seul) pour cette page | à décider par Boris |
| Champs requis signalés seulement par le navigateur | Prévention des erreurs | 1 | Validation native et filet à l'accent sur `:user-invalid` | corrigé |
| La barre d'onglets mobile du site couvre le bas de l'écran | Cohérence | 1 | Comportement de tout le site | reporté |

## Microinteraction Inventory

| Interaction | Trigger/Rules/Feedback/Loops | Fix | Status |
|---|---|---|---|
| Chaîne de l'en-tête | Au chargement ; lignes décalées de 90 ms ; curseur qui clignote deux fois ; une seule fois | Coupée si mouvement réduit | fait |
| Envoi du formulaire | Clic ; champs requis vérifiés ; la carte devient une confirmation | Adresse de secours affichée | fait |
