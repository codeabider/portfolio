---
name: Harshdeep Bilaiya — Portfolio
description: Apple-product polish × cyberpunk: obsidian-blue surfaces, electric cyan signal, huge Space Grotesk type.
colors:
  obsidian: '#05070d'
  obsidian-2: '#070c18'
  surface: '#0b1222'
  surface-2: '#101a30'
  surface-3: '#18263f'
  ink: '#f4f7ff'
  ink-2: '#c6d2ea'
  muted: '#9db1d4'
  muted-dim: '#8ba0c4'
  signal-cyan: '#2fe6ff'
  signal-cyan-bright: '#6df0ff'
  spark-magenta: '#ff4fd8'
  caution-amber: '#ffb454'
  accent-ink: '#03212b'
  border: 'rgba(180, 205, 255, 0.14)'
  border-strong: 'rgba(180, 205, 255, 0.28)'
typography:
  display:
    fontFamily: 'Space Grotesk, Inter Variable, system-ui, sans-serif'
    fontSize: 'clamp(2.9rem, 7.5vw, 5.5rem)'
    fontWeight: 700
    lineHeight: '1.02'
    letterSpacing: '-0.03em'
  headline:
    fontFamily: 'Space Grotesk, Inter Variable, system-ui, sans-serif'
    fontSize: 'clamp(2rem, 4.5vw, 3.4rem)'
    fontWeight: 700
    lineHeight: '1.02'
    letterSpacing: '-0.035em'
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
    letterSpacing: '0.14em'
rounded:
  xs: '4px'
  sm: '10px'
  md: '18px'
  lg: '26px'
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
    backgroundColor: '{colors.signal-cyan}'
    textColor: '{colors.accent-ink}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.4rem'
  button-primary-hover:
    backgroundColor: '{colors.signal-cyan-bright}'
    textColor: '{colors.accent-ink}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.4rem'
  button-secondary:
    backgroundColor: '{colors.surface-2}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.4rem'
  card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
  badge:
    backgroundColor: '{colors.obsidian}'
    textColor: '{colors.ink-2}'
    rounded: '{rounded.pill}'
    padding: '0.3rem 0.65rem'
---

## Overview

The visual world is **"Signal City"**: an Apple-style product site dropped into a
cyberpunk night — deep obsidian-blue fields, one electric cyan signal, a sparing
magenta spark, and type at product-launch scale. It replaces the former
"Ink & signal" identity (ink-green, ivory, Fraunces serif, lime accent) entirely.

The physical scene: a recruiter or peer engineer scanning on a phone or laptop,
often at night, in limited time. Dark surfaces keep the site calm at a glance;
the cyan is reserved for what is current, actionable, or alive. Motion is
scroll storytelling — an inertial wheel glide on fine pointers, pinned/sticky
framing, horizontal snap galleries, staggered reveals and subtle parallax.
Touch, keyboard, scrollbar and programmatic scrolling are never intercepted,
and none of this animates for `prefers-reduced-motion`.

Typography is the personality: Space Grotesk (self-hosted variable font,
weights 300–700) at huge, tight sizes for display; Inter Variable for body;
JetBrains Mono only for data, labels, numerals and code. Headings use
`text-wrap: balance`; body copy uses `text-wrap: pretty` and a 64ch measure
(`--measure`, in the 62–70ch band).

## Colors

- **Obsidian `#05070d` / `#070c18`** — page ground and header/footer fields.
- **Surfaces `#0b1222` → `#18263f`** — cards, side panels, inputs; always tinted
  blue, never grey.
- **Ink `#f4f7ff`, ink-2 `#c6d2ea`, muted `#9db1d4`, muted-dim `#8ba0c4`** — text
  ramp; all verified ≥ 5.7:1 against every surface token (muted-dim only on
  surfaces, never on accent).
- **Signal cyan `#2fe6ff`** — primary actions, current nav, focus rings, selection,
  data accents, and the one accent badge meaning "live" (on project detail
  headers). Provenance/kind labels (`Screenshot`, project kind) and the
  `Local-only` note stay neutral outline badges. Text on cyan is always
  `--accent-ink` `#03212b`.
- **Spark magenta `#ff4fd8`** — punctuation only: monogram dot, one pulse path in
  the hero canvas, a few section glows. Never a body-text color on light.
- **Caution amber `#ffb454`** — draft / review notices only.
- **Borders** — translucent blue `rgba(180,205,255,.14/.28)`, full borders only;
  no one-sided accent bars.

## Typography

Display: Space Grotesk 700, `clamp(2.9rem, 7.5vw, 5.5rem)`, letter-spacing
−0.03em, line-height 1.02, balanced wraps. Headlines: same family,
`clamp(2rem, 4.5vw, 3.4rem)`. Body: Inter Variable 1.0625rem / 1.65, measure
capped at 64ch (`--measure`) for prose, lists and leads. Labels, badges and
eyebrows: JetBrains Mono, uppercase, tracked; tags and metadata strips stay
mono in mixed case — minimum 13px (14px at ≤720px). Numerals in timelines and
flow steps are mono data, intentionally.

