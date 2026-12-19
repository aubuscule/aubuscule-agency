# Create Website Plan

## Context

Page « Forfait IA » sur aubuscule.com : une page à part du site, au « je », pour les visiteurs venus de LinkedIn, du téléphone et des mails de prospection. Commencé le 16/12/2026 avec le skill `create-website` (Wondel.ai), phases 1 à 3 seulement (la stratégie de contenu). Pas de code ni de design avant que Boris ait validé la stratégie.

Emplacement : `docs/` ne contenait aucun fichier du même nom pour tout le site (seulement `docs/marketing/outreach.md`), donc les fichiers sont directement dans `docs/`. Ils ne concernent que la page Forfait IA.

Sources (lecture seule) :
- `~/.orca/bots/aubuscule/cerveau/00-application-aubuscule.md` : positionnement, pointe, réassurance, preuves vraies (section 1 bis), cible (section 4), ce qu'on ne donne pas (section 13).
- `~/Documents/Notes/1-Projects/Réorganisation Aubuscule/Visibilité et contenu/Stratégie de publication LinkedIn.md`.
- `~/Documents/Notes/1-Projects/Réorganisation Aubuscule/Offre et cible/Offre et cible.md`.
- Le site actuel (https://www.aubuscule.com/fr) : au « nous », studio audio/vidéo, rien sur l'admin.

Intake (rempli à partir des sources ; la question posée à Boris le 16/12 est restée sans réponse, le coordinateur s'étant arrêté) :

| Question | Réponse |
|---|---|
| Produit, pour qui | Le Forfait IA : faire disparaître de la semaine les heures passées à chercher, collecter et retaper les mêmes infos d'un outil à l'autre. PME de service de 20 à 200 en Belgique francophone, l'événementiel d'abord. |
| POSITIONING.md ou CUSTOMER.md existants | Non. Le positionnement existe dans le cerveau (sections 2 à 4) : les phases 1 et 2 le reprennent au lieu de le réinventer. |
| But unique de la page | Prendre contact pour un appel de 45 minutes. |
| Site ou page | Une seule page, à part du site. |
| Stack et code | Dépôt aubuscule-agency, Next.js 16 (App Router), `src/app/[locale]/`. |
| Preuves | Uniquement la section 1 bis du cerveau. Aucun témoignage, aucun chiffre de gain mesuré chez un client, aucune garantie publiée. |
| Exigence de design | À décider en phase 4 (après validation). |

## Phase Status

| Phase | Skill | Status | Artifact | Date |
|---|---|---|---|---|
| 1 | one-page-marketing | done | MARKETING.md, CUSTOMER.md | 16/12/2026 |
| 2 | storybrand-messaging | awaiting-evidence: titre (concours de titres de Boris) | POSITIONING.md, WEBSITE.md | 16/12/2026 |
| 3 | made-to-stick | done | POSITIONING.md, WEBSITE.md | 16/12/2026 |
| 4 | top-design | awaiting-evidence: décisions de phase à valider par Boris | DESIGN.md | 18/12/2026 |
| 5 | web-typography | awaiting-evidence: décisions de phase à valider par Boris | DESIGN.md | 18/12/2026 |
| 6 | refactoring-ui | awaiting-evidence: décisions de phase à valider par Boris | DESIGN.md | 18/12/2026 |
| 7 | ux-heuristics | awaiting-evidence: décisions de phase à valider par Boris | DESIGN.md | 18/12/2026 |
| 8 | cro-methodology | awaiting-evidence: décisions de phase à valider par Boris | WEBSITE.md, EXPERIMENTS.md | 18/12/2026 |
| 9 | scorecard-marketing | skipped: un seul geste demandé, l'appel de 45 minutes (décision de Boris) | WEBSITE.md, MARKETING.md | |
| 10 | steve-jobs-design-review | awaiting-evidence: verdict PAS FINI, bloqué par le titre (GATE) | WEBSITE.md | 18/12/2026 |

Statuses: pending · in-progress · awaiting-evidence · done · deferred: <reason> · skipped: <reason>

Mode : les skills `one-page-marketing`, `storybrand-messaging` et `made-to-stick` ont été chargés depuis `~/.orca/bots/aubuscule/skills/` et utilisés (pas le mode « Brief » de repli).

## Key Decisions

| Date | Phase | Décision (statut) | Rationale |
|---|---|---|---|
| 16/12/2026 | 1 à 3 | Plan de la page validé par Boris, sauf le titre | Message du coordinateur, 16/12 |
| 16/12/2026 | 1 | Niche : agences d'événementiel 20 à 200, Bruxelles et Wallonie (validé) | Meilleur score PVP, premier secteur du cerveau |
| 16/12/2026 | 1 | Geste unique : formulaire de demande d'appel, réponse avec deux créneaux (validé) | Règle 8D : jamais un lien d'agenda seul |
| 16/12/2026 | 2 | Textes passés au skill humanizer, chaque idée gardée (demande de Boris) | |
| 16/12/2026 | 2 | Titre : A provisoire ; Boris trouve A et B trop faibles, concours de titres lancé à part | Message du coordinateur |
| 16/12/2026 | 8 | Délai promis sous le formulaire : « sous 24 h ouvrables » (Boris) | |
| 16/12/2026 | 4 à 8 | Réponse sur les données et phrase sur Fabrice et AF Booking : en attente, rien publié à leur place (Boris) | |
| 16/12/2026 | 9 | Phase 9 sautée (Boris) | Un seul geste |
| 18/12/2026 | 4 | Moment signature : la chaîne de ressaisie ; couleurs du site ; curseur et défilement natifs (recommandation, à valider) | Voir DESIGN.md |
| 18/12/2026 | 5 | Polices du site seulement, aucun octet ajouté (recommandation, à valider) | Règle du dépôt |
| 18/12/2026 | 6 | Aucun jeton nouveau, un seul bouton principal par section (recommandation, à valider) | |
| 18/12/2026 | 7 | Corrections 1 à 3 faites ; barre de navigation réduite proposée, pas faite (recommandation, à valider) | |
| 18/12/2026 | 8 | Contre-objections sans preuve inventée ; pas de test A/B avant d'avoir du trafic (recommandation, à valider) | |
| 18/12/2026 | 10 | Verdict PAS FINI ; coupes proposées : preuve « sites », barre de navigation (à décider par Boris) | |
| 18/12/2026 | Code | Page en français seulement : `/en` et `/nl` en 404, sitemap en `fr` seulement (recommandation, à valider) | Cible : Belgique francophone |

## Next Actions

- [ ] Boris choisit le titre (concours de titres) (Boris)
- [ ] Boris valide ou corrige les décisions des phases 4 à 8 et 10 (Boris, par la PR)
- [ ] Boris écrit la réponse sur les données et, s'il le veut, la phrase sur Fabrice et AF Booking (Boris)
- [ ] Image de partage propre à la page, après le titre (agent)
- [ ] Mettre la page en ligne après l'accord de Boris, avant le 5/01 (Boris)
- [ ] Après les 5 à 10 premiers appels : histoire client mesurée, mise à jour des objections (Boris, février)
