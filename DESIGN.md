---
name: Harshdeep Bilaiya — Portfolio
description: Relaxed "Butter & Plum" pastel road-trip — butter-cream paper, deep plum type and pill buttons, Outfit geometric sans, coral/teal accents, a scroll-driven low-poly journey scene with sea on the right, and an opt-in night theme.
colors:
  bg: '#fbf4dc'
  bg-2: '#f5ebcd'
  surface: '#fff9ea'
  surface-2: '#fbf2da'
  surface-3: '#f3e6c6'
  ink: '#3b1e45'
  ink-2: '#553360'
  muted: '#6e5478'
  accent: '#4a2255'
  accent-hover: '#5e2e6b'
  accent-2: '#177377'
  accent-ink: '#fff8e6'
  coral: '#b54b37'
  coral-pop: '#e9836c'
  warn: '#8a5a12'
  pastel-peach: '#ffd9c2'
  pastel-rose: '#f8c8c6'
  pastel-butter: '#fbe9b0'
  pastel-mint: '#c9ecd8'
  pastel-sky: '#c2e4f2'
  pastel-lilac: '#dcd2f5'
  pastel-sand: '#f5ddb0'
  night-bg: '#1d1329'
  night-surface: '#2a1d3d'
  night-ink: '#fbf2e2'
  night-accent: '#f6ce8e'
  night-accent-2: '#86d9d2'
typography:
  display:
    fontFamily: 'Outfit Variable, Avenir Next, Segoe UI, system-ui, sans-serif'
    fontSize: 'clamp(2.6rem, 6.4vw, 4.75rem)'
    fontWeight: 600
    lineHeight: '1.02–1.04'
    letterSpacing: '-0.028em to -0.032em'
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
    backgroundColor: 'rgba(255, 249, 234, 0.78)'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '0.7rem 1.5rem'
  card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
  badge:
    backgroundColor: 'rgba(255, 249, 234, 0.78)'
    textColor: '{colors.ink-2}'
    rounded: '{rounded.pill}'
    padding: '0.3rem 0.65rem'
---

## Overview

The visual world is **"Butter & Plum"** (Pastel Journey v2, 2026-12-31): a
butter-cream paper page with deep plum type and pill buttons, round geometric
Outfit display type, coral/teal accent pops, and a pastel low-poly road-trip
scene. Day is the default; a night theme (deep aubergine ground, cream ink,
butter-gold buttons) is one click away (moon/sun toggle in the header,
remembered in `localStorage`, applied before first paint). It replaces the
earlier cream/terracotta Fraunces "Pastel Journey" pass after the owner's
reference image.

The home page is the signature piece: a fixed, scroll-driven, top-down
low-poly world rides along the right 58vw while copy scrolls in a 66vw left
column that feathers into the scene. A coral car leaves a country lane, winds
through a forest and wildflower hills, then runs along the coast — sea and
beach on the **right** of the road — to a beach lookout at night. Camera
defaults are deliberately high and wide (`height 88, back 28, look −6,
fov 36, shift 7`) and live-adjustable from the **Tune scene** panel. On phones
the scene spans the viewport behind 70vw centred copy, with frosted paper
plates where text would otherwise sit on the picture.

## Colors

Every component reads semantic tokens from `src/app.css`; raw colour appears
only inside the token blocks and the scene palette.

- **Day ground `#fbf4dc` / `#f5ebcd`** — butter-cream paper with soft peach,
  lilac and mint ambient washes and 3.5% grain.
- **Surfaces `#fff9ea` → `#f3e6c6`** — cards, panels, inputs; warm cream.
- **Ink `#3b1e45`, ink-2 `#553360`, muted `#6e5478`** — plum text ramp;
  measured ≥ 5.9:1 on day grounds/surfaces (ink 13.1:1).
- **Accent plum `#4a2255`** — primary buttons, links, current nav, eyebrows,
  focus rings, selection; hover `#5e2e6b`; text on plum is `#fff8e6` (12:1).
- **Secondary teal `#177377`** — XP/AI indices, footer dot, progress-gradient
  partner, past trail dots (5.0:1).
- **Coral `#b54b37`** (text-safe, 4.74:1) and **coral-pop `#e9836c`**
  (decorative: monogram dot, positioning dot, scroll-cue dot, current trail
  dot, trail arrow, cursor dot).
