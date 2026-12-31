# Audit SEO de aubuscule.com après la mise en ligne du nouvel accueil

30 décembre 2026, après le déploiement de la PR #43 (`8e7f551`). Il fait suite à [l'audit du matin](audit-2026-12-30.md). Diagnostic seul : rien de modifié dans le code, Search Console ou Cloudflare.

## Verdict

**Tout ce que la PR #43 devait régler est réglé en production. Google n'a encore rien vu de ces changements** : l'indexation est la même que ce matin. C'est l'état de départ pour les prochains contrôles.

## Réglé depuis le premier audit

| Point | Avant (ce matin) | Après (production) |
|---|---|---|
| Crawl depuis l'accueil en suivant les liens | 7 pages `fr` ; les 16 URL `en` et `nl` orphelines | **24 / 24** URL du sitemap |
| Liens de langue en HTML | aucun | `<a href hreflang lang>` vers `fr`, `en` et `nl` dans le pied des 24 pages |
| Titres de plus de 60 caractères | 4 (jusqu'à 69) | **0** (maximum 59) |
| Descriptions de plus de 160 caractères | 3 (jusqu'à 185) | **0** (maximum 160) |
| Mots sur l'accueil (fr / en / nl, page entière) | 157 / 145 / 142 | 388 / 362 / 359 |
| Mots sur Zones Tonales (fr / en / nl) | 220 / 215 / 210 | 383 / 378 / 366 |
| `http://aubuscule.com` | erreur 522 | **301** vers `https://aubuscule.com/`, chemin et paramètres conservés |
| `http://www.aubuscule.com` | 200, sans passage en HTTPS | 301 vers HTTPS |
| Sitemap mort `agency.aubuscule.com` | présent, 2 erreurs | **retiré** : Search Console ne liste plus que `https://www.aubuscule.com/sitemap.xml` |

Restent conformes, comme ce matin : canonical auto-référent sur les 24 URL, `hreflang` (fr, en, nl, x-default) identique entre les pages et le sitemap, un seul `h1` par page, aucun `noindex`.

Le nouvel accueil en production : sections Automatisation IA, Développement, Design et « Pour commencer », tout au « on / we / wij » en trois langues, liens vers `/dev`, `/design` et `/automation-ai`. La section « Nos propres outils » n'y est plus : les pages produits sont à deux clics, par `/dev`. Zones Tonales a ses nouvelles parties « Comment lire une table » et « D'où vient ce PDF », avec un lien vers `/dev`.

## État de départ dans Search Console

| État des 24 URL (URL Inspection, 30/12 au soir) | Nombre | Dernière exploration |
|---|---|---|
| Indexée : `/fr` | 1 | 18/10 |
| Explorée, non retenue : `/en/dev`, `/en/products/remplate`, `/en/products/zones-tonales` | 3 | 22/10 et 31/10 |
| Inconnue de Google (toutes les autres) | 20 | jamais |

- Sitemap : 24 URL soumises, 0 erreur, 0 avertissement. Dernière lecture par Google le **29/12 à 23 h 12 UTC, avant le déploiement**. Il n'a donc pas vu les nouvelles dates `lastmod` (30/12).
- Performances sur 90 jours (données jusqu'au 27/12) : 13 impressions, 1 clic, position moyenne 4,8, uniquement sur `/fr`.
- Aucune URL n'a été réexplorée depuis ce matin. La version de `/fr` que Google connaît date du 18/10 et ne mène à aucune page actuelle.

## Ce qui reste

1. **Google ne passe presque jamais.** C'est la cause principale relevée ce matin : 2 liens externes, aucune exploration de découverte sur 90 jours. La PR ne pouvait pas la régler.
2. **Les pages ne sont pas indexées** (23 sur 24). Les liens internes sont maintenant là, mais ils ne servent qu'une fois `/fr` réexplorée.
3. `agency.aubuscule.com` ne résout toujours pas, et `epk.aubuscule.com` pointe encore vers l'apex.
4. Quelques défauts de code, tous secondaires.

## Corrections restantes, par priorité

| # | Action | Type | Effort | Vérification |
|---|---|---|---|---|
| 1 | **Demander l'indexation** (Inspection d'URL) de `/fr` en premier, puis `/fr/dev`, `/fr/design`, `/fr/automation-ai`, `/fr/products/remplate`, `/en`, `/nl`. Quota quotidien limité : étaler sur quelques jours. Ne pas resoumettre le sitemap ni relancer « Valider la correction » | Search Console | 10 min | Dernière exploration de `/fr` postérieure au 30/12 |
| 2 | **Obtenir des liens externes** vers `https://www.aubuscule.com/fr` : page et profil LinkedIn, Instagram, cal.com, Gumroad, organisation GitHub, pieds de page de clients d'accord, annuaires (Sortlist, Malt, Clutch), fiche d'établissement Google si vous y êtes éligibles | Hors site | continu | Rapport « Liens » : plus d'un domaine référent |
| 3 | Dans l'app EPK, faire pointer les 2 liens `https://aubuscule.com` vers `https://www.aubuscule.com/fr` | Hors site | 10 min | Liens directs, sans redirection |
| 4 | **Rediriger `agency.aubuscule.com`** (le nom ne résout pas) en 301 vers `https://www.aubuscule.com/fr/design` | Hors site (Cloudflare) | 15 min | `curl -I https://agency.aubuscule.com/` répond 301 |
| 5 | **La CSP bloque le script Cloudflare Web Analytics** sur les pages testées : l'autoriser (`static.cloudflareinsights.com`) ou désactiver l'outil. Sans lui, pas de mesure de ce côté | Code | faible | Plus d'erreur dans la console |
| 6 | Zones Tonales : titre (23 à 25 caractères) et description (53 à 65) trop courts pour dire ce qu'est le produit, par exemple « tables d'accords en PDF » | Code (textes) | faible | Titre et description explicites dans les 3 langues |
| 7 | Zones Tonales : les 4 images PNG (environ 350 Ko) se chargent toutes d'emblée. Mettre les 3 aperçus en `loading="lazy"` et passer en WebP | Code | faible | LCP mobile en laboratoire sous 2,5 s |
| 8 | Données structurées absentes sur `/automation-ai` (`Service`) et les pages produits (`SoftwareApplication` pour Remplate) | Code | moyen | Test des résultats enrichis sans erreur |
| 9 | Ajouter `X-Robots-Tag: noindex` sur les previews `*.workers.dev` (leur canonical pointe déjà vers `www`) | Code | faible | En-tête présent sur une preview |
| 10 | Confort : le menu déborde de 98 px entre 720 et 768 px ; les liens du pied de page font 18 px de haut sur téléphone (WCAG 2.2 demande 24 px ou un espacement suffisant) | Code | faible | Pas de défilement horizontal à 768 px |
| 11 | `http://aubuscule.com/` fait 3 sauts avant `/fr` (HTTPS, puis `www`, puis `/fr`). Une règle directe vers `https://www` en retirerait un | Hors site (Cloudflare) | faible | 2 sauts |

**Recontrôle** vers le 13/01 puis le 27/01/2027 : inspection des 24 URL, rapport « Liens », statistiques d'exploration. Objectif à 2 semaines : `/fr` réexplorée et les pages piliers `fr` explorées. Si ce n'est pas le cas malgré l'action 1, seule l'action 2 peut changer la situation.

## Reste de l'audit, en bref

Score global non calculé : la performance réelle n'est pas mesurée.

| Domaine | Constat |
|---|---|
| Technique | 240 requêtes sur les 24 URL, toutes en 200. 404 correctes et en `noindex`. HSTS, CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy` présents. Anciennes URL (`/agency`, `/products`) en 308 vers les nouvelles |
| Sitemap | 24 URL, `hreflang` et `x-default`. Toutes les `lastmod` valent le 30/12, y compris des pages au texte inchangé (`/design` : seule une feuille de style partagée a changé). Sans gravité |
| Contenu | `/dev`, `/design`, `/automation-ai` entre 630 et 800 mots environ, page entière. Les pages les plus courtes sont la FAQ et les modèles Remplate (220 à 300 mots) |
| Données structurées | `WebSite` et `Organization` sur l'accueil, `ProfessionalService` sur `/dev` et `/design` |
| Images | Aucune balise `<img>` sans attribut `alt` sur les 24 URL |
| Performance, laboratoire | Mobile simulé (412 px, 4G lente, processeur ralenti 4 fois), une seule mesure : LCP 0,6 à 0,8 s sur `/fr`, `/fr/dev`, `/fr/design` et `/fr/automation-ai`, 3,1 s sur `/fr/products/zones-tonales` ; CLS 0. L'accueil pèse environ 335 Ko |
| IA | `robots.txt` ouvert ; Googlebot, GPTBot, ClaudeBot et PerplexityBot reçoivent un 200. `llms.txt` absent (ignoré par Google Search) |
| Autres hôtes | `remplate.aubuscule.com` répond toujours 404 : à confirmer que c'est voulu |

## Ce qui n'est pas mesuré

- **Core Web Vitals réels** (pas de clé PageSpeed ni CrUX). Les chiffres de laboratoire ci-dessus ne les remplacent pas, et INP n'est pas mesuré.
- **Trafic GA4** (non configuré), graphe Common Crawl, métriques Cloudflare.
- **Rapports de l'interface Search Console** (statistiques d'exploration, liens, pages, actions manuelles) : non relus. Les chiffres cités (2 liens externes, 0 % de découverte) viennent de l'audit du matin.
- Le skill `/seo audit` a été suivi sans sous-agents, comme ce matin ; ce document remplace ses livrables habituels (pas de score, de PDF ni de kit de correctifs). Données brutes dans `tmp/audit2/` (non versionné).
