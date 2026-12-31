# Model Handoff

## Current state

- Branch **`feat/pastel-journey-redesign`** (cut from `main` at `9425bfe`),
  built and verified; nothing pushed or deployed (no remote). `resume/` stays
  untracked/gitignored.
- **Pastel Journey redesign complete on this branch (2026-12-31):**
  - Plan + deps (`three`, `@fontsource-variable/fraunces`, `@types/three` as
    dev deps) — `0f724f7`.
  - M1 design foundation — `b1912ac`: day-default pastel tokens + night
    override set (`data-theme="night"`), Fraunces display, theme toggle in
    header (persisted, pre-paint script in `app.html`), "pastel pebble"
    cursor, all components/routes migrated off hardcoded Signal City colours,
    Space Grotesk removed.
  - M2 journey scene — `388575f` (+ `dfec8a0` lint): `src/lib/scene/journey.ts`
    procedural three.js world + `JourneyScene.svelte` fixed stage with SVG
    poster fallback, lazy chunk (143 KB gzip), scroll-driven time of day,
    mobile camera adaptation; `SignalField` removed.
  - M3 home layout — `cbabc5a`: 01 hero + cue, 02 pinned single-card XP stack,
    03 two-up featured grid, 04 AI list, 05 contact panel, home footer in the
    left column on desktop / transparent on mobile; `AutoGallery` and
    `Parallax` removed; mobile paper plates + veiled full-screen scene.
  - M4 (this commit): SVG previews + favicon recoloured to pastel, no-JS
    header/cursor/theme-button fixes, dead CSS removed, Prettier on new files,
    full QA, docs (`DESIGN.md`, `README.md`, `PRODUCT.md`, `KNOWLEDGE.md`,
    `PLAN.md`, `TESTING.md`, `PROGRESS.md`, this file).
- Inner pages (Experience, case studies, About, Contact, Projects, detail, 404) changed in palette/typography only; their layout, behaviour, smooth
  glide and two-way reveal are unchanged.
- Final evidence: check 0/0, 17 tests, lint 0, `npm run build` +
  `BASE_PATH=/portfolio npm run build` green, BASE_PATH crawl 8 routes 200 +
  404 + 9 assets + 0 unprefixed, 18/18 route×viewport sweep clean, day/night
  screenshots reviewed, reduced-motion / no-JS / WebGL-off fallbacks verified,
  self-review findings fixed and re-verified (`TESTING.md` P1–P12 + review log).

## Current task

None — redesign delivered on the branch. Owner review/merge is the next human
step; do not push, publish or deploy without explicit instruction.

## Next task (optional follow-ups)

- Regenerate `static/og-image.png` in the Pastel Journey style (currently the
  old Signal City card; 1200×630, content test checks the PNG header).
- Owner visual QA on a real GPU phone/desktop (the scene was verified in
  headless Chrome with software WebGL); tune night-scene brightness or cloud
  count only if a real device shows a need.
- Consider an idle-callback or IntersectionObserver trigger for the scene
  chunk if first-load metrics matter beyond the current 80 ms deferred
  dynamic import.
- Merge `feat/pastel-journey-redesign` into `main` and push/deploy only when
  the owner confirms.

## Outstanding issues / owner-only items (MISSING_INFO.md)

- Case-study `needsReview` approvals, contact posture, optional local-project
  demos, push + Pages (all unchanged from `main`).
- `og-image.png` still in the previous palette.
- Known accepted quirks: night-theme home hero dims the DOM sun orb under the
  dark wash; three.js logs one caught `console.error` when WebGL is
  unavailable (poster fallback still renders).

## How to verify

- `npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build`, serve `build/` under `/portfolio/`
  and check routes, deep links and a missing path → 404.
- `npm run preview` (or `vite preview --host 127.0.0.1 --port 4173`) then use
  headless Chrome + CDP (helper pattern in `PROGRESS.md` notes; scripts live
  outside the repo) at 1440×900 and 390×844: wait for
  `.journey-stage.is-live`, sample scroll progress 0 → 1, and check
  `--night`, XP card opacities, `scrollWidth == innerWidth`, console logs.
- Restart the preview server after rebuilding; `vite preview` can otherwise
  serve stale hashed assets from memory.