## Layout

- Max content 1120px, wide galleries 1280px; generous vertical rhythm
  (sections 6rem desktop / 2.5rem mobile, more space above headings than below).
- Apple-style storytelling: sticky proof framing on the home timeline,
  horizontal `scroll-snap` galleries with a labelled `Auto-scroll` toggle
  (auto-start only on fine pointers and wide screens; touch/narrow starts
  still; any manual scroll/drag turns it off; reduced motion keeps it off),
  staggered section reveals (children cascade 70ms apart; only when JS is on
  and motion is allowed), parallax drift via transform-only `--drift-y` (≤18px).
- No visual scrollbars anywhere (`scrollbar-width: none`, `::-webkit-scrollbar`
  hidden) — wheel, touch and keyboard scrolling are untouched.
- Fine circuit-grid backdrop (`.grid-bg`) and blurred radial glows on display
  sections; subtle fixed film grain at 4% opacity.

## Elevation & Depth

Cards: `0 24px 60px rgba(0,0,0,.55)` on hover, lifting −4px with a border
brighten. Buttons: soft cyan-tinted shadow on hover. Focus: 2px cyan outline
+ 3px offset + `rgba(47,230,255,.18)` ring. No zero-offset colored halos and
no hard offset shadows. Glows are blurred radial washes, never rings.

## Shapes

Pills (999px) for buttons, badges, tags, chips. Cards 18px, inner controls
10px, large feature panels 26px. Icon buttons are 44px circles minimum.

## Components

- **Header:** fixed glass bar (68px), cyan monogram with magenta dot, underline
  sweep on nav hover, current page in cyan. Mobile menu is always in the DOM:
  CSS shows it with `.menu-open`, and `@media (scripting: none)` shows it and
  hides the button so no-JS visitors can navigate.
- **Buttons:** `.btn` secondary (surface tint, border) and `.btn-primary`
  (cyan fill, dark ink), min-height 3rem, lift on hover.
- **Cards:** gradient surface, full border; project cards use a metadata strip
  (categories, timeframe) above the title and a status strip (status, kind,
  local-only note) below the tags — never overlay badges on images. Only real
  screenshots get a neutral HTML `Screenshot` badge; illustrations carry their
  baked-in "Illustrative preview" caption and the page caption below the
  image. One stretched title link per card; demo/repo links stay clickable
  above it; the focus ring is drawn on the card.
- **Badges/tags:** mono pills, 13px desktop / 14px mobile, `white-space: nowrap`,
  `align-self: flex-start`. Draft uses amber; a neutral badge is used for
  "Local-only · no public repo".
- **Lightbox:** full-bleed dialog on phones (image spans the full viewport
  width and the dialog hugs the content, no empty letterbox bands; in
  landscape the image shrinks inside its box with `object-fit: contain`);
  on desktop the dialog widens up to 1400px so it is larger than the 1120px
  inline preview; ≥44px circular SVG controls, counter/arrows only for
  multi-image galleries, caption below the image carries the kind label,
  focus trap + inert background + scroll lock.
- **Gallery / illustrations:** original SVG previews use the Signal City
  palette (obsidian panels, ink text, cyan signal, amber caution); no lime,
  ivory, olive or copper remains.
- **Cursor ring:** fine-pointer, non-reduced-motion supplement only; native
  cursor always visible. Hidden on touch.
- **Scroll progress line:** 2px cyan line fixed across the very top of the
  viewport, scaleX-driven from scroll position; hidden when a page does not
  scroll; decorative.
- **Wheel glide (`SmoothScroll`):** wheel/trackpad input is eased into an
  inertial momentum scroll (~200ms time constant, exact landing on target) on
  fine pointers only. Touch panning, keyboard scrolling, scrollbar drags,
  anchor jumps, SvelteKit navigation, horizontal gallery gestures, zoom and
  the lightbox-locked page are never intercepted; reduced motion disables it.
- **Two-way section fade (`Reveal`):** content brightens entering from below
  (26px travel over a 140–320px edge zone) and dims as it leaves above, fully
  scroll-linked and reversible. Content already on screen when the page loads
  never fades in (the first viewport is never half-dimmed); child cascades
  fire once on first visibility; without JS or with reduced motion everything
  is static and visible.
- **Selection / focus / caret:** cyan selection with dark ink, cyan focus ring,
  cyan text caret.

## Do's and Don'ts

- Do lead with employer credibility on the home page; keep AI as the applied
  second act. Do label illustrations, drafts and local-only projects honestly.
- Do keep every functional label ≥12px (13–14px in this system), body measure
  62–70ch, and touch targets ≥44px.
- Don't restore lime, ivory, Fraunces, or "Personal project" artwork overlays.
- Don't use gradient text, glass as mere decoration, one-sided accent bars,
  or emoji/unicode glyphs as icons (authored SVG only).
- Don't invent metrics, links, roles or outcomes; don't publish phone, resume
  PDF, proprietary code or internal screenshots.
- Don't animate for reduced-motion users, and don't hide content when JS is off.
