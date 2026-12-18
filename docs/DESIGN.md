# Design System

Périmètre : la page Forfait IA (`/fr/forfait-ia`). Toutes les sections décrivent la refonte du 18/12.

## Design Direction

Refonte du 18/12/2026 (skills `antialgorithm` puis `design-taste-frontend`). La version du 16/12 (en-tête texte et carte « chaîne de ressaisie », cartes, FAQ) est retirée : Boris la trouvait mal faite, et c'était le gabarit par défaut d'une page de vente.

**Le choix par défaut, écarté :** un en-tête texte à gauche et une illustration abstraite à droite, trois ou six cartes en grille, une FAQ en accordéon, un formulaire ; ou l'« IA » en fond sombre avec halo. N'importe quelle agence IA pourrait signer cette page.

**Règles qui ne bougent pas** (CLAUDE.md du dépôt) : Space Grotesk et JetBrains Mono seulement ; un seul accent, `#44579c` ; rayon 2 px sur les boutons et 3 px sur les cartes ; ombre `0 1px 3px` au plus ; ni dégradé, ni emoji. Le skill `design-taste-frontend` interdit le violet : la page reprend donc l'accent documenté `#44579c` (bleu encre) au lieu du violet de `tokens.css`, et le recolore sur toute la page, barre de navigation et pied de page compris.

### Trois directions

1. **Le portrait et les cartes (la direction sûre, dite comme telle).** Une photo de Boris dans un en-tête partagé en deux, avec une petite carte posée dessus. Les six tâches en six cartes, puis les étapes, la FAQ et le formulaire. Elle est propre et lisible, mais la structure est celle de toutes les pages de service. Écartée comme direction principale ; on garde son en-tête, distribué par le kit.
2. **La feuille de route d'événement.** La page composée comme un conducteur de production d'événement : colonnes en mono, heures, qui fait quoi, les tâches qui disparaissent barrées. Le cadre vient bien du métier du client, mais il oblige à inventer des heures et des lignes, et un gérant lit une feuille de route pour travailler, pas pour choisir un prestataire. Écartée : trop de détails inventés, trop de lecture.
3. **Six tâches en grand, sur bleu encre (retenue).** La page tient sur ce que le gérant vient chercher : la liste de ce qui peut disparaître. Les six tâches sont posées en gros, blanc sur une bande pleine bleu encre, deux colonnes de trois, chacune avec une phrase. C'est la seule bande de couleur de la page. Autour : une vraie photo de Boris (la personne qui fera le travail), la phrase « Une info saisie une fois ne devrait plus jamais être retapée » qui s'allume mot à mot, puis trois étapes, les questions et le formulaire, une section par écran. Raison, tirée du projet : le gérant ne sait pas ce que l'IA peut faire chez lui (obstacle 1 de OFFER.md), et six noms de tâches lisibles de loin y répondent avant tout le reste.

### Ce que le kit a distribué