- **Pastels peach / rose / butter / mint / sky / lilac / sand** — scene
  palette, monogram gradient, contact-panel wash, default decorative art;
  surfaces rather than text colours (on-pastel ink `#3b1e45`).
- **Warn `#8a5a12`** — draft / review notices only.
- **Night theme** (`:root[data-theme='night']`): ground `#1d1329`, surfaces
  `#2a1d3d` → `#40305a`, ink `#fbf2e2`, accent butter-gold `#f6ce8e`
  (accent-ink `#2a1630`), secondary `#86d9d2`, coral `#f29a82`; text/accent
  pairs ≥ 6.7:1; `color-scheme` switches with the theme.
- **Borders** — plum-tinted `rgba(59,30,69,.14/.30)` day,
  `rgba(251,242,226,.16/.32)` night.

## Typography

Display: **Outfit Variable** 600 (`@fontsource-variable/outfit`; fallbacks
Avenir Next, Segoe UI, system-ui), H1 `clamp(2.6rem, 6.4vw, 4.75rem)`
(home hero `clamp(2.7rem, 5.2vw, 4.5rem)` so the name holds one line beside the
scene), tracking −0.028 to −0.032em, line-height 1.02–1.04. H2
`clamp(1.9rem, 4vw, 3rem)`; card/section titles 1.25–2.05rem, weight 600.
Body: **Inter Variable** 1.0625rem / 1.65, measure ≤ 64ch. Eyebrows, badges,
meta strips and data labels: **JetBrains Mono**, uppercase and tracked, 13px
minimum (14px ≤720px). Fraunces and Space Grotesk are retired.

## The Pastel Journey scene

- **Engine:** `src/lib/scene/journey.ts` (procedural three.js, no external
  models or textures), lazily imported by `JourneyScene.svelte` after first
  paint (~145 KB gzip separate chunk; never blocks first render).
- **World:** faceted terrain (country quilt fields → forest → wildflower
  hills → sand beach → sea), a grey winding road with cream edge lines and
  white dashes ending on a round beach pad; instanced pastel pines, round and
  blossom trees, rocks, palms, beach umbrellas, towels, hay bales, ~190
  wildflower clusters along the road edges, drifting puffy clouds with ground
  shadows, animated turquoise sea, night fireflies. Coral car (`#ef8a76`,
  cream roof/stripe, plum glass, wheels, glowing headlights/taillights, beams
  at night) follows the arc-length route.
- **Coastal finale:** the last leg runs north along the coast around x≈0–4
  with the shoreline at x≈15–17 (on the right), a sand strip holding palms
  and umbrellas between road and water; the camera drifts right by `shift`
  on the finale, so the composition reads road left, beach middle, sea right.
- **Time of day:** eight keys over page scroll progress drive hemisphere and
  directional light colour/intensity, background, beam/firefly opacity and
  cloud colour (night is moonlit violet, not blue), plus CSS variables
  (`--dawn`, `--dusk`, `--night`, sun/moon arcs) for the DOM grading layers,
  stars grid, sun and moon orbs. Sunrise warm → day → golden → coral sunset →
  violet dusk → moonlit night.
- **Scene tuner:** a fixed "Tune scene" pill (bottom-right, icon-only on
  phones) toggles a compact panel with five live sliders — Camera height
  50–140 (88), Tilt back 0–60 (28), Look ahead −24–24 (−6), Zoom/FOV 26–50
  (36), Coast drift 0–24 (7) — with read-outs and "Reset to defaults".
  Values persist in `localStorage['journey-settings']`; defaults live in the
  three-free `src/lib/scene/settings.ts`.
- **Fallbacks:** the SVG poster (sunrise fields, winding road, sea, parked
  car) is always painted underneath. No JS → poster. Reduced motion → scene
  renders on scroll only, no ambient loop, no cloud/sea/firefly animation, and
  the home stacks stay plain lists. WebGL failure / context loss → poster.
- **Grading:** `.grade-dawn` / `.grade-dusk` soft-light washes, `.grade-night`
  plum-indigo multiply veil, star dots and orb glows, all
  `pointer-events: none`, inside the `aria-hidden` stage.

