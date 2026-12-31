---
name: Harshdeep Bilaiya — Portfolio
description: Relaxed pastel road-trip — warm cream paper, terracotta + iris accents, Fraunces display serif, a scroll-driven low-poly journey scene and an opt-in night theme.
colors:
  bg: '#fbf5ec'
  bg-2: '#f4eadf'
  surface: '#fffbf6'
  surface-2: '#faf1e7'
  surface-3: '#f1e4d8'
  ink: '#2e2a3f'
  ink-2: '#4c4763'
  muted: '#6a6482'
  accent: '#b4503a'
  accent-hover: '#9c4330'
  accent-2: '#6d5ba8'
  accent-ink: '#fff9f3'
  warn: '#8a5a12'
  pastel-peach: '#ffd9c7'
  pastel-rose: '#f7c6d0'
  pastel-butter: '#f9e7b5'
  pastel-mint: '#cdebdD'
  pastel-sky: '#c9e4f5'
  pastel-lilac: '#dcd3f6'
  pastel-sand: '#f6e3c3'
  night-bg: '#16152b'
  night-surface: '#211f3e'
  night-ink: '#f7f1e8'
  night-accent: '#f4a58f'
  night-accent-2: '#c7b8f7'
typography:
  display:
    fontFamily: 'Fraunces Variable, Iowan Old Style, Palatino Linotype, Palatino, Georgia, serif'
    fontSize: 'clamp(2.9rem, 7.2vw, 5.5rem)'
    fontWeight: 560
    lineHeight: '0.98–1.05'
    letterSpacing: '-0.02em to -0.028em'
  body:
    fontFamily: 'Inter Variable, system-ui, sans-serif'
    fontSize: '1.0625rem'
    fontWeight: 400
    lineHeight: '1.65'
  label:
    fontFamily: 'JetBrains Mono Variable, ui-monospace, monospace'
    fontSize: '0.8125rem'
    fontWeight: 400
    lineHeight: '1.4'
    letterSpacing: '0.12–0.14em'
rounded:
  sm: '12px'
  md: '20px'
  lg: '28px'
  pill: '999px'
spacing:
  '1': '0.5rem'
  '2': '1rem'
  '3': '1.5rem'
  '4': '2.5rem'
  '5': '4rem'
  '6': '6rem'
  '7': '8rem'
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.accent-ink}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.5rem'
  button-secondary:
    backgroundColor: 'rgba(255, 251, 246, 0.72)'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.5rem'
  card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
  badge:
    backgroundColor: 'rgba(255, 251, 246, 0.72)'
    textColor: '{colors.ink-2}'
    rounded: '{rounded.pill}'
    padding: '0.3rem 0.65rem'
---

## Overview

The visual world is **"Pastel Journey"**: a calm, classy road-trip in pastel
light. Day is the default — warm cream paper with terracotta and iris accents
and a Fraunces serif — and a night theme is one click away (moon/sun toggle in
the header, remembered in `localStorage`, applied before first paint). It
replaces the former "Signal City" cyberpunk identity entirely.

The home page is the signature piece: a fixed, scroll-driven, top-down
low-poly world rides along the right 58vw while copy scrolls in a 66vw left
column that feathers into the scene. A coral car travels from a country lane
through a forest, wildflower hills and finally a beach lookout while the light
goes sunrise → day → sunset → night (moon, stars, headlights, fireflies). On
phones the scene spans the viewport behind 70vw centred copy, with frosted
paper plates where text would otherwise sit on the picture.

Typography is the personality: Fraunces Variable (self-hosted, weights
100–900, used at 560–600) for display, headings and card titles; Inter
Variable for body; JetBrains Mono for eyebrows, labels, meta and numerals.
Headings use `text-wrap: balance`; body copy uses `text-wrap: pretty` and a 64ch
measure (`--measure`).

## Colors

Every component reads semantic tokens from `src/app.css`; raw colour appears
only inside the token blocks and the scene palette.

- **Day ground `#fbf5ec` / `#f4eadf`** — warm cream paper with soft peach,
  lilac and mint ambient radial washes and 3.5% grain.
- **Surfaces `#fffbf6` → `#f1e4d8`** — cards, panels, inputs; warm tints, never
  grey.