- **Type de page :** service (des gens qu'on engage). Pas d'effet, pas de fond animé, pas de scène : photo, aplats, typographie.
- **En-tête :** partagé en deux (texte à gauche, photographie à droite, une carte posée sur la photo avec un fait vrai). Le second tirage (« film ») a été fait par erreur et n'est pas utilisé.
- **Moments :** `picture-develops` sur la photo de Boris (elle apparaît comme un tirage qui se développe) et `word-highlight` sur la phrase. Le premier tirage proposait `pinned-chapters`, qui demande une photo par étape : la page n'en a pas, donc retiré.
- **Pièces :** navigation et pied de page du site (partagés, non distribués) ; boutons « tonal » non retenus, le bouton plein du site reste (règle du dépôt).
- **Palette et polices :** non distribuées. Celles du dépôt priment (voir les règles plus haut).

### Écart à noter pour Boris

La bande des six tâches est en `#3a4c8c`, une nuance plus sombre de l'accent `#44579c`. Le texte courant blanc sur `#44579c` ne fait que 6,8:1, sous le 7:1 que le kit demande pour le corps ; sur `#3a4c8c` il fait 8,1:1. Le bouton garde `#44579c`. Si la règle « un seul accent » doit rester stricte, on revient à `#44579c` en acceptant 6,8:1.

## Typography

- **Familles** : Space Grotesk et JetBrains Mono (étiquette d'en-tête, numéros d'étapes, carte « Déjà en place »). Déjà chargées par le site : zéro octet ajouté.
- **Échelle (1440 px)** : titre 72 px ; titres de section `clamp(34px, 5.4vw, 80px)` limités à la taille du titre par le kit ; phrase de Boris `clamp(30px, 4.4vw, 64px)` ; noms des tâches `clamp(24px, 2.3vw, 34px)` ; étapes et questions 22 à 32 px ; corps 17 à 22 px.
- **Typographie française** : passée au skill `typography` (fr) : espaces fines insécables avant `: ? !`, apostrophes courbes, « 24 h » et « 45 minutes » insécables.

## Tokens

Surcharge limitée à la page (`html:has(main.fia)` dans `forfait-ia.css`) :

- **Fond et encres** : fond `#eef0f3`, surface `#fff`, encre `#16181d`, `#3b4150` pour le corps, `#474e5f` pour le texte discret (7,3:1), `#4f5666` et `#555c6b` pour le pied de page.
- **Accent** : `#44579c` (bouton, numéros, mot allumé, anneau de focus `--action`) ; bande `#3a4c8c` (voir plus haut).
- **Conteneur** : un seul pour la barre, les sections et le pied de page : 1 200 px, marges de 120 px à 1 440, 48 px sous 1 024, 20 px sous 720.
- **Grille** : les trois sections partagées (en-tête, étapes, contact) suivent 12 colonnes de 24 px de gouttière ; la colonne de droite part toujours de la 8e.
- **Rythme** : sur ordinateur chaque section fait un écran et commence sur un écran entier (la barre flotte au-dessus de la page sur cette page seulement).

## Components

| Component | Decision | Status |
|---|---|---|
| Bouton principal | Bouton plein du site, un seul libellé : « Demander un appel de 45 minutes » (en-tête et formulaire). | fait |
| En-tête | Texte à gauche, photo de Boris à droite (moment `picture-develops`), carte « Déjà en place » avec un fait vrai. | fait |
| Six tâches | Bande bleu encre, deux colonnes, une icône d'interface (Lucide, via `icons.mjs`) par tâche. | fait |
| Phrase de Boris | Titre de section, puis la phrase qui s'allume mot à mot (`word-highlight`), puis la bio. | fait |
| Étapes | Trois étapes à gauche ; à droite le schéma fixe du kit (moyeu « Automatisation » relié à e-mails, tableur, base de contacts, devis, planning, factures), sans animation comme le veut une page de service. | fait |
| Questions | Liste de définitions en 2×2, une icône par question. | fait |
| Contact | Texte, trois engagements avec icône, formulaire (validation par champ, message d'erreur lié, focus sur le premier champ en erreur, ouverture de la messagerie, adresse de secours). | fait |
| Navigation et pied de page | Ceux du site, recolorés et alignés sur le conteneur de la page. | fait |

## UX Audit Findings

Contrôle `design-taste-frontend` dans Chrome, 1 440 × 900 et 390 × 844, puis la porte de fin en 3 tours : **GATE: OPEN 20**, 2 dérogations.

| Issue | Severity (0-4) | Fix | Status |
|---|---|---|---|
| Moments jamais montés, erreur d'hydratation React #418 | 3 | Modules du kit chargés après hydratation (`KitScripts`) | corrigé |
| Contrastes sous 7:1 (phrase d'honnêteté, texte de la bande, pied de page) | 2 | Encres plus sombres, bande `#3a4c8c` | corrigé |
| Anneau de focus invisible sur les champs (`--action` absent) | 3 | `--action` défini, anneau 2 px | corrigé (le contrôleur le signale encore ; vérifié à la main : contour 2 px `#44579c`) |
| Bords de page différents entre barre, sections et pied de page | 2 | Un conteneur unique | corrigé |
| Sections sans visuel (étapes, questions, contact) | 2 | Schéma, icônes | corrigé ; la bande des tâches est dérogée (direction typographique) |
| Sélecteur de langue : options focusables invisibles ; bouton de thème sans `aria-expanded` ; lien « Ingénierie & Dev » sur deux lignes à 768 px ; liens du pied de page de 18 px de haut ; lien d'évitement hors écran à 320 px ; pied de page plus court qu'un écran | 2 | Chrome partagé de tout le site, hors de cette PR | reporté |
| Sur téléphone, l'en-tête dépasse d'un peu l'écran et certaines sections font un peu plus d'un écran | 1 | À reprendre avec le chrome mobile (barre d'onglets fixe) | reporté |

## Microinteraction Inventory

| Interaction | Trigger/Rules/Feedback/Loops | Fix | Status |
|---|---|---|---|
| Entrée de l'en-tête | Au chargement, une fois | Coupée si mouvement réduit | fait |
| Photo qui se développe | À l'entrée dans l'écran, une fois | Image finale si mouvement réduit | fait |
| Phrase qui s'allume | Au défilement, mot à mot | Texte allumé d'emblée si mouvement réduit | fait |
| Point de la carte « Déjà en place » | Respiration lente, en boucle | Arrêtée si mouvement réduit | fait |
| Envoi du formulaire | Clic ; champs vérifiés ; erreurs sous les champs ; la messagerie s'ouvre et une confirmation s'affiche | Adresse de secours affichée | fait |
