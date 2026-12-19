# Design System

Périmètre : la page Forfait IA (`/fr/forfait-ia`). Toutes les sections décrivent la refonte du 18/12.

## Design Direction

Refonte du 18/12/2026 (skills `antialgorithm` puis `design-taste-frontend`). La version du 16/12 (en-tête texte et carte « chaîne de ressaisie », cartes, FAQ) est retirée : Boris la trouvait mal faite, et c'était le gabarit par défaut d'une page de vente.

**Le choix par défaut, écarté :** un en-tête texte à gauche et une illustration abstraite à droite, trois ou six cartes en grille, une FAQ en accordéon, un formulaire ; ou l'« IA » en fond sombre avec halo. N'importe quelle agence IA pourrait signer cette page.

**Charte Aubuscule (revue le 19/12, retour de Boris).** La page reprend la charte du reste d'aubuscule.com telle qu'elle est codée dans `src/styles/tokens.css` et `shared.css` : fond `#e1e2e7`, encre violet ardoise `#3f3366`, titres en `--heading-ink` `#593c9d`, accent violet `#3c296d` (`#bb9af7` en sombre), Space Grotesk et JetBrains Mono, étiquettes mono en capitales espacées comme sur l'accueil, cartes blanches à filet. Le `#44579c` cité dans CLAUDE.md n'est utilisé nulle part dans le CSS du site : la version du 18/12 l'avait appliqué à toute la page (barre et pied de page compris), ce qui l'éloignait de la marque. Il est retiré. Règles du dépôt gardées : rayon 2 px sur les boutons et 3 px sur les cartes, ombre `0 1px 3px` au plus, ni dégradé ni emoji. Le skill `design-taste-frontend` déconseille le violet par défaut ; ici c'est la couleur de la marque existante, qui prime.

### Trois directions

1. **Le portrait et les cartes (la direction sûre, dite comme telle).** Une photo de Boris dans un en-tête partagé en deux, avec une petite carte posée dessus. Les six tâches en six cartes, puis les étapes, la FAQ et le formulaire. Elle est propre et lisible, mais la structure est celle de toutes les pages de service. Écartée comme direction principale ; on garde son en-tête, distribué par le kit.
2. **La feuille de route d'événement.** La page composée comme un conducteur de production d'événement : colonnes en mono, heures, qui fait quoi, les tâches qui disparaissent barrées. Le cadre vient bien du métier du client, mais il oblige à inventer des heures et des lignes, et un gérant lit une feuille de route pour travailler, pas pour choisir un prestataire. Écartée : trop de détails inventés, trop de lecture.
3. **Les exemples en grand, sur une bande pleine à l'accent de la marque (retenue).** La page tient sur ce que le gérant vient chercher : la liste de ce qui peut disparaître. Les six tâches sont posées en gros, blanc sur une bande pleine `#3c296d` (l'accent du site), deux colonnes de trois, chacune avec une phrase. C'est la seule bande de couleur de la page. Autour : une vraie photo de Boris (la personne qui fera le travail), la phrase « Une info saisie une fois ne devrait plus jamais être retapée » qui s'allume mot à mot, puis trois étapes, les questions et le formulaire, une section par écran. Raison, tirée du projet : le gérant ne sait pas ce que l'IA peut faire chez lui (obstacle 1 de OFFER.md), et six noms de tâches lisibles de loin y répondent avant tout le reste.

### Ce que le kit a distribué