## Layout

- Inner pages keep the 1120px `.wrap`; home copy uses a 66vw left column with
  the header gutter and a fixed paper wash that feathers the scene in over the
  column's last third (transparent by 94% of the column).
- Home sections: 01 hero (eyebrow, name, role, positioning tag, lead, both
  CTAs, "Scroll — the journey begins" cue), 02 highlights, 03 featured
  projects, 04 AI list, 05 contact panel. **02 and 03 are pinned stacks:**
  each step is 100svh, its card (or row of two project cards) is sticky
  (XP top 24vh, work top 16vh) and cross-fades via `--stack-o`; 03 has two
  steps of two cards, then the "Browse all 8 projects" button in normal flow.
  The home footer is confined to the left 70vw on desktop (right-fading) so
  the night scene reaches the bottom edge; transparent on phones.
- Mobile (≤900px): scene full-viewport fixed behind; hero and XP copy 70vw
  centred, section headers / AI list 84vw frosted plates, 03 rows stay
  two-up with compact cards (86vw, wrapping badges) so a row fits one phone
  viewport; footer transparent over the stage's veil.
- Stacks are plain visible lists without JS or reduced motion (no pinning,
  no fade, no snapping).
- No visual scrollbars anywhere; wheel, touch and keyboard scrolling
  untouched.

## Motion & scroll

- **Scrolling is fully native** — wheel, trackpad momentum, diagonal gestures,
  touch, keyboard (space / arrows / PageUp-Down), scrollbar and pinch-zoom are
  never intercepted, prevented or re-animated by the site. No JS scroll
  writing, no scroll snapping, no custom cursor: the browser's default pointer
  and selection behaviour are left alone (`::selection` stays plum/cream).
  (Earlier passes tried an inertial wheel glide, idle settle-snaps and a
  custom cursor ring; all were removed as unreliable/finicky.)
- **Scroll-linked visuals are passive** — they only read scroll position on a
  rAF-throttled listener:
  - **Journey scene** on home: car position + time of day from page progress.
  - **Pinned stacks (02, 03):** each 100svh step pins its card/row; opacity
    `--stack-o` holds at 1 until the step's centre reaches the viewport centre
    and completes the hand-over within ~±0.025 viewport (≈22px) — so scrolling
    reads as a crisp snap-in-place, and a resting card is opaque unless you
    stop within that ~22px boundary.
  - **Reveal:** two-way fade over `clamp(160px, 30vh, 280px)` at each viewport
    edge (≈270px at 900px tall) plus a one-shot 70ms-staggered rise for
    `stagger` children. Cards on Work, Experience, About and Contact fade in
    as they enter from the bottom **and** fade back in from the top edge when
    scrolling up, and dim out past the top — smooth and clearly perceptible.
    The GitHub activity panel on home is wrapped in the same Reveal.
  - **Case-study prose (`RevealProse`):** each block of the Markdown body
    (heading, paragraph, list, quote…) is registered individually with the
    same fade engine, so paragraphs fade in/out one at a time while scrolling.
  - **Shared engine (`src/lib/reveal/fade.ts`):** one rAF-throttled scroll
    listener drives every registered node; opacity/offset are pure functions
    of each node's current viewport rect (no "seen once" state), so the fades
    behave identically on first load, client-side tab switches, Back/Forward
    and scroll restoration. Content in the upper part of the viewport is fully
    opaque; no-JS and reduced motion leave everything static. Route changes
    jump to top instantly (`html` has no `scroll-behavior: smooth`).
  - `SmoothScroll`-style glide and `SettleSnap`-style idle nudges are gone.
- **Reduced motion:** no stack fading (plain lists), no cue/trail-arrow
  animation, scene renders on scroll only; reveals static and visible.
- **No visible scrollbars:** scrollbars stay hidden by CSS
  (`scrollbar-width: none`, `::-webkit-scrollbar`); scrolling itself is
  untouched.

## Elevation & Depth

Cards: `0 22px 46px rgba(74,34,85,.13)` (hover lifts −4px, border brightens);
buttons lift with a plum-tinted shadow; night theme swaps to black at 45–55%.
Focus: 2px plum (butter-gold at night) outline + 3px offset + translucent
`--focus-ring`. No hard offset shadows, no gradient text.

