# Aubuscule — Design Tokens & System Reference

---

## 1. Visual Theme & Atmosphere

An editorial studio identity built around three pillars: development, design and automation. The visual register is **monochrome print**, with a light and a dark theme — zero decorative elements, no gradients (except the home page mark and starfield), no illustration. Cards are surfaces lifted off a cool grey ground (deep ink-black in dark mode). Type does most of the work. The eclipse mark (crescent + trame pointilliste) is the only "image". Atmosphere: sober, confident, artisanal. Closer to a music imprint or gallery than a SaaS product. The restraint is intentional: the work shown carries the page.

**Confidence: HIGH**

---

## 2. Color Palette & Roles

Source of truth: `src/styles/tokens.css`. Light theme on `:root`, dark theme on `[data-theme="dark"]` (set before paint from `localStorage.theme` or `prefers-color-scheme`, toggled by `ThemeToggle`).

```
Token            Light      Dark       Role
--bg             #e1e2e7    #09080c    Page background
--surface        #ffffff    #1a1b26    Card surfaces
--surface-dark   #c4c8da    #16161e    Footer panel background
--ink            #3f3366    #c0caf5    Primary text, marks
--ink-soft       #584d7c    #9aa5ce    Body text, descriptions, footer text
--ink-mute       #695e88    #7982ab    Eyebrows, mono micro-labels, captions (≥ 4.5:1 on --bg and --surface)
--ink-dim        #9489b3    #292e42    Decorative only, never text
--ink-faint      #b1a7cc    #414868    Decorative only (strokes, dashes), never text
--hairline       #c4c8da    #1f1d2e    Section dividers, borders
--hairline-soft  #d0d5e3    #16161e    Input borders, tag borders
--heading-ink    #593c9d    = --ink    Bare h1–h6 only (reset.css); page headings set --ink
--accent         #3c296d    #bb9af7    Buttons, nav CTA, mark ink, active states
--accent-fg      #ffffff    #1a1b26    Text on accent backgrounds
```

The accent is a deep purple (`#3c296d`) in light mode and a light lavender (`#bb9af7`) in dark mode. It applies to the eclipse mark, the primary buttons, the nav Contact button and the active-link underline.

**Confidence: HIGH**

---

## 3. Typography Rules

**Families:**
- `Space Grotesk` (400/500/600/700) — Display, headings, body, UI
- `JetBrains Mono` (400/500) — Eyebrows, labels, tags, numbers, footer

**Modular scale (px):**

| Token       | Size   | Weight | Usage                        |
|-------------|--------|--------|------------------------------|
| --t-hero    | 58px   | 600    | H1 hero                      |
| --t-h2      | 38px   | 600    | Section titles               |
| --t-h2-sm   | 32px   | 600    | Smaller H2                   |
| --t-h3      | 21px   | 600    | Sub-section headers          |
| --t-sub     | 17px   | 400    | Hero subtitle                |
| --t-body    | 16px   | 400    | Body copy                    |
| --t-card    | 15.5px | 400    | Quote / card body            |
| --t-ui      | 15px   | 500    | Button, input, select        |
| --t-sm      | 14.5px | 400    | Small body                   |
| --t-label   | 12px   | 400    | Mono eyebrow (uppercase)     |
| --t-tag     | 11.5px | 400    | Mono specialty tags          |
| --t-micro   | 10.5px | 400    | Mono micro-labels            |

Letter-spacing: `-0.02em` to `-0.03em` on display type; `+0.1em` to `+0.22em` on mono uppercase labels. Line-height: `1.04`–`1.08` headings, `1.55`–`1.65` body.

**Confidence: HIGH**

---

## 4. Component Stylings

**Button — Primary**
```css
background: var(--brand-flow) 0% 50% / 200% 100% repeat-x; /* accent -> --hero-accent-2 -> accent, as the mark's ink */
animation: brand-flow 8s linear infinite;                 /* none under prefers-reduced-motion */
color: var(--accent-fg);   /* #ffffff light, #1a1b26 dark */
font: 500 15px 'Space Grotesk';
padding: 14px 24px;
border-radius: 2px;
border: none;
```