- **Type de page :** service (des gens qu'on engage). Pas d'effet, pas de fond animé, pas de scène : photo, aplats, typographie.
- **En-tête :** partagé en deux (texte à gauche, photographie à droite, une carte posée sur la photo avec un fait vrai). Le second tirage (« film ») a été fait par erreur et n'est pas utilisé.
- **Moments :** `picture-develops` sur la photo de Boris (elle apparaît comme un tirage qui se développe) et `word-highlight` sur la phrase. Le premier tirage proposait `pinned-chapters`, qui demande une photo par étape : la page n'en a pas, donc retiré.
- **Pièces :** navigation et pied de page du site (partagés, non distribués) ; boutons « tonal » non retenus, le bouton plein du site reste (règle du dépôt).
- **Palette et polices :** non distribuées. Celles du dépôt priment (voir les règles plus haut).

### Contraste de la bande

La bande est dans l'accent du site, sans nuance inventée : le blanc sur `#3c296d` fait 12:1 (le `#1a1b26` sur `#bb9af7` en sombre, 7,4:1). L'écart du 18/12 (`#3a4c8c`) n'a plus lieu d'être. Le corps de texte de la page passe en `--ink` (8,6:1 sur le fond) au lieu de `--ink-soft` (5,7:1), seul changement de couleur limité à la page.

## Typography

- **Familles** : Space Grotesk et JetBrains Mono (étiquette d'en-tête, numéros d'étapes, carte « Déjà en place »). Déjà chargées par le site : zéro octet ajouté.
- **Échelle (1440 px)** : titre 72 px ; titres de section `clamp(34px, 5.4vw, 80px)` limités à la taille du titre par le kit ; phrase de Boris `clamp(30px, 4.4vw, 64px)` ; noms des tâches `clamp(24px, 2.3vw, 34px)` ; étapes et questions 22 à 32 px ; corps 17 à 22 px.
- **Typographie française** : passée au skill `typography` (fr) : espaces fines insécables avant `: ? !`, apostrophes courbes, « 24 h » et « 45 minutes » insécables.

## Tokens

Ceux du site (`src/styles/tokens.css`), sans surcharge de couleur. Le fichier de la page n'ajoute que :

- `--ink-soft: var(--ink)` dans `main.fia`, pour que le corps tienne 7:1 ;
- les variables lues par les moments et le schéma du kit (`--font-display`, `--t-h2`, `--action: var(--accent)`) ;
- la mise en page : un conteneur de 1 200 px (marges de 120 px à 1 440, 48 px sous 1 024, 20 px sous 720) pour la barre, les sections et le pied de page ; une grille de 12 colonnes pour les sections partagées ; une section par écran sur ordinateur, la barre flottant au-dessus.

## Components

| Component | Decision | Status |
|---|---|---|
| Bouton principal | Bouton plein du site, un seul libellé : « Demander un appel de 45 minutes » (en-tête et formulaire). | fait |
| En-tête | Texte à gauche, photo de Boris à droite (moment `picture-develops`), carte « Déjà en place » avec un fait vrai. | fait |
| Exemples d'automatisation | Bande à l'accent du site, deux colonnes, une icône d'interface (Lucide, via `icons.mjs`) par exemple. Titre « Quelques exemples… » : la liste n'est pas fermée. | fait |
| Phrase de Boris | Titre de section, la phrase qui s'allume mot à mot (`word-highlight`) et la bio à gauche ; le schéma fixe du kit à droite. | fait |
| Étapes et prix | Quatre cartes numérotées 01 à 04 avec leur prix hors TVA (structure inspirée de la page de prix d'AIS Agency, textes à nous) ; l'entretien optionnel en carte à filet pointillé ; un bouton sous les cartes. | fait |
| Questions | Liste de définitions en 2×2, une icône par question. | fait |
| Contact | Texte, trois engagements avec icône, formulaire (validation par champ, message d'erreur lié, focus sur le premier champ en erreur, ouverture de la messagerie, adresse de secours). | fait |
| Navigation et pied de page | Ceux du site, recolorés et alignés sur le conteneur de la page. | fait |

## UX Audit Findings

Contrôle `design-taste-frontend` dans Chrome, 1 440 × 900 et 390 × 844, puis la porte de fin en 3 tours : **GATE: OPEN 20**, 2 dérogations (18/12) ; après la remise à la charte et la section prix, **GATE: OPEN 23**, 3 dérogations (19/12 : les titres des exemples, la bande sans image, un seul bouton sous les cartes de prix).

| Issue | Severity (0-4) | Fix | Status |
|---|---|---|---|
| Moments jamais montés, erreur d'hydratation React #418 | 3 | Modules du kit chargés après hydratation (`KitScripts`) | corrigé |
| Contrastes sous 7:1 (phrase d'honnêteté, texte de la bande, pied de page) | 2 | Encres plus sombres, bande `#3a4c8c` | corrigé |
| Anneau de focus invisible sur les champs (`--action` absent) | 3 | `--action` défini, anneau 2 px | corrigé (le contrôleur le signale encore ; vérifié à la main : contour 2 px `#44579c`) |
| Bords de page différents entre barre, sections et pied de page | 2 | Un conteneur unique | corrigé |
| Sections sans visuel (étapes, questions, contact) | 2 | Schéma, icônes | corrigé ; la bande des tâches est dérogée (direction typographique) |
| Sélecteur de langue : options focusables invisibles ; bouton de thème sans `aria-expanded` ; lien « Ingénierie & Dev » sur deux lignes à 768 px ; liens du pied de page de 18 px de haut ; lien d'évitement hors écran à 320 px ; pied de page plus court qu'un écran | 2 | Chrome partagé de tout le site, hors de cette PR | reporté |
| Pied de page du site : textes à 2 à 4,4:1 sur `#c4c8da` (visible ici depuis que la page ne le recolore plus) | 2 | Couleurs du pied de page de tout le site, à revoir dans `tokens.css` | reporté |
| Sur téléphone, l'en-tête dépasse d'un peu l'écran et certaines sections font un peu plus d'un écran | 1 | À reprendre avec le chrome mobile (barre d'onglets fixe) | reporté |

## Microinteraction Inventory

| Interaction | Trigger/Rules/Feedback/Loops | Fix | Status |
|---|---|---|---|
| Entrée de l'en-tête | Au chargement, une fois | Coupée si mouvement réduit | fait |
| Photo qui se développe | À l'entrée dans l'écran, une fois | Image finale si mouvement réduit | fait |
| Phrase qui s'allume | Au défilement, mot à mot | Texte allumé d'emblée si mouvement réduit | fait |
| Point de la carte « Déjà en place » | Respiration lente, en boucle | Arrêtée si mouvement réduit | fait |
| Envoi du formulaire | Clic ; champs vérifiés ; erreurs sous les champs ; la messagerie s'ouvre et une confirmation s'affiche | Adresse de secours affichée | fait |
