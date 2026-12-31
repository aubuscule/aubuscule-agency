# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Dev server

```bash
npm run dev
# → http://localhost:3000/
```

Build: `npm run build` · Start prod: `npm start`

Route inputs, components, and i18n namespaces are derived automatically from code via the TypeScript compiler API (shared chrome `Footer.tsx`, `Nav.tsx`, root/locale layouts, and `globals.css` are excluded by policy). After editing page content or components, run `npm run sitemap:stamp` to update `src/lib/sitemap-dates.json` (audit with `node scripts/sitemap-stamp.mjs --explain <path>`). Run `npm run sitemap:check` manually to verify up-to-date hashes (it is not yet wired into CI; a follow-up PR with workflow scope can add it).

## Tests

- `npm test` — `node --test`: sitemap stamper tests (`test/sitemap.test.mjs`) and i18n checks (`test/i18n.test.mjs`: fr, en and nl must have exactly the same keys, plus content rules per page).
- `npm run smoke -- <baseUrl>` — HTTP smoke test (`scripts/smoke-routes.mjs`) against a running server or a preview URL. Expectations (status, redirect target, required or forbidden content) live in `scripts/smoke-expectations.mjs`. Run it after `npm run build && npm start`.

## Architecture

Next.js 16 app (App Router, TypeScript), next-intl 4. Source in `src/`. Deployed as SSR on Cloudflare Workers via `@opennextjs/cloudflare` (`wrangler.jsonc`, `npm run preview` / `npm run deploy`). Each pull request gets its own preview worker (`.github/workflows/pr-preview.yml` → `https://pr-<n>-aubuscule.workers.dev`).

The site is organised around three pillars (Développement `/dev`, Design `/design`, Automation `/automation-ai`): see `docs/superpowers/specs/2026-12-19-refonte-trois-piliers-design.md` and the batch plan in `docs/superpowers/plans/2026-12-19-refonte-trois-piliers.md`.

- **Routing:** every page lives under `src/app/[locale]/` with locales `fr` (default), `en`, `nl` and `localePrefix: 'always'` (`src/i18n/config.ts`, `routing.ts`, `src/middleware.ts`). `/` redirects to `/fr`. Redirects for legacy paths are in `next.config.ts`.
- **Pages:** home hub (`[locale]/page.tsx`), `dev`, `automation-ai` (Forfait IA, do not change its copy or prices without Boris), `products/remplate` (+ `templates`, `faq`), `products/zones-tonales`, `design`. `/agency`, `/epk` and `/products` are gone: they redirect permanently (308) to `/design` and `/dev` via `next.config.ts` redirects, with a fast path in `worker.mjs` for the localized ones. `/products/[slug]` is a 404 shell. `blog` and `blog/[slug]` are noindex drafts.
- **Layouts:** `src/app/layout.tsx` (pass-through) and `src/app/[locale]/layout.tsx` (fonts via `next/font/google`, `<html lang>`, theme bootstrap script, `NextIntlClientProvider`, Nav, Footer, skip link). Route layouts carry `generateMetadata` (title, description, canonical, hreflang alternates) and JSON-LD.
- **Copy:** all user-facing text is in `src/i18n/messages/{fr,en,nl}.json`, one namespace per page or component. Every key exists in all three files.
- **Components:** `src/components/shared/` (Nav, Footer, ContactButton, Logo, Mark, Select, ThemeProvider, ThemeToggle) and one folder per section (`hub`, `dev`, `design`, `forfait-ia`, `products`), each with its own CSS file imported by its page.
- **Contact:** `ContactButton` is the single call to action ("Parler de votre projet"), linking to `BOOKING_URL` (cal.com). Site-wide constants (`SITE_URL`, `BOOKING_URL`, `INSTAGRAM_URL`, `LINKEDIN_URL`) are in `src/lib/site.ts`.
- **Styles:** `src/app/globals.css` imports `src/styles/` (`tokens.css`, `reset.css`, `shared.css`, `nav.css`, `footer.css`, `responsive.css`). Global CSS only, no CSS Modules. Light and dark themes via `[data-theme]`.
- **Navigation:** `Nav.tsx` (`'use client'`) exports `navLinks` and `isNavActive`; product pages count as the Développement pillar. Below 900 px the links and the Contact button move to a fixed bottom tab bar.
- **SEO:** `src/app/sitemap.ts` (paths × locales with hreflang), `src/app/robots.ts`.
- **`public/img/`** — photos and the Open Graph image.
- **Responsive breakpoints:** 899 px (tab bar), 719 px, 479 px.

## Design constraints

See `DESIGN.md` for the full token reference. Hard rules:

- Fonts: `Space Grotesk` (body/headings) + `JetBrains Mono` (labels/tags/numbers) only — loaded via `next/font/google`
- Accent: `var(--accent)` from `src/styles/tokens.css` (`#3c296d` light, `#bb9af7` dark) / `var(--accent-fg)` (`#ffffff` light, `#1a1b26` dark)
- `border-radius: 2px` on buttons, `3px` on cards — never pill-shaped
- `box-shadow: 0 1px 3px rgba(0,0,0,.07)` max — no heavier shadows
- **The brand mark is never modified.** `src/components/shared/Mark.tsx` (the eclipse: crescent + halftone) is used as is, wherever the mark appears. No edited copy, no change to its geometry, dots, masks or colours, no circles, construction lines, shapes or text laid over it, no crop, tilt or recolour outside the `inkColor` prop. In an illustration, draw the mark only by rendering `Mark`; never redraw it. To show it larger or elsewhere, render `Mark` unchanged
- No gradients (except the brand mark's ink, the home page starfield, and the solid buttons, which wear the mark's animated ink: `--brand-flow` in `tokens.css`, `@keyframes brand-flow` in `shared.css`; stills under `prefers-reduced-motion`), no emoji in UI, no coloured accents other than `--accent`
- Copy is written in the first person plural ("on" / "we" / "wij"), kept in fr, en and nl. The one exception is `/automation-ai` (Forfait IA), which stays in the first person singular ("je" / "I" / "ik")

## Screenshots

Playwright screenshots go in `tmp/` (gitignored). When taking screenshots via the playwright MCP, pass a `filename` of `tmp/<name>.png`.

## Sync

The design source lives at `claude.ai/design` project `2130ba76-3f7b-4724-a841-d913eb6ae028`. Use `DesignSync` to read component files or push an updated `DESIGN.md`.