**Button — Secondary (ghost)**
```css
background: transparent;
color: var(--ink);
border: 1px solid var(--ink);
padding: 13px 22px;
border-radius: 2px;
```

**Button — Mono link**
```css
font: 400 12px 'JetBrains Mono';
letter-spacing: 0.1em;
text-transform: uppercase;
border: 1px solid var(--hairline-soft);
padding: 8px 12px;
border-radius: 2px;
```

**Nav CTA**
```css
background: var(--accent); /* #3c296d light, #bb9af7 dark */
color: var(--accent-fg);   /* #ffffff light, #1a1b26 dark */
font: 400 12px 'JetBrains Mono';
letter-spacing: 0.08em;
text-transform: uppercase;
padding: 9px 16px;
border-radius: 2px;
```

**Card**
```css
background: var(--surface);
border-radius: 3px;
box-shadow: 0 1px 3px rgba(0,0,0,0.07);
padding: 26px–32px;
```

**Input / Textarea / Select**
```css
background: transparent;
border: none;
border-bottom: 1px solid var(--hairline-soft);
padding: 9px 0;
font: 400 15px 'Space Grotesk';
outline: none;
/* focus: border-bottom: 1px solid var(--ink) */
```

**Tag / Specialty pill**
```css
font: 400 11.5px 'JetBrains Mono';
border: 1px solid var(--hairline);
border-radius: 2px;
padding: 5px 9px;
color: var(--ink);
```

**Nav**
```css
position: sticky; top: 0;
background: rgba(232,230,224,0.86);
backdrop-filter: blur(10px);
border-bottom: 1px solid var(--hairline);
```

**Confidence: HIGH**

---

## 5. Layout Principles

- **Max-width:** 1120px, centred with `margin: 0 auto`
- **Horizontal padding:** 40px (desktop)
- **Section rhythm:** `border-top: 1px solid var(--hairline)`, `padding: 72px 0`
- **Grid columns:** Hero = `1.15fr 0.85fr`; Services = `300px 1fr` (sticky label); Cards = `1fr 1fr`; Testimonials = `repeat(3,1fr)`; Contact = `0.8fr 1.2fr`
- **Gap scale:** 56px (hero gap), 48px (section content), 24px (cards), 20px (testimonials), 18px (grid items), 14px (stack items), 7px (tags)
- No horizontal scrolling; no full-bleed sections except the dark footer

**Confidence: HIGH**

---

## 6. Depth & Elevation

Only one elevation level in use:

```css
/* Level 1 — cards, form, person cards */
box-shadow: 0 1px 3px rgba(0,0,0,0.07);
border-radius: 3px;
```

No Level 2 (modals, dropdowns) defined yet. Separation is handled by hairline borders (`1px solid var(--hairline)`) rather than shadow stacking. The sticky nav uses `backdrop-filter: blur(10px)` as a depth cue — no shadow.

**Confidence: HIGH**

---

## 7. Do's and Don'ts

**Do:**
- Use `Space Grotesk` + `JetBrains Mono` exclusively
- Eyebrows in JetBrains Mono, uppercase, letter-spacing ≥ 0.16em
- Numbered sections (01, 02…) in mono faint
- Section dividers via `border-top: 1px` hairline, never a full rule element
- Italic pull-quotes with `border-left: 2px solid var(--hairline-soft)`
- Buttons at `border-radius: 2px` (not rounded pill)
- `border-radius: 3px` on cards only
- Use `--accent` (`#3c296d` light, `#bb9af7` dark) for primary actions and the mark ink
- Write copy in the first person plural ("on" / "we" / "wij"); only `/automation-ai` keeps the singular ("je" / "I" / "ik")