## Shapes

Pills (999px) for buttons, badges, tags, filter chips. Cards 20px, inner
controls 12px, feature panels / XP cards / lightbox 26–28px, monogram 12px.
Icon buttons are 44px circles.

## Components

- **Header:** fixed 68px glass bar (butter-cream, blur, hairline border):
  peach→lilac monogram with coral dot, Outfit wordmark, underline-sweep nav
  in plum, 44px round theme toggle (moon in day, sun at night, label
  "Switch to night/day theme"), 44px menu button on phones. Mobile nav is
  always in the DOM; no-JS shows it and hides both buttons, with the header
  relative/above the fixed scene.
- **Buttons:** `.btn` (cream tint, plum border) and `.btn-primary` (deep plum
  fill, cream ink), pill, min-height 3rem.
- **Cards:** warm cream gradient, full border, Outfit title. Project cards
  keep the metadata strip above the title, status strip below tags, one
  stretched title link, clickable demo/repo links and the focus ring on the
  card. Only real screenshots carry the HTML `Screenshot` badge.
- **Experience cards (02):** descending index (`04 / 04` → `01 / 04`, order
  unchanged) plus a trail under each card — progress dots (past teal, current
  coral, upcoming hollow), a dashed connector and "Next ↓ {next company}"
  (last card: "End of the road") with a gently bobbing coral arrow.
- **Badges/tags:** mono pills, 13px desktop / 14px mobile, `nowrap`,
  `align-self: flex-start`; accent badge reserved for Live status.
- **Lightbox:** token backdrop (`rgba(59,30,69,.6)`) and `--control-bg`
  controls; full-bleed on phones; ≥44px SVG controls; focus trap, inert
  background, scroll lock.
- **Illustrations / favicon:** SVG previews use the Butter & Plum palette
  (cream panels, plum text, plum primary, teal secondary, amber caution);
  no Signal City cyan/magenta/obsidian remains.
- **Scroll progress line:** 2px teal→plum gradient at the very top.
- **Tab sub-header (`Subhead.svelte`, Work / Experience / About / Contact):**
  the full header (eyebrow, large h1, description, and the Work filter
  toolbar) sits at the top of the page and scrolls away like ordinary content
  with a one-time staggered entrance. Once it has scrolled up behind the
  fixed site header, a slim **fixed overlay bar** fades in under the header
  (53px with filters on desktop, 49–51px on phones; full-width, frosted
  `--header-bg`, hairline border, no description) showing only the heading —
  and, on Work, the filter chips on the right. Because the bar is an overlay
  and not a shrinking sticky block, nothing below it ever jumps or reflows.
  Only one copy of the filters is interactive at a time: the bar is
  `aria-hidden` + non-interactive while off, the in-flow toolbar becomes
  `inert` + `aria-hidden` while the bar is on; if a filter change shortens
  the page so the bar hides, focus is handed back to the matching in-flow
  chip. Without JS the bar never appears (header simply scrolls).
- **GitHub activity panel (home, between 03 and 04):** cream card titled
  "{total} contributions in the last year" with a 53-week heatmap of rounded
  cells (cream → teal ramp, coral-free), month + Mon/Wed/Fri labels, Less→More
  legend, "Created N commits in M repositories · last 30 days" with teal→plum
  bars per repo, a short recent-activity list with coral dots, a
  "github.com/codeabider ↗" pill and a snapshot-date footnote. Rendered from
  the build-time `src/lib/github-activity.ts` snapshot — no runtime requests.
- **Project-card video slot (commented):** a `TODO(video previews)` block in
  `ProjectCard.svelte` shows the exact `<video autoplay muted loop playsinline
preload="metadata" poster=…>` markup to drop in 20-second clips from
  `static/videos/projects/` (same 16:10 frame, `object-fit: cover`).

## Skills tab — "The Skill Trail" (2026-12-31)

An interactive, scroll-driven career story; a new nav tab (`/skills/`) rather
than a replacement for the existing About/Experience pages. Its own palette
sits inside Butter & Plum: pastel blue sky → butter → peach horizon, layered
hill tiles in sky blue, mint and meadow green with blossom trees and
wildflowers, a lavender road with cream dashes and a coral bicycle (plum
rider, butter helmet, flowers in the basket). The sun sets and the stars come
out as the ride reaches UBS and the finish line.

