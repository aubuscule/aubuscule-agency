# Website

> **19/12, mise en ligne** : la page est publiée sur `/fr/automation-ai`, `/en/automation-ai` et `/nl/automation-ai` (hreflang entre les trois), sans lien dans le menu ni le pied de page. Titre retenu : « Automatisation IA de l'admin pour PME de service ». Prix acceptés par Boris tels quels.
>
> **19/12 : le premier appel passe de 45 à 20 minutes, et le formulaire est remplacé par le lien cal.com** (décisions de Boris ; elles remplacent la règle 8D « pas de lien d'agenda seul ») ; les briefs historiques plus bas gardent l'ancienne durée.
>
> **Refonte du 18/12.** Les textes en ligne sont ceux de `src/i18n/messages/fr.json` (espace `forfaitIa`), réécrits à partir de `docs/OFFER.md`. Les briefs plus bas décrivent la version du 16/12 et servent d'historique.
>
> - **Quoi** : « Automatisation IA de l'admin pour PME de service ». Six tâches nommées (tri des e-mails, enrichissement de base de données, recherche et prospection, création automatique de documents, synchronisation de données, répondeur automatique), au forfait, sans abonnement.
> - **Pour qui** : gérants de PME de service de 20 à 200 personnes, Belgique francophone, l'événementiel d'abord.
> - **Pourquoi moi** : deux des six automatisations tournent déjà chaque jour, chez Boris et chez AF Booking ; Boris a d'abord automatisé son propre admin de booking ; il dit non pendant l'appel s'il ne voit pas de gain.
> - **Ton** : « je », vouvoiement, phrases courtes, pas de « clients », « solutions », « résultats », « révolutionner », « booster », pas de tiret cadratin. Relecture par un lecteur neuf (sous-agent qui ne voyait que le texte), puis `humanizer` et `typography` (fr).
> - **Titre retenu** : « Automatisation IA de l'admin pour PME de service ». Variantes : « Forfait IA : l'admin des PME de service, automatisée » ; « Forfait IA zéro ressaisie, pour PME de service ».

Périmètre : la page Forfait IA (voir CREATE-WEBSITE-PLAN.md). Phases 2 et 3. Statut : plan et textes validés par Boris le 16/12, sauf le titre (concours de titres en cours, le titre A sert de texte provisoire). Codé dans `src/components/forfait-ia/` et `src/app/[locale]/forfait-ia/`.

## Sitemap

Une seule page, à part du reste du site :

| Page | Adresse (recommandée) | Langue | But |
|---|---|---|---|
| Forfait IA | `/fr/automation-ai` (`/en` et `/nl` répondent 404) | français seulement au lancement (cible : Belgique francophone) | Une demande d'appel de 45 minutes |

- Lien depuis : le profil LinkedIn, les posts, la signature mail si Boris le veut. Pas de lien dans les premiers messages de prospection (cerveau, section 5).
- Pas de navigation vers le studio audio/vidéo dans l'en-tête de la page ; seulement le logo et le pied de page.
- Titre SEO proposé : « Forfait IA : faire disparaître l'admin des PME de service | Aubuscule ».
- Description proposée : « Expert IA de l'admin pour les PME de service à Bruxelles et en Wallonie. Une automatisation branchée sur vos outils actuels, au forfait. Parlons 45 minutes de votre admin. »

## Page Briefs

### /fr/automation-ai

- **Purpose & primary conversion action** : obtenir une demande d'appel de 45 minutes, d'une personne qui décide, dans une PME de service de 20 à 200.
- **Message (POSITIONING.md)** : one-liner « Je suis expert IA pour faire disparaître l'admin des PME de service. » ; pointe en sous-titre.
- **CTA** : direct, « Parlons 45 minutes de votre admin », répété trois fois (en-tête, après le plan, en bas). Pas de CTA transitionnel (un seul geste demandé).
- **Copy blocks** : ci-dessous, section par section.

#### 1. En-tête

Deux options pour le titre, réécrites après le passage au humanizer. Le choix revient à Boris (en attente) :
- **A (recommandée, le visiteur est le héros)** : « Votre équipe retape les mêmes infos d'un outil à l'autre. Je branche vos outils pour qu'elle arrête. »
- B (le positionnement en titre) : « Je fais disparaître l'admin des PME de service, avec l'IA. »

Texte avec l'option A :

> Forfait IA · Boris Rorsvort
>
> **Votre équipe retape les mêmes infos d'un outil à l'autre. Je branche vos outils pour qu'elle arrête.**
>
> Je suis expert IA pour faire disparaître l'admin des PME de service : une automatisation branchée sur vos outils actuels, au forfait et pas à la journée.
>
> [Parlons 45 minutes de votre admin]
>
> Si ce n'est pas pour vous, je vous le dirai.

#### 2. Le problème (l'accroche)

> **Une date, un lieu, un nombre d'invités. Combien de fois votre équipe les retape-t-elle ?**
>
> On les lit dans un mail, on les copie dans un tableur, puis on les retape dans le devis, dans le planning et dans la facture. Chaque outil a sa case, et c'est quelqu'un de votre équipe qui fait le lien à la main.
>
> Vous payez des gens compétents pour faire du copier-coller. Vous savez que l'IA pourrait aider, mais personne n'a le temps de s'y mettre, et chacun bricole avec ChatGPT dans son coin.
>
> Acheter un outil de plus n'y change pas grand-chose : souvent, il ajoute une saisie.

#### 3. Ce qui change

> **Le lundi matin, l'info est déjà au bon endroit.**
>
> - Le mail reçu est lu, et ce qu'il contient est rangé dans le bon tableau et le bon document.
> - Une info saisie une fois passe d'un outil à l'autre sans qu'on la retape.
> - La liste des relances dues vous attend le matin.
>
> Votre équipe garde ses heures pour les événements.

(Chaque puce décrit un système que Boris fait déjà tourner, cerveau 1 bis. Aucun nombre d'heures annoncé.)

#### 4. Qui je suis (le guide)

> **J'ai commencé par mon propre admin.**
>
> Je suis musicien, et je booke des concerts : des lieux, des contrats, des fiches techniques, des relances, et des contacts à retrouver dans des mois de mails. Avant de le proposer à une PME, je l'ai fait disparaître chez moi.
>
> Ce qui tourne aujourd'hui chez moi :
> - un carnet de 1 426 lieux de concert qui se tient à jour tout seul. Les lieux ont été importés, géolocalisés, enrichis, dédoublonnés et notés, et chaque matin il me sort la liste des relances dues ;
> - un secrétaire qui lit mes mails, reporte chaque message dans le bon tableau et le bon document, puis l'archive. Chaque semaine, il me donne les tâches à anticiper ;
> - des assistants qui suivent un pipeline de prospection : ils cherchent, trient, préparent les brouillons de mails et les relances, et tiennent les statistiques ;
> - une chaîne de production pour les sites et les identités graphiques, où plusieurs assistants travaillent en parallèle, des propositions à la mise en ligne, avec des relectures entre les deux.

(Phrase sur le travail pour Fabrice et AF Booking : en attente du texte de Boris, rien n'est publié à sa place.)

#### 5. Comment ça se passe (le plan)

> **Trois étapes. La première ne vous engage à rien.**
>
> 1. On parle 45 minutes de votre admin. Vous me montrez où votre équipe cherche, collecte et retape.
> 2. Je vous dis ce qui peut disparaître, et ce qui ne vaut pas la peine d'être automatisé.
> 3. Je branche l'automatisation sur les outils que vous utilisez déjà, pour un forfait fixé d'avance et pas à la journée.
>
> (Engagement sur les données : en attente du texte de Boris, rien n'est publié à sa place.)
>
> [Parlons 45 minutes de votre admin]

#### 6. Pour qui, et pour qui pas (la course à l'objection)

> **Les PME de service de 20 à 200 personnes, à Bruxelles et en Wallonie.**
>
> Des agences d'événementiel d'abord, puis le recrutement, la communication, les voyages de groupe et les RH. Le plus souvent, il y a plusieurs équipes, des freelances autour, et des infos qui passent à la main d'un outil à l'autre.
>
> Si votre équipe s'en sort très bien avec ChatGPT, ou si l'admin tient chez vous en deux heures par semaine, ce n'est sûrement pas pour vous.

#### 7. Questions

> **C'est combien ?**
> Ça dépend de ce que vous voulez faire disparaître, et c'est ce qu'on regarde pendant les 45 minutes. Le prix est un forfait, jamais un nombre de jours.
>
> **On fait déjà tout avec ChatGPT.**
> Tant mieux. Et ce que ça a fait disparaître de votre admin vous suffit ?
>
> **Faut-il changer d'outils ?**
> Non. Je branche l'automatisation sur ceux que vous utilisez déjà.
>
> (Question sur les données : en attente de la réponse de Boris, modèles et hébergement. Rien n'est publié à sa place.)

(Liste à revoir en phase 8, avec la table des objections.)

#### 8. Appel final et contact

> **Chaque semaine sans rien changer, ce sont les mêmes heures de ressaisie.**
>
> Prenons 45 minutes pour regarder votre situation. Pour qu'elles servent vraiment, notez d'ici là les trois tâches que votre équipe retape le plus souvent.
>
> N'hésitez pas à me dire non.
>
> Formulaire : Prénom et nom · Entreprise · Adresse professionnelle · Taille de l'équipe (moins de 20 / 20 à 50 / 50 à 200 / plus de 200) · Ce que votre équipe retape le plus (facultatif)
>
> [Parlons 45 minutes de votre admin]
>
> Je vous réponds sous 24 h ouvrables avec deux créneaux de 45 minutes, en matinée.
>
> *Une info saisie une fois ne devrait plus jamais être retapée.*

> Vous préférez écrire vous-même ? contact@aubuscule.com

Pied de page : celui du site (chrome partagé, au « nous » : à reprendre avec la simplification du site, hors mission).

#### Vérification des règles de Boris

- [x] « je », jamais « nous » ; vouvoiement.
- [x] Pas de tiret cadratin.
- [x] Pas de prix ni d'offre détaillée ; pas de délai de livraison.
- [x] Pas de chiffre de gain ni de client inventé ; seul chiffre : 1 426 lieux (vrai).
- [x] Aucun des mots « clients », « solutions », « résultats », « révolutionner », « booster ».
- [x] Un seul geste : la demande d'appel de 45 minutes.

## Conversion Elements

Phase 8, skill `cro-methodology`. Aucune contre-objection n'invente de preuve.

| Objection (Big 5) | Counter | Placement | Status |
|---|---|---|---|
| Confiance : « encore quelqu'un qui vend de l'IA » | « J'ai commencé par mon propre admin », 1 426 lieux, les systèmes qui tournent | Section « Qui je suis », juste après la promesse | en ligne |
| Prix : « ça va coûter une fortune, à la journée » | « Le prix est un forfait, jamais un nombre de jours » ; « au forfait et pas à la journée » | Sous-titre, plan (étape 3), questions | en ligne |
| Adéquation : « ce n'est pas pour une boîte comme la nôtre » | Pour qui (20 à 200, Bruxelles et Wallonie, secteurs) et pour qui pas | Section « Pour qui », avant les questions | en ligne |
| Moment : « pas le temps de s'y mettre » | 45 minutes, sans engagement ; le petit devoir des trois tâches | Plan (titre), contact | en ligne |
| Effort : « il faudra changer d'outils et former l'équipe » | « Je branche l'automatisation sur les outils que vous utilisez déjà » | Sous-titre, plan, questions | en ligne |
| Non dite : « nos données vont partir chez je ne sais qui » | Réponse sur les modèles et l'hébergement | Questions | en attente du texte de Boris |
| Non dite : « on a l'air en retard si on avoue bricoler avec ChatGPT » | « chacun bricole avec ChatGPT dans son coin » : la page le dit pour eux | Problème | en ligne |

Preuves, par ordre de force (hiérarchie du skill) : aucun résultat client chiffré, aucun témoignage, aucune étude de cas aujourd'hui. La page s'appuie sur des détails vrais et vérifiables (1 426 lieux, les systèmes de Boris). Liste des preuves à obtenir :

- [ ] Une première histoire client avec un nombre d'heures mesuré, avec l'accord du client (Boris, après le premier forfait)
- [ ] Un témoignage nommé, même court (Boris, après le premier forfait)
- [ ] La phrase sur le travail pour Fabrice et AF Booking (Boris, en attente)

## Audit Findings

Phase 7 : voir DESIGN.md, `## UX Audit Findings`. Phase 10 (revue `steve-jobs-design-review`) :

- **La chose unique** : votre équipe arrête de retaper les mêmes infos.
- **Étapes jusqu'à la valeur** : 3 (le bouton, quatre champs, envoyer).
- **Arrière de la clôture** : `/en/forfait-ia` et `/nl/forfait-ia` répondent 404 ; la page de confirmation donne l'adresse en secours ; titre d'onglet sans tiret ; aperçu de partage avec l'image générique du site.
- **Verdict : PAS FINI.** Bloquant : le titre (concours en cours). Le reste peut partir.

| Issue | Severity (0-4) | Fix | Status |
|---|---|---|---|
| Titre trop faible selon Boris | 4 | Titre gagnant du concours | en attente de Boris |
| Proposition de coupe : la preuve « chaîne de production pour les sites » parle de sites, pas d'admin, et dilue le message | 2 | La retirer de la page | à décider par Boris |
| Proposition de coupe : la barre de navigation du site (studio, produits) éloigne du seul geste | 2 | Barre réduite au logo sur cette page | à décider par Boris |
| Pied de page au « nous » | 2 | Avec la simplification du site | reporté (hors mission) |
| Image de partage générique (studio) | 1 | Image propre à la page, avec la chaîne de ressaisie | à faire après le titre |
| Réponse sur les données absente | 2 | Texte de Boris | en attente de Boris |

## Lead Capture

Phase 9 sautée (décision de Boris, 16/12) : un seul geste, l'appel de 45 minutes.