**Don't:**
- **Never modify or cover the brand mark.** The eclipse mark is `src/components/shared/Mark.tsx`, used exactly as is: no edited copy, no change to its geometry, dot pattern, masks or colours, no circles, construction lines, shapes or text over it, no crop or tilt. Only the `inkColor` prop may change its ink. `/design` shows the same standard mark as `/` and `/dev`
- No gradient backgrounds, gradient text, or glow effects. Exceptions: the animated gradient ink of the eclipse mark (`--hero-accent-1` to `--hero-accent-2` and back, 8 s), the same ink on the solid buttons (`.btn-primary`, `.nav-cta`, `.fia .btn--primary`, `.app-card-btn`, via `--brand-flow`; secondary and outlined buttons stay flat; still under `prefers-reduced-motion`), and the home page starfield
- No emoji anywhere in UI
- No deep shadows (`box-shadow` must stay ≤ `0 1px 3px`)
- No Inter, Roboto, Arial, or system-ui as fallback UI font
- No coloured accent other than `--accent` without explicit decision
- No decorative SVG illustrations beyond the shared illustration language (flat planes and dotted zones, `src/styles/illustration.css`, `src/components/shared/Dots.tsx`); the brand mark itself is never part of an illustration's drawing, only the standard `Mark` component

**Confidence: HIGH**

---

## 8. Responsive Behavior

Desktop-first at 1120px, with breakpoints in `src/styles/responsive.css` and the per-section CSS files:

- **≤ 899px:** hero grids collapse to a single column; nav links and the nav Contact button hide and a fixed bottom tab bar (Développement, Design, Automation, Contact) takes over (the header row needs about 880px); footer links are 44px tall
- **≤ 719px:** multi-column grids stack; page padding drops to 24px
- **≤ 479px:** padding drops to 20px

**Confidence: HIGH**

---

## 9. Home page (`/`): the patch bay

The home page only (`src/components/hub/`). Every other page keeps the rules above.

- **Composition:** the intro ends on a strip of three outputs (Automation, Développement, Design, as anchor links). One accent cable runs from the Automation output through the three pillar units to "Pour commencer". One column, 1040px max.
- **Faceplates:** each unit is a surface with a 32px side ear (18px below 480px) tinted `color-mix(in srgb, var(--accent) 9%, var(--surface))`, four screws in the ears and a perforated band (the dotted zone of the illustration language) where the cable lands. Flat: no bevel, radius 3px, the card shadow.
- **Cable:** 4.5px `var(--accent)`, a barrel plug in a round jack at each end, never across a unit's content. Each run below the first draws itself on scroll (`animation-timeline: view()`); it is complete without support for it and under `prefers-reduced-motion`. Below 720px the runs drop straight down.
- **Inside a unit:** heading and lead in `--ink`, then three channels with the same anatomy (visual, name, one sentence), equal widths, divided by hairlines and never boxed.
- **No eyebrows** on this page: the output strip names the pillars.

---

## 10. Agent Prompt Guide

**When generating UI for Aubuscule:**
- Accent is `var(--accent)`: `#3c296d` light, `#bb9af7` dark — use for primary buttons, nav CTA, and mark ink
- Accent foreground text: `var(--accent-fg)`: `#ffffff` light, `#1a1b26` dark
- Use the tokens of `src/styles/tokens.css` (`--bg`, `--ink`, …) — do not invent new colors
- Use `Space Grotesk` for all text; `JetBrains Mono` for labels, numbers, tags only
- Every section gets a mono eyebrow (uppercase, letter-spacing 0.22em) above the heading
- Cards: white, `border-radius: 3px`, `box-shadow: 0 1px 3px rgba(0,0,0,.07)` — nothing heavier
- Buttons: `border-radius: 2px`, never pill-shaped
- Eclipse mark (trame treatment, dotScale 0.45): ink = `var(--accent)` in nav/hero

**Reject / Avoid:**
- Gradient backgrounds or `background: linear-gradient(…)` anywhere (except the brand mark's ink, the solid buttons' `--brand-flow` and the home page starfield)
- Emojis as UI decoration
- `border-radius > 4px` on any non-circular element
- `font-family: Inter`, Roboto, or system-ui
- "AI slop" card patterns: left accent border + icon + stat number + label stacked
- Multi-level drop shadows or `filter: drop-shadow`
- Decorative SVG shapes beyond the shared illustration language; the eclipse mark is the `Mark` component, unmodified and never covered

**Confidence: HIGH** *(rules directly observable in source)*

---

*Extracted from: `Aubuscule — Services.dc.html`, `PersonCard.dc.html`, `ServiceCategory.dc.html`, `Mark.dc.html`, `Aubuscule — Charte.dc.html`*
*Implemented in: `index.html` (aubuscule-agency repo)*
*Date: 2026-06-24*