- **Seven stops:** Start line (h1 "10+ years, told as a weekend ride.", player
  card with LV 10+, and the owner's off-the-clock tags: weekend cyclist, PS5
  gamer, Kobo reader) → Level 01 Cognizant → Level 02 Globant → Checkpoint:
  The skill tree → Level 03 Nagarro → Level 04 UBS → Finish line ("Ten years
  in, still mid-ride.", strengths, route timeline incl. education, webinar /
  articles / talk, CTAs, Back to the start ↑).
- **Stacked default:** phone / no-JS / reduced motion get a static scene
  banner followed by seven paper cards (2-col on ≥900px stacked desktops).
- **Ride mode (desktop, ≥1024×736 or ≥1200×720, motion allowed):** a pinned
  100svh stage; native vertical scroll drives `--x` 0→6 through hold zones
  (the stop is centred and still to be read) and linear pans. The track of
  seven 100vw slides translates with `--x`; the landscape parallax layers,
  road dashes, wheels, crank, sun/moon and dusk/night washes read the same
  variable. The cyclist stays at bottom-left on the road; slide bottom padding
  keeps every card clear of the rider at all supported heights.
- **HUD:** frosted pill at top-right — `NN / 07`, stop name and 7 dot buttons
  (`aria-current="step"`), click to ride to a stop. Hidden outside ride mode.
- **Chapter cards:** paper card with mono kicker (`Level 0N · dates ·
location`), h2 company, role line, 2 resume-grounded paragraphs, "loot"
  chips and a case-study link; beside it an "Achievement unlocked" pastel card
  (tinted per role) with medallion icon, the resume's headline number
  (`100,000+`, `~50%`, `13 → 18`, `Svelte 3 → 5`) and a one-line caption.
- **The skill tree:** checkpoint slide with the resume's 12 technical skills
  in four branches (Web core, Frameworks, State & testing, Tools & 3D). Root
  pill ("Harshdeep · Senior Frontend Engineer · LV 10+") → CSS rail → branch
  hubs → leaf cards, each showing the skill name, rank in the resume's
  capitalisation, four diamond pips (Beginner 1 → Advanced 4) and a years bar
  labelled with the resume's years. Rank filter chips (All 12, Advanced 5,
  Proficient 3, Intermediate 3, Beginner 1) filter leaves/branches with
  `aria-pressed` and an `aria-live` count; rank labels are tone-coded (plum,
  teal, coral, amber). Legend cites the resume (Feb 2026).
- **Colour/typography:** Outfit/Inter/JetBrains Mono as elsewhere; scene
  colours are fixed (not UI tokens); UI stays token-driven, so night theme
  swaps cards/chips/text and adds a dark plate behind the hero copy.
- **Motion:** only two loops (slow cloud drift, small rider bob), both removed
  under reduced motion; wheels/crank/parallax/tints are scroll-linked and
  static in holds. Scroll is never intercepted; `window.scrollTo` runs only
  from explicit actions (HUD dots, skip link, back-to-start, initial hash) and
  keyboard focus rescue.

## Do's and Don'ts

- Do keep scrolling native and passive — never preventDefault wheel/touch or
  write scroll position from JS; do keep the default OS pointer and selection.
- Do keep day (butter-cream) as the default and night (aubergine) as an
  opt-in persisted toggle.
- Do preserve copy, links and buttons; added copy is limited to the scroll
  cue, `01 / 04` indices, the "Next ↓ … / End of the road" trail labels, the
  Tune scene panel, and the 03 lead ("scroll for the full set").
- Do keep every functional label ≥13px (14px on mobile), body measure
  62–70ch and touch targets ≥44px.
- Don't reintroduce Signal City colours, Space Grotesk, Fraunces, or the
  removed SignalField / AutoGallery / Parallax components.
- Don't load three.js eagerly, block first paint on the scene, or leave the
  scene without its poster fallback; don't regress the coastal sea-right
  composition or the scene tuner defaults.
- Don't invent metrics, links, roles or outcomes; don't publish phone, resume
  PDF, proprietary code or internal screenshots.
- Don't animate for reduced-motion users, and don't hide content when JS is
  off.