- **Ink `#2e2a3f`, ink-2 `#4c4763`, muted `#6a6482`** — text ramp; checked
  ≥ 5.1:1 on ground and surface tokens.
- **Accent terracotta `#b4503a`** — links, primary buttons, current nav,
  eyebrows, focus rings, selection. Text on accent is `#fff9f3` (4.84:1).
- **Secondary iris `#6d5ba8`** — quiet punctuation: numbers, tag dots, footer
  dot, scroll-progress gradient end. Contrast ≥ 5.2:1 on day grounds.
- **Pastels peach / rose / butter / mint / sky / lilac / sand** — scene
  palette, monogram gradient, contact-panel wash, default state of decorative
  art. They are surfaces, not text colours, except via `--on-pastel` (#2e2a3f).
- **Warn `#8a5a12`** — draft / review notices only.
- **Night theme** (`:root[data-theme='night']`): ground `#16152b`, surfaces
  `#211f3e` → `#343059`, ink `#f7f1e8`, accent peach `#f4a58f` (accent-ink
  `#2a1a1e`), secondary lilac `#c7b8f7`. All text/accent pairs checked
  ≥ 6.7:1. `color-scheme` switches with the theme.
- **Borders** — translucent ink `rgba(46,42,63,.12/.26)` day,
  `rgba(242,232,255,.14/.30)` night.

## Typography

Display: Fraunces Variable 560, `clamp(2.9rem, 7.2vw, 5.5rem)` (home hero
`clamp(2.9rem, 5.6vw, 4.9rem)` so the name holds one line beside the scene),
tracking −0.02 to −0.028em, line-height 0.98–1.05. Headlines:
`clamp(2rem, 4.2vw, 3.25rem)`. Card/section titles: Fraunces 600, 1.25–2.05rem.
Body: Inter Variable 1.0625rem / 1.65, measure ≤ 64ch. Labels, eyebrows,
badges, meta strips: JetBrains Mono, uppercase and tracked; minimum 13px
(14px ≤720px mobile).

## The Pastel Journey scene

- **Engine:** `src/lib/scene/journey.ts` (procedural three.js, no external
  models or textures), lazily imported by `JourneyScene.svelte` after first
  paint. ~143 KB gzip separate chunk; never blocks first render.
- **World:** faceted terrain (country field quilt → forest → wildflower hills
  → sand beach → sea), winding lilac-grey road ribbon with cream edge lines
  and butter dashes ending on a round beach lookout pad, instanced pastel
  pines, round/blossom trees, rocks, palms, beach umbrellas, towels, hay
  bales, drifting puffy clouds with ground shadows, an animated low-poly sea,
  and night fireflies. The coral car (`#f0816b`, cream roof + stripe, dark
  glass, wheels, glowing headlights/taillights, beams at night) follows the
  arc-length route.
- **Camera:** 44 units above the road, 15 behind, looking 4 ahead (`camK`
  rises on narrow stages so the car rides in the upper third above mobile
  copy).
- **Time of day:** eight keys over page scroll progress drive hemisphere and
  directional light colour/intensity, background, beam/firefly opacity and
  cloud colour, plus CSS variables (`--dawn`, `--dusk`, `--night`, sun/moon
  arc) for the DOM grading layers, stars grid, sun and moon orbs.
- **Fallbacks:** the SVG poster (sunrise fields, winding road, sea, parked
  car) is always painted underneath. No JS → poster. Reduced motion → scene
  renders on scroll only, no ambient loop, no cloud/sea/firefly animation, and
  the home experience stack stays a plain list. WebGL failure / context loss →
  poster (`is-live` removed).
- **Grading:** `.grade-dawn` / `.grade-dusk` soft-light washes, `.grade-night`
  multiply indigo veil, star dots and orb glows, all `pointer-events: none`,
  inside the `aria-hidden` stage.

## Layout

- Inner pages keep the 1120px `.wrap`; home copy uses a 66vw left column with
  the header gutter (`max(1.25rem, (100vw − 1120px)/2)`) and a fixed paper
  wash that feathers the scene in over the column's last third.
- Home sections: 01 hero (eyebrow, name, role, positioning tag, lead, both
  CTAs, "Scroll — the journey begins" cue), 02 highlights as a single pinned
  card per viewport (100svh steps, sticky at 27vh, `--xp-o` cross-fade driven
  by scroll; plain list without JS/reduced motion), 03 featured projects as a
  two-column grid (two cards per row, two rows), 04 AI list, 05 contact panel.
  Home footer is confined to the left 70vw on desktop (right-fading) so the
  night scene reaches the bottom edge; transparent on phones.
- Mobile (≤900px): scene full-viewport fixed behind; hero and XP copy 70vw
  centred, section headers/AI list 84vw frosted paper plates with blur, work
  cards 86vw single column; footer transparent over the stage's background
  veil.
- Inner pages: `.block` sections (6rem desktop / 2.5rem mobile), 1120px wrap,
  unchanged reading flow and scroll behaviour.
- No visual scrollbars anywhere (`scrollbar-width: none`,
  `::-webkit-scrollbar` hidden); wheel, touch and keyboard scrolling untouched.

## Elevation & Depth

Cards: `0 22px 50px rgba(92,60,48,.12)` (hover lifts −4px and border
brightens); large panels and pinned cards use the same warm shadow; night
theme swaps to black at 45–55%. Buttons lift with a soft terracotta shadow.
Focus: 2px terracotta (peach at night) outline + 3px offset + a translucent
`--focus-ring` halo. No hard offset shadows, no gradient text.

## Shapes

Pills (999px) for buttons, badges, tags, filter chips. Cards 20px, inner
controls 12px, feature panels / XP cards / lightbox 26–28px, monogram 12px.
Icon buttons are 44px circles.

## Components

- **Header:** fixed 68px glass bar (`--header-bg`, blur, hairline border):
  pastel-gradient monogram with terracotta dot, Fraunces wordmark, underline
  sweep nav, 44px round theme toggle (moon in day, sun at night, label
  "Switch to night/day theme"), 44px menu button on phones. Mobile nav is
  always in the DOM; no-JS shows it and hides both buttons, with the header
  static/relative above the fixed scene.
- **Buttons:** `.btn` (control-bg tint, border) and `.btn-primary` (terracotta
  fill, cream ink), pill, min-height 3rem, lift on hover.
- **Cards:** warm gradient surface, full border, Fraunces title. Project cards
  keep the metadata strip above the title, status strip below tags, one
  stretched title link, clickable demo/repo links and the focus ring on the
  card. Only real screenshots carry the HTML `Screenshot` badge.
- **Badges/tags:** mono pills, 13px desktop / 14px mobile, `nowrap`,
  `align-self: flex-start`; accent badge reserved for Live status.
- **Lightbox:** unchanged behaviour; theme-token backdrop (`--backdrop`),
  controls on `--control-bg`; full-bleed on phones; ≥44px SVG controls;
  focus trap, inert background, scroll lock.
- **Illustrations / favicon:** original SVG previews recoloured to the Pastel
  Journey palette (cream panels, ink text, terracotta signal, amber caution);
  no Signal City cyan/magenta/obsidian remains. `og-image.png` is the one
  remaining asset from the old world (not part of the site UI).
- **Cursor ("pastel pebble"):** small terracotta dot inside a trailing iris
  ring; opens and tints on interactive targets, shrinks on press; fine
  pointers without reduced motion only, starts `display: none` until JS
  activates it; native cursor always visible.
- **Scroll progress line:** 2px iris→terracotta gradient at the very top.
- **Wheel glide (`SmoothScroll`)** and **two-way section fade (`Reveal`)** on
  inner pages are unchanged (wheel-only inertial glide ~200ms on fine
  pointers; scroll-linked brighten/dim; no-JS and reduced motion static).

## Do's and Don'ts

- Do keep day as the default and night as an opt-in persisted toggle.
- Do preserve copy, links and buttons; the only home copy changes of this
  redesign are the scroll cue, the 03 lead ("scroll for the full set") and the
  XP card index labels.
- Do keep every functional label ≥13px (14px on mobile), body measure
  62–70ch and touch targets ≥44px.
- Don't reintroduce Signal City cyan/magenta/obsidian, Space Grotesk, or the
  removed SignalField / AutoGallery / Parallax components.
- Don't load three.js eagerly, block first paint on the scene, or leave the
  scene without its poster fallback.
- Don't invent metrics, links, roles or outcomes; don't publish phone, resume
  PDF, proprietary code or internal screenshots.
- Don't animate for reduced-motion users, and don't hide content when JS is
  off.
