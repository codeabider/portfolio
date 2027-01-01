# Progress

## Current milestone

**"Signal City" redesign complete (2026-12-31)** — replaces the accepted "Ink & signal" build (`331ccb1`). Redesign M1 (foundation + shell), M2 (home), M3 (projects gallery + detail + lightbox), M4 (Experience, case studies, About, Contact, 404) and M5 (site-wide QA, cleanup, docs, fresh critique) are done. Fresh dual-agent re-critique: **32/40** (was 28/40), 0 P0; its 1 P1, 1 P2 and 10 P3 findings were fixed and re-verified (see `CRITIQUE.md` bottom and "Re-critique fixes" below). Checks green on the final tree; nothing pushed or deployed — owner actions only. See the redesign entries at the bottom of this file and `MODEL_HANDOFF.md`.

## Log

- 2026-12-30 — Project docs scaffolded after reading `INSTRUCTIONS.md`, resume
  (`resume/Harshdeep Bilaiya_FrontEnd_10_YoE_Resume_Feb_2026.pdf`), local
  project folders in `/Users/harshdeep/Documents/webdev`, and the public
  GitHub profile (`codeabider`). Architecture and content plan recorded in
  `PLAN.md`.

## Verification (2026-12-30)

- `npm run check` — 0 errors, 0 warnings.
- `npm run test` — 12 passed (content integrity: 8 projects, unique slugs, required fields, valid categories, related slugs exist, gallery files exist, illustrations labelled, honest links, 4 case studies newest-first all needsReview, profile links, no phone/TODO/lorem/PDF, og-image 1200×630).
- `npm run lint` — exit 0.
- `npm run build` and `BASE_PATH=/portfolio npm run build` — both succeed; 17 prerendered `index.html` routes + `404.html`.
- BASE_PATH build: no unprefixed `href="/projects|experience|about|contact|favicon"` or `src` in HTML; all `/portfolio/`-prefixed; canonical/OG absolute.
- Served `build/` under `/portfolio/`: all 8 checked URLs 200; unknown path → HTTP 404 with the Svelte `404.html` fallback (client-rendered).
- CDP interaction checks: `?category=RAG` filter → aria-pressed=true, 2 cards, URL synced; lightbox opens, focus lands on close button, Esc closes.
- Headless screenshots (1440×900 + 390×844 via device emulation): home, projects, project detail, experience, case study, about, contact, 404. Fixed: "All 16" count bug (now 8), Reveal opacity fallback. 390px: scrollWidth == innerWidth, hamburger present.
- `build/` contains no PDF/resume files; `resume/` remains gitignored and untracked.
- Assets: 1 real screenshot (birthday-card, `?for=Alex` scene, +720px variant); 7 original SVG illustrations (local AI projects + workout-tracker/thank-you, whose live UIs gate behind sign-in/name input).

## Blockers

- None (owner review of case studies and optional asset upgrades tracked in MISSING_INFO.md).

## Remediation cycle 2 — final (2026-12-30)

- `prefixBase` now takes an explicit base (`basePath = base` default) and uses
  `/\b(href|src)="\/(?!\/)[^"]*"/g`, so bare `href="/"` is prefixed too.
  Tests exercise the `/portfolio` branch (`/x` → `/portfolio/x`, `/` →
  `/portfolio/`, protocol-relative/external/fragment unchanged, empty base
  no-op). Skip link added to the lightbox inert set (verified via CDP:
  inert while open, restored on close).
- Commit: `a30c58a`.
- Verification: check 0/0, test 16 passed (2 files), lint exit 0, build +
  BASE_PATH build green, 0 unprefixed internal links.

## Remediation cycle 1 — verification evidence (2026-12-30)

- `npm run check` 0 errors / 0 warnings; `npm run test` 14 passed (2 files);
  `npm run lint` exit 0; `npm run build` and `BASE_PATH=/portfolio npm run build`
  both succeed (17 routes + 404.html, no unprefixed internal links).
- CDP real-time checks against the BASE_PATH build served under `/portfolio/`:
  (a) `?category=RAG` → open Magical Companion → Back → Projects h1, 2 cards,
  URL `?category=RAG`, RAG pressed; Work nav → 8 cards, unfiltered.
  (b) Lightbox: opens with focus on Close preview, body scroll locked,
  background inerted; Shift+Tab and Tab stay inside dialog (disabled prev/next
  skipped); Esc closes, focus returns to trigger, scroll/inert restored.
  (c) JS disabled on `/about/`: `.reveal` computed opacity 1.
  (d) thank-you-note body text contains "Thank you, <name>!"; built HTML has
  no `<name>` element.
- Follow-up fix commits (filter prerender guard, lightbox focus/inert):
  see `git log` after `70a61f4`.

## Remediation cycle 1 (2026-12-30)

- [High] Projects filter: SvelteKit `goto(replaceState)` + URL-derived reactive
  filter (no native history.replaceState, no onMount seed). Lightbox: enabled-only
  focus trap, background `inert`, body scroll lock with restore, trigger focus
  return. Content tests made generic (counts ≥, current slugs present,
  `typeof needsReview === 'boolean'`) so adding projects / clearing review
  flags no longer breaks tests or deploys. Also: escaped `<name>` in Markdown,
  canonical derived from `profile.siteUrl`, section-prefix `aria-current`,
  lightbox reset on slug change, removed meaningless `aria-pressed`, softened
  overclaiming case-study verbs, `@media (scripting: none)` reveal fallback,
  markdown base-path prefixing + `srcSmallWidth`.
- Commit: see `git log` (remediation cycle 1). Verification below.

## Log (continued)

- 2026-12-30 — M1 committed: `5f9c5c6 feat: scaffold SvelteKit portfolio with typed content layer`.
- 2026-12-30 — M2–M4 committed: `25ce54d feat: complete all routes, assets, docs and GitHub Pages workflow` (includes check/test/lint/build fixes and the "All 8" + Reveal-fallback fixes).
- 2026-12-30 — Final verification as recorded above. git status clean at end of session.

## Final acceptance — orchestrator (2026-12-30)

- Independent review (`reviewer`): 1 High (projects filter history/state), 2 Medium (lightbox focus trap/inert/scroll lock; tests blocking documented workflow), plus Lows. All fixed by implementer in remediation cycles 1–2; focused re-review of the delta confirmed all prior findings resolved; the 2 new Lows in the delta were fixed in cycle 2.
- Final verification re-run by orchestrator on HEAD `331ccb1`: `npm run check` 0/0; `npm run test` 16 passed (content 12 + markdown 4); `npm run lint` exit 0; `npm run build` and `BASE_PATH=/portfolio npm run build` succeed; link crawl 17 routes + 404.html, 0 broken routes/assets, 0 unprefixed internal URLs; no PDF/phone in `build/`; `resume/` ignored and untracked; `git status` clean.
- CDP (real-time, `/portfolio` build): filter RAG → project → Back shows Projects + 2 cards + RAG pressed with `?category=RAG`; Work link unfilters; lightbox opens on Close with scroll locked + background inert (skip-link included), Tab/Shift+Tab trapped, Esc restores focus/inert/scroll; JS-disabled `/about/` reveals at opacity 1; `<name>` renders as code text; nav `aria-current` on detail pages; canonical/OG from `profile.siteUrl`.
- Review note for owner: browser Back/Forward in-page cache could not be exercised in headless Chrome; SvelteKit history handling was verified via `history.back()` and code audit.
- Total commits: 8 on `main` (`5f9c5c6`, `25ce54d`, `9851610`, `70a61f4`, `e190b43`, `a2a285e`, `a30c58a`, `331ccb1`) + this docs commit. Nothing pushed or deployed.

## Next steps

- Owner: review case studies (clear `needsReview` where approved — tests no longer require them to stay true), optionally supply article URLs / local-project demos; then push to `codeabider/portfolio` and enable GitHub Pages (see DEPLOYMENT.md). Remaining owner decisions are listed in MISSING_INFO.md.

## Impeccable init (2026-12-30)

- Captured durable product truth in `PRODUCT.md` (schema 1, platform `web`) from repo docs plus owner interview. Owner answers: all four listed audiences are intended together (not narrowed to one); positioning is **frontend-first, AI applied**; all proposed evidence, privacy, honest-link, review-flag, and no-push/no-deploy constraints confirmed.
- Build-path default for future new landing/showcase surfaces: **code-first** (owner choice), saved in `.impeccable/config.json` as `{"buildPath":"code"}`.
- Added `TESTING.md` assembled from recorded M1–M4 evidence (automated checks, browser scenarios, remediation history; B10 bfcache remains not verified) to complete the five project docs.
- Docs-only session: no UI, content, dependency, test, or build changes; verification was not re-run. Commit `f88a885`.
- `DESIGN.md` was intentionally not created; recording or replacing the visual world belongs to `document`/`new-work`.

## Impeccable critique — handoff target (2026-12-30)

- Dual-pass critique of the whole portfolio (independent design review + independent detector/browser evidence), docs-only: no site code, content, tests, or build changed. Committed report/evidence/handoff target in `CRITIQUE.md` (`f5adc11`); Impeccable archive at `.impeccable/critique/2026-12-30T14-05-26Z__src-routes.md` (gitignored runtime state).
- Result: design health 28/40, acceptable (one Fix-first issue caps the band); 24 findings — 1 Fix first (home order buries employer credibility; first employer ~4.8 desktop / ~7.9 mobile screens down), 11 Worth fixing, 12 Polish. New from detector: 10.88px functional labels on 5 pages (58 instances) and long lines on 4 more page types (17 instances); heading skip/stragglers matched review.
- Detector/browser evidence: source scan 0 findings on 19 files (regex-only caveat); 14 URL scans (7 valid pages × 2 viewports) → 167 raw findings across 10 rules; 404 URL scans refused by detector; overlay succeeded on 5 pages; 16 align + 16 optical runs → 0 confirmed misses (9 align hits all false positives after 1x crop inspection); 16 screenshots; 0 console errors/warnings, 0 failed requests, 0 horizontal overflow.
- Process notes: design-review subagent's report was recovered from the child session transcript after its handoff failed; subagent then stopped at owner request. Preview dev server (:4173) and live-server (:8400) stopped. Verification checks were not re-run (docs-only).
- Next: fixes deferred to a fresh session/model; start from `CRITIQUE.md` + `PRODUCT.md` and see `MODEL_HANDOFF.md`.

## Redesign M1 — Foundation + shell (2026-12-30)

- Replaced "Ink & signal" with "Signal City": obsidian-blue surfaces,
  electric cyan `#2fe6ff` + magenta spark `#ff4fd8`, Space Grotesk display
  (self-hosted variable, fetched via impeccable font-fetch, served from
  `static/fonts/` via `%sveltekit.assets%` so BASE_PATH resolves at any
  depth), Inter body, JetBrains Mono for data only. Favicon recolored.
- Global system in `src/app.css`: no visual scrollbars anywhere (wheel/touch/
  keyboard preserved), cyan `::selection`/focus ring/caret, 64ch measure,
  balanced headings / pretty paragraphs, motion + parallax tokens, `.grid-bg`,
  `.glow`, `.drift`, `.snap-gallery`, badges/tags 13px (14px mobile).
- New components: `Parallax.svelte` (IntersectionObserver + rAF, transform
  only, ≤18px, reduced-motion no-op) and `CursorRing.svelte` (fine pointer +
  non-reduced-motion only, native cursor kept).
- Header/footer rebuilt: glass 68px header, SVG menu icon, always-rendered
  mobile nav shown via `.menu-open` and via `@media (scripting: none)`
  (button hidden) — no-JS 390px navigation works. Footer hosting claim
  removed: "Built with SvelteKit · static site."
- Created `DESIGN.md` from the built tokens; updated `PLAN.md` design
  direction + redesign M1–M5.
- Verification: check 0/0, test 16 passed, lint exit 0, `npm run build` and
  `BASE_PATH=/portfolio npm run build` succeed; fonts resolve under
  `/portfolio/` at root and nested depths. `impeccable shot` home at
  1440×900 and 390×844 inspected — new world renders, mobile wraps cleanly
  (earlier plain `--window-size` capture used a wrong server root and was
  discarded). No-JS dump-dom against the `/portfolio/` build contains
  `#mobile-nav` with all 4 links and no hosting claim. Source detect: only
  advisories (grid backdrop is intentional blueprint surface; 4px focus
  radius) — no critical/high/medium. URL detect on home: eyebrow/kicker hits
  are the explicitly-ignored intentional advisories; hero lead line-length
  fixed by tightening the measure to 64ch.
- Next: M2 home redesign.

## Redesign M2 — Home (2026-12-30)

- New order: hero (compact, "Frontend-first, AI applied" positioning tag,
  no duplicated meta strip) → 02 proof/timeline (sticky intro on desktop,
  first employer UBS visible in the first viewport on desktop) → 03 featured
  snap gallery → 04 AI, applied (only non-featured: ai-agent-tutorial,
  workout-buddy, magic-wand) → 05 contact band. Strengths section removed.
- Featured rebalanced: workout-tracker + birthday-card (frontend-forward)
  and magical-companion + local-ai-observer (applied AI), in that order.
  Test updated to assert exactly those 4 featured.
- New `AutoGallery` component: scroll-snap track, prev/next + play/pause
  controls (44px), auto-advance pauses on hover/focus/pointer, when
  offscreen or tab hidden; stops for prefers-reduced-motion and is
  hidden under scripting:none. `Parallax` glows in hero/proof/contact.
- Verification: check 0/0, test 16 passed, lint exit 0, BASE_PATH build
  green. `impeccable shot` 1440×900 + 390×844: hero, first employer,
  gallery controls and first card render correctly; mobile wraps cleanly.
  URL detect 1440×900: 11 findings, all intentional advisories
  (eyebrow/kicker, numbered sections, em-dashes, grid backdrop) — no
  undersized text, line-length or straggler hits. Note: full-page
  capture shows Reveal-hidden below-fold text (capture artifact; reveals
  fire on scroll / tall viewport, as in the tall-viewport capture).
- Next: M3 projects gallery + detail + lightbox.

## Redesign M3 — Projects gallery + detail + lightbox (2026-12-31)

- **ProjectCard** (finishes the interrupted uncommitted change): `level` prop
  (index cards render `<h2>`, home/related stay `<h3>`); overlay badges removed;
  metadata strip (categories · timeframe), status strip (status, `Screenshot`
  badge only for real screenshots, neutral `Local-only · no public repo` badge
  when no repo/demo), one stretched title link per card (demo/repo links stay
  above it; clicks on the "View project →" affordance fall through to the
  title link), focus ring drawn on the card via `:has()` because `.card`
  clips overflow. `card-title` overridden to 1.35rem so index `<h2>` cards
  don't hit hero scale.
- **Projects index:** lead rewritten (no "each one local-first", no "the
  preview says so"): "A mix of local-first tools, applied AI and front-end
  builds — each documented honestly, including what is still pending.
  Local-only projects have no public repo, and their cards say so." Filters
  reduced 6 → 4 (All, Frontend, AI Agents, RAG; every project matches at
  least one); per-chip counts removed; `role="status"` line "Showing X of 8
  projects[ in <filter>]. Some projects appear under more than one category.";
  chips min-height 44px, pill radius kept on focus; `level={2}` passed. URL
  state (`?category=`), `aria-pressed`, keyboard activation, invalid-category
  fallback to All all preserved.
- **Project detail:** overlay kind badge + old zoom pill replaced by a single
  `Enlarge` affordance pill (SVG icon, 13px) at the image's bottom-right;
  caption sits below the image and carries the one honest label per image
  (no HTML "Illustrative preview" badge duplicating the SVGs' baked-in
  caption; no "Screenshot Screenshot …" doubling). Section `h2`s scaled down
  from hero size; `.subhead` gives 28px gap between the architecture diagram
  and "Data flow"; lists/decisions capped at 68ch with cyan markers; sidebar
  migrated to Signal City tokens; all `--sage`/`--copper` removed from this
  page; labels ≥13px.
- **Lightbox:** single-image galleries render no counter and no arrows (only
  Close, focused on open); multi-image renders `n / m` + prev/next, all
  44×44 circular icon buttons using authored SVGs (no unicode glyph icons);
  arrow keys only act when `items.length > 1`; on phones/landscape phones
  (≤640px wide or ≤500px tall) the dialog is full-viewport with the image
  `object-fit: contain` filling the space between toolbar and caption, so the
  Birthday Card preview grows from 356px inline to 390px in the dialog
  (displayed bitmap 390×244); desktop dialog 1040px / image up to 1008×630.
  Focus trap / background inert (header, footer, skip link, main children) /
  scroll lock / Esc / focus return / slug-change reset all retained.
- **ArchitectureDiagram + illustrations:** `--sage`/lime/copper/Georgia palette
  swapped to Signal City tokens (ink, surface ramp, cyan, amber, magenta-free),
  layer/note labels 13px, connector arrow is an SVG chevron instead of a
  unicode glyph. All 7 `illustration.svg` files recolored with the same
  mapping (no geometry/content edits; baked-in "ILLUSTRATIVE PREVIEW — NOT A
  SCREENSHOT" caption retained; serif chat labels → Helvetica Neue/Arial).
- **Verification (root build served at 127.0.0.1:4173, CDP + headless Chrome):**
  `npm run check` 0/0, `npm run test` 16 passed, `npm run lint` exit 0;
  `npm run build` and `BASE_PATH=/portfolio npm run build` succeed.
  BASE_PATH check: 9 routes (8 pages + unknown → 404 as expected), 34 internal
  assets fetched OK, 0 unprefixed internal URLs. Index 1440×900 & 390×844:
  H1 → 8×H2 card titles, 4 chips 44px tall, "Showing 8 of 8 …", 0 overflow,
  0 text <13px. Detail (birthday-card + magical-companion, both viewports):
  0 overlay badges, "Data flow" gap 28px, zoom hint 13px, 0 overflow, 0 text
  <13px. Lightbox mobile: dialog 390×844, displayed image 390×244 (vs 358px
  inline preview), only Close (44×44), focus stays on Close through Tab, Esc
  restores focus/inert/scroll. Lightbox desktop: dialog 1040×754, image
  1008×630. Multi-image branch exercised with a temporary 2-item gallery
  (reverted before commit): counter `1 / 2`, arrows 44×44, ArrowRight/Left
  navigate, Tab cycles Close → Previous → Next → Close, Esc closes. Filters:
  RAG → 2 cards (`?category=RAG`), Frontend (keyboard Enter) → 4 cards,
  AI Agents (keyboard Space) → 4 cards, `?category=Bogus` → All/8 cards, focus
  kept on the pressed chip, `?category=AI+Agents` URL sync. Reduced motion:
  reveals at opacity 1 with transition disabled.
- Commit: see `feat: redesign projects gallery, detail page and lightbox`.
- Next: M4 — Experience + case studies + About + Contact + 404.

## Redesign M4 — Experience, case studies, About, Contact, 404 (2026-12-31)

- **Token cleanup:** `--sage`, `--copper`, old green-black rgba borders and
  the lime accent shadow are gone from `src/`; all remaining pages/components
  now use `--muted` / `--muted-dim` / `--warn` and the Signal City surface
  ramp (grep clean across `src/` and `static/` SVGs).
- **Experience list:** timeline selectors are child combinators
  (`.timeline > li`, `.timeline > li::before`) so nested bullets no longer
  inherit the rail, dots, border or padding; `.role-head` aligns the badge to
  flex-start and uses `badge-warn` — "Draft · review" renders as a
  147×33px pill on desktop / 156×35px on mobile; summary, bullets, company
  note and teaser copy capped at `var(--measure)` (64ch); `.t-company` 13px;
  teaser `h2` scaled down from display size; cyan list markers.
- **Case-study pages:** removed the page-level "Outcomes" section (the body's
  own `## Outcomes` is now the single Outcomes H2), removed the duplicated
  "At a glance" and "Highlights" sidebar cards (sidebar keeps only the
  non-duplicative Technologies card); amber dashed review notice with
  `badge-warn` + flex-wrap; Architecture section heading scaled to section
  size; prose capped at 64ch; sidebar labels 13px.
- **About:** headline shortened to "Frontend depth, AI close by." (two
  balanced lines at 1440 and 390, no orphan); intro paragraph rewritten to
  add evidence-backed facts instead of repeating the lead (migrations
  Angular 13 → 18 / Svelte 3 → 5, monolith → micro-frontends, shared
  component libraries; Node.js mock server ~20% effort cut, Angular training
  for 15+ engineers, Svelte & SvelteKit webinar); Writing list gains
  "Not linked here yet — ask me for a copy or a link." and Talks gains "No
  recording or slides linked yet." (no links invented); new next-step band
  after Education linking to `/experience/` and `/contact/`; section h2s
  scaled to section size; intro, lists, notes and education copy at 64ch;
  writing titles balanced; cyan list markers.
- **Contact + CopyEmail:** failure message is cause-neutral ("Couldn't copy
  automatically — the address is selected, press Ctrl/Cmd + C.") and there is
  one live region only (the button label stays "Copy email", no `aria-live`
  on the button; status turns amber on failure and focuses + selects the
  input); input and full-width button are deliberately stacked (307px wide
  in the 360px card at 1440, 305px at 390) so nothing wraps unexpectedly;
  contact card `h2`s 1.35rem; note muted at 64ch; cards get cyan markers.
- **404:** no change needed — already uses Signal City tokens; verified H1 +
  three CTAs, 0 overflow, 0 sub-13px text.
- **Verification (root build, CDP headless Chrome at 1440×900 and 390×844):**
  check 0/0, test 16 passed, lint exit 0, build + BASE_PATH build green.
  Experience: badge pills 147×33 / 156×35, `.bullets li` ::before none,
  border-left 0, padding-left 0, 13px company label, 0 overflow, 0 text
  <13px, 0 long lines (64ch). Case study (UBS + Nagarro): one "Outcomes" H2,
  one sidebar card, review badge 147×33 / 156×35, 0 overflow, 0 text <13px.
  About: h1 two lines at both viewports, intro 686px (64ch), notes and
  next-step band present. Contact: 1 live region; mocked success → "Email
  copied to clipboard." with button label unchanged; mocked rejection →
  cause-neutral status, input focused with selection [0,19], status class
  `failed`; input/button stacked at both viewports; 0 overflow. 404: clean.
- Commit: see `feat: redesign experience, case study, about and contact pages`.
- Next: M5 — site-wide QA, cleanup, docs and fresh critique.

## Redesign M5 — Site-wide QA, cleanup, docs (2026-12-31)

- **Automated checks (final tree):** `npm run check` 0 errors / 0 warnings;
  `npm run test` 16 passed (2 files); `npm run lint` exit 0; `npm run build`
  and `BASE_PATH=/portfolio npm run build` succeed. BASE_PATH crawl: 8 routes
  return 200 under `/portfolio/`, unknown path returns 404 with `404.html`,
  34 internal assets fetched OK, 0 unprefixed internal URLs, 0 bad assets.
- **Site-wide CDP sweep (10 routes × 1440×900 + 390×844 = 20 combos):** every
  combo has 0 console errors/warnings, 0 failed requests, 0 horizontal
  overflow, 0 functional text below 13px, 0 heading-level skips, exactly one
  H1 and alt text on every image. (Navigating straight to `/404.html` on the
  static server logs one expected SvelteKit "Not found" console error because
  that URL is not a route — probe artifact only.)
- **No-JS at 390×844** (`/`, `/about/`, `/projects/`): `#mobile-nav` display
  block with Work / Experience / About / Contact links, menu button hidden,
  `.reveal` opacity 1, all 8 project cards present.
- **Keyboard / motion / hierarchy:** first Tab stop is the skip link; with
  `prefers-reduced-motion: reduce` reveals are at opacity 1 and `.drift`
  transform is `none`; first employer (UBS) top is 692px at 1440×900 (in the
  first viewport) and 1136px at 390×844 (~1.35 viewports, was ~7.9 screens);
  mobile home height 5599px (was 8742px).
- **Detector (`impeccable detect`):** source scan of `src/routes` +
  `src/lib/components`: 50 findings, all advisory (48 `design-system-font-size`
  off the DESIGN.md ramp, 1 `design-system-radius` 5px, 1 `design-system-color`
  shadow rgba), 0 warning/error. URL scans: 20 scans (10 routes × 2 viewports)
  → 52 raw findings: 26 warning + 26 advisory + 0 error. Remaining families:
  kicker-above-heading 16 + hero-eyebrow-chip 10 (the intentional eyebrow
  system, previously ruled), em-dash-overuse 8, nested-cards 8,
  numbered-section-labels 8, codex-grid-background 2 (intentional advisories).
  Gone vs the first critique: undersized-ui-text 58 → 0, line-length 17 → 0,
  skipped-heading 2 → 0, unbalanced-heading 5 → 0, straggler 42 → 0
  (`li { text-wrap: pretty }`, balanced About writing titles, balanced
  project caption), wrapped filter chip → 0. Total raw findings 167 → 52.
- **Alignment / optical (`impeccable measure`):** 16 align + 16 optical runs
  → 0 optical findings; 8 raw align hits, all the known intentional wordmark
  lockup (46.4px monogram+name vs page h1) on the 8 desktop pages. One real
  near-miss found and fixed on the way: at 390px the "Browse all 8 projects"
  button sat 4px left of the gallery hint; mobile `.snap-gallery` padding and
  `.gallery-hint` margin now both use the 1rem page gutter (re-measured 0).
- **Cleanup:** `README.md` rewritten for Signal City + self-hosted fonts;
  `PRODUCT.md` incumbent updated to Signal City; unused
  `@fontsource-variable/fraunces` uninstalled (package.json + lockfile);
  `static/og-image.png` regenerated as a 1200×630 Signal City card (Space
  Grotesk / Inter / JetBrains Mono, cyan + magenta, "Frontend-first, AI
  applied"); `PLAN.md` redesign milestones and stack font line updated;
  `DESIGN.md` component notes + 64ch measure updated. Stale-content grep on
  `build/`: no "each one local-first", "the preview says so", "hosted on
  GitHub Pages", "Clipboard unavailable", "Ink & signal", "Fraunces" or old
  palette; no PDF in `build/`.
- **Fresh critique:** dual-agent `/impeccable critique` re-run (independent
  design review + independent detector/browser pass, isolated sub-agents):
  **32/40** (was 28/40), heuristics 3/3/3/3/4/3/3/3/4/3, cognitive load 8/8,
  0 P0, 1 P1, 1 P2, 10 P3; all 24 prior findings verified fixed in rendering
  (lightbox enlargement only partial at review time). Full report and
  resolutions appended to `CRITIQUE.md`.
- Commit: see `chore: finish Signal City cleanup for docs, assets and wrapping`
  and `fix: address Signal City re-critique findings`.

## Re-critique fixes (2026-12-31, after the dual-agent re-critique)

- **F1 (P1) — no-JS mobile header covered the hero:** in
  `@media (scripting: none) and (max-width: 720px)` the header is now
  `position: static` and `main` has `padding-top: 0`. Verified at 390×844 with
  scripting disabled: header 347px flows above the page, H1 top 418px on `/`
  and 426px on `/about/` (below the header), reveals opacity 1, 4 nav links.
- **F2 (P2) — gallery autoplay/toggle:** AutoGallery auto-starts only on fine
  pointers and wide screens (touch/narrow starts still); any manual
  scroll/drag/pointerdown sets `auto = false` permanently until re-enabled; the
  toggle is now a visible "Auto-scroll" pill with constant name and
  `aria-pressed` (no contradictory label); hint names the button. Verified:
  desktop `aria-pressed=true`, scrollLeft 0 → 540px in 4.3s, 0 movement after
  toggle; pointerdown → `aria-pressed=false`; mobile starts `false` with
  scrollLeft 0 after 4.3s, pressing Play scrolls 348px.
- **F3 / B1 (P3) — lightbox enlargement:** phone dialog hugs its content
  (390×413 centered, painted image 390×243 vs inline 356×223, no letterbox
  bands; landscape 844×390 shows 430×268 inside the box); desktop dialog
  widened to 1400px → painted 1181×738 vs inline 1118×699 at 1440×900 (at
  1280×800 the inline preview already fills the viewport, so the lightbox
  cannot exceed it — recorded limit).
- **F4 (P3) — 44px targets:** wordmark 44×44, desktop nav links 44px tall,
  footer links 44px tall (menu button, gallery controls, lightbox controls
  already 44px).
- **F5 (P3) — DESIGN.md drift:** tags/metadata strips documented as mono mixed
  case; accent-badge meaning and lightbox/gallery behaviour updated.
- **F6 (P3) — no-JS filters:** `.toolbar` hidden under `scripting: none` with
  static note "All 8 projects are listed below; category filtering needs
  JavaScript." (verified display none/block, 8 cards).
- **F7 (P3) — accent badge meaning:** `Screenshot` badge neutral on cards;
  detail header kind neutral, accent only on status starting "Live"
  (birthday-card / workout-tracker accent, magical-companion none).
- **F8/F9 (P3) — Experience list:** duplicated summary paragraph removed from
  list cards; amber per-card badge replaced by a quiet muted mono
  "Draft · pending review" note (4 notes, color #9db1d4, 0 amber badges, 0
  summaries); amber notice stays on case-study pages; page lead still
  discloses.
- **F10 (P3) — Contact email card:** email link + compact "Copy" button on one
  line (link 171px + button 71×44, same row at 1440 and 390); readonly input
  only rendered after a failed copy (307px wide, focused, selection [0,19]);
  one live region; success leaves the input out of the DOM.
- **F12 (P3) — glosses:** "RAG = retrieval-augmented generation — answers
  grounded in your own documents." under the projects filters; home AI row now
  opens "Retrieval-augmented generation (RAG): …".
- **B2 — invalid filter URL:** `?category=Bogus` now normalises to `/projects/`
  (All pressed, 8 cards); `?category=RAG` deep link unchanged (2 cards).
- **F11 — hidden scrollbars:** accepted as a deliberate design decision
  (PLAN redesign M1, DESIGN.md); noted in `CRITIQUE.md`.
- **Re-verification after fixes:** check 0/0, test 16 passed, lint exit 0,
  build + BASE_PATH build green, BASE_PATH crawl clean (8 routes 200 + 404,
  34 assets, 0 unprefixed); site-wide CDP sweep 20/20 combos clean; source
  detect 52 findings all advisory; 20 URL scans → 52 raw findings (26 warning +
  26 advisory: intentional eyebrow system + intentional advisories; 0
  undersized-text / line-length / straggler / heading); 16 align + 16 optical →
  8 wordmark-lockup hits only, 0 optical.
- Commit: see `fix: address Signal City re-critique findings`.

## Writing & talk links from the resume (2026-12-31)

- Owner reported the Medium article links and the UINXT talk link were missing
  from the page and exist in the shared resume PDF. Extracted the six link
  annotations from the gitignored
  `resume/Harshdeep Bilaiya_FrontEnd_10_YoE_Resume_Feb_2026.pdf`
  (5 × `medium.com/p/…`, 1 × `youtu.be/k3PKQ8a1dtE`) and mapped each URL to
  its title by annotation order + link-rect width against title length. The
  YouTube link was independently confirmed via YouTube oEmbed ("UINXT 2021 -
  India Edition - Bonus Talk - Svelte", Globant). Medium blocks automated
  HEAD/GET (Cloudflare 403), so the five article URLs were verified from the
  PDF annotations only, not re-fetched.
- `src/lib/types.ts`: `WritingItem.href?`, new `TalkItem { title; href? }`,
  `Profile.talks: TalkItem[]`.
- `content/profile.ts`: the five writing items carry their Medium URLs; the
  UINXT talk carries its YouTube URL. The resume PDF itself is still not
  published — only the six public URLs were copied.
- `/about/`: Writing and Talks items render as external links
  (`target="_blank" rel="noopener noreferrer"`, accent cyan, `↗` aria-hidden)
  when `href` is present; the "Not linked here yet…" and "No recording or
  slides linked yet." notes now render only if an item lacks a link (so both
  are gone for the current content). Experience teaser updated: "Five
  technical articles on Medium and a UINXT 2021 India Edition bonus talk on
  Svelte, recorded on YouTube — all linked from the About page."
- Tests: new `writing and talks link to public sources` (≥5 writing items and
  ≥1 talk, each with a non-empty title and `https://` href) → **17 tests pass**.
- Docs: `MISSING_INFO.md` marks both Writing items done; `PRODUCT.md` open
  facts / evidence / known absences updated; `CONTENT_GUIDE.md` describes
  `href`.
- Verification: check 0/0, test 17 passed, lint exit 0, build OK; built
  `/about/` contains the 5 medium.com + 1 youtu.be links; CDP at 1440×900 and
  390×844: 6 external links with target/rel, 0 leftover notes, 0 overflow,
  0 text <13px; screenshots reviewed.
- Commit: see `feat: link Medium articles and UINXT talk from About`.

## Scroll feel upgrade — smooth glide + scroll story (2026-12-31)

- Owner asked for a fancier "slide scroll" feel. Options (smooth glide,
  slide-snap sections, both, animations only) were offered; owner chose
  **smooth glide + scroll story**, which keeps free-wheel reading and the
  spirit of "no scroll hijacking". After a first pass the owner said it felt
  unchanged and asked for **sections that fade in/out in both scroll
  directions** ("no v-scroll", i.e. keep native scrolling — approved).
- New `SmoothScroll.svelte`: wheel/trackpad input is eased into an inertial
  glide (exponential approach, ~200ms time constant, the last few px snap so
  the landing is exact). It intercepts wheel input only on fine pointers and
  only when reduced motion is off. Everything else stays native: touch
  panning, keyboard scrolling, scrollbar drags, anchor jumps, SvelteKit
  navigation (external scrolls sync the glide target), horizontal gestures
  over snap galleries, zoom (ctrl/meta/alt) and the lightbox-locked page
  (`body { overflow: hidden }` guard). Each frame scrolls with
  `behavior: 'instant'`, so the CSS smooth-scroll behaviour remains reserved
  for programmatic/keyboard scrolling.
  - **Float-precision fix:** Chrome floors fractional `scrollTo` targets, so
    the exponential tail stalled below 1px/frame. The component now tracks
    the ideal float position (`posY`) and issues rounded offsets, with
    momentum accumulating on the target (not the lagging position). Verified:
    a 360px wheel input glides 154 → 245 → 301 → 330 → 344 → 352 → **360**.
- New `ScrollProgress.svelte`: 2px cyan progress line fixed at the very top
  (above the header), scaleX-driven from scroll/resize on rAF; hidden when a
  page does not scroll (404); decorative (`aria-hidden`).
- `Reveal.svelte` rewritten as a **scroll-linked two-way fade** driven by one
  shared rAF loop: every Reveal's opacity/transform derives from its viewport
  position — brightens entering from below (26px travel over a 140–320px
  zone), dims as it leaves above, fully reversible in both directions.
  - CSS keeps content visible by default: without JavaScript or with
    reduced motion nothing is ever hidden (verified opacity 1 /
    `animation: none`).
  - **Initial-viewport rule:** content already on screen when the page loads
    (or restored mid-page, detected at mount + via a one-shot scroll check
    for >400px external jumps) is marked "entered" and never fades in, so
    the first viewport is never half-dimmed (protects the employer-timeline
    fix-first hierarchy) and visible text never sits below contrast
    thresholds. A CSS `view()`-timeline attempt was discarded: two
    animations fighting over `opacity` resolved inconsistently in Chrome.
  - The child cascade (stagger, 70ms steps) stays one-shot on first
    visibility; the projects grid column delays (0ms/90ms) remain.
- Verified (CDP, headless Chrome): glide progressive with exact landing;
  fade evidence on a section block: entry 0.221 → 0.687 → 1 while entering,
  steady 1, exit 0.32 → 0 while leaving (scroll-linked, reversible);
  reduced motion jumps natively; horizontal `deltaX` over the gallery moves
  only the track; keyboard/lightbox unaffected; progress bar 0 → 0.52 →
  (bottom) 1; mobile first-viewport fully opaque at load.
- Regression: check 0/0, 17 tests, lint exit 0, build + `BASE_PATH=/portfolio`
  build and crawl clean (8 routes + 404, 34 assets, 0 unprefixed); site-wide
  CDP sweep 20/20 combos clean; detector source scan 52 advisory-only
  findings; 20 URL scans → **38 raw findings** (20 warning + 18 advisory,
  0 error): intentional eyebrow system (hero-eyebrow-chip 10 +
  kicker-above-heading 10) and intentional advisories (em-dash 8,
  numbered-section-labels 8, grid background 2) — the 7 transient
  low-contrast warnings seen with an earlier mid-fade draft are gone after
  the initial-viewport rule; no undersized-text / line-length / heading /
  straggler findings. `measure align`/`optical` not re-run (motion-only).
- Commits: `feat: smooth glide scrolling and scroll-story motion` (a8dca91)
  and the follow-up checkpoint commit (see git log).

## Pastel Journey M1 — Design foundation (2026-12-31, branch `feat/pastel-journey-redesign`)

- Branch cut from `main` at `9425bfe`; planned in `0f724f7` (+ `three`,
  `@fontsource-variable/fraunces` installed as dev deps for Vite bundling).
- `app.css`: day-default "Pastel Journey" tokens (warm cream `#fbf5ec`,
  terracotta accent `#b4503a`, iris `#6d5ba8`, pastel peach/rose/butter/mint/
  sky/lilac/sand) + `:root[data-theme='night']` override set; Fraunces Variable
  display, Inter body, JetBrains Mono labels; contrast checked ≥4.5:1 for all
  text/accent pairs in both themes.
- `app.html`: Space Grotesk `@font-face` removed (static/fonts deleted),
  pre-paint theme bootstrap from `localStorage.theme`, theme-color updated.
- `+layout.svelte`: theme toggle (🌙/☀️ SVG, 44px, label reflects action),
  persists + navigates; header/monogram/nav/footer restyled via tokens.
- `CursorRing.svelte`: new "pastel pebble" pointer — trailing iris ring +
  inner terracotta dot, opens/tints on interactive targets, shrinks on press;
  hidden for coarse pointers and reduced motion; native cursor kept.
- Hardcoded Signal City colours replaced with tokens in `ScrollProgress`,
  `Lightbox`, `ArchitectureDiagram`, `AutoGallery`, `ProjectCard`,
  `projects/+page`, `projects/[slug]/+page`, `experience/[slug]/+page`.
- Verified (CDP, build served on 4173): day/night screenshots of About,
  Contact, Experience, Projects, project detail, case study, 404 at 1440×900
  and mobile 390×844 day/night — 0 horizontal overflow, 1 H1 each; toggle
  day→night sets `data-theme=night` + localStorage + label + theme-color,
  survives client nav and reload; Fraunces renders; check 0/0, 17 tests, lint
  0, build green.

## Pastel Journey M2 — 3D journey scene (2026-12-31)

- `src/lib/scene/journey.ts`: procedural three.js low-poly world (no external
  assets): faceted terrain with country quilt fields → forest → wildflower
  hills → sand beach → sea; winding road ribbon with lines and centre dashes
  ending on a beach lookout pad; low-poly coral car (roof stripe, glass,
  wheels, headlights, taillights, night headlight beams); instanced pines,
  round/blossom trees, rocks, palms (instanced trunks + fronds), beach
  umbrellas + towels, hay bales; drifting multi-puff clouds with ground
  shadows; animated low-poly sea swell; night fireflies. Camera rides 44
  units above the road, 15 behind, looking 4 ahead.
- Time-of-day keys over page scroll progress: sunrise → day → golden day →
  sunset → dusk → night, driving hemisphere + directional light, background,
  beam/firefly opacity, cloud colour, plus CSS vars (`--dawn`, `--dusk`,
  `--night`, sun/moon arc) for DOM grading, stars, sun and moon orbs.
- `JourneyScene.svelte`: fixed stage (58vw right on desktop with left
  feather mask; full-viewport on ≤900px), lazy dynamic `import()` of the
  scene chunk (~143 KB gzip `three`) after first paint, inline SVG sunrise
  poster shown until live / for no-JS / on WebGL failure or context loss,
  reduced motion renders on scroll only (no ambient loop).
- Verified (CDP 1440×900 on the built site, old home still wrapping it):
  `is-live` reached, 0 console errors; stage frames at scroll 0/30/50/68/80/
  90/100% show car advancing, country → forest → wildflower hills → coast,
  sunrise → sunset → moonlit night; fixed two road ribbon/dash/pad windings
  found by screenshot (faces were culled) and handled; beams narrowed; night
  lights raised; check 0/0, lint 0, build green.
- SignalField (canvas hero) is superseded by the scene and removed from home.

## Pastel Journey M3 — Home journey layout (2026-12-31)

- `src/routes/+page.svelte` rewritten around the fixed scene:
  01 hero (eyebrow, name, role, positioning tag, lead, both CTAs, new
  "Scroll — the journey begins" cue with animated line), 02 highlights as a
  single-card pinned stack (each step 100svh, card sticky at 27vh, per-step
  `--xp-o` cross-fade on rAF scroll; JS + non-reduced-motion only — otherwise
  a plain visible list), 03 featured projects as a 2-column grid (4 cards,
  2 rows; lead updated from "scroll the gallery, or let it drift" to "scroll
  for the full set", the only necessary copy change), 04 AI list, 05 contact
  panel, global footer. All other copy, buttons, links and hrefs preserved
  (DOM check: 0 missing strings, 0 missing hrefs, 4 xp cards with 4 case
  study links, 3 AI links, 4 project cards).
- Left text column 66vw desktop with a fixed paper-wash gradient so copy
  stays legible while the scene feathers in over the column's last third;
  scene fixed right 58vw. Mobile ≤900px: scene full-viewport behind, copy
  70vw centred for hero + XP cards, 84vw frosted "paper plates" for section
  headers / AI list, project cards 86vw; footer transparent on home so the
  stage's veil fades into it.
- Layout: home footer gets `.is-home` — on desktop confined to the left 70vw
  with a right-fading background so the night beach scene survives to the
  bottom edge; mobile footer transparent.
- Removed now-unused `AutoGallery.svelte`, `Parallax.svelte` (and the stale
  `.drift` CSS note kept harmless).
- Scene camera/aim: on narrow stages (`camK = clamp(0.95/aspect, 1, 1.75)`)
  the camera rises and aims behind the car so it rides in the upper third
  above the mobile copy; mobile mask/veil adjusted (scene visible to ~58%,
  bg from 58%).
- Verified (CDP, build on 4173): desktop 1440×900 at p=0/.15/.30/.45/.60/
  .75/.88/1 — 0 overflow, 2 columns of 357px cards, exactly one XP card at
  opacity 1 at p=.15/.30/.45, sunrise hero → forest XP cards → sunset
  projects → night AI list → night beach finale with moon, stars, palm,
  headlights and contact panel + footer in the left column; mobile 390×844
  at p=0/.20/.36/.62/.76/.86/1 — 0 overflow, car at top-centre in the hero,
  XP card readable, frosted AI plate legible, still one card per step; no
  console errors. check 0/0, lint 0, build green.

## Pastel Journey M4 — Palette consistency, fallback fixes, QA and docs (2026-12-31)

- Palette consistency: all 7 original SVG project previews recoloured from the
  Signal City hex/rgba set to the Pastel Journey tokens (cream panels, ink
  text, terracotta signal, iris/amber sparingly; geometry and baked-in
  "illustrative preview" labels unchanged); `favicon.svg` redrawn as a
  pastel peach→lilac tile with serif HB and terracotta dot. Grep for every
  old token in `src/ content/ tests/ static/` is clean. `og-image.png` is the
  one asset left in the old style (owner follow-up).
- Dead code removed after M3: `.snap-gallery`, `.grid-bg`, `.glow`, `.drift`
  CSS and `--grid-line`/token remnants; new files formatted with Prettier.
- QA (CDP, built site + preview server):
  - 9 routes × 2 viewports (1440×900, 390×844) = 18/18 clean: 0 overflow,
    1 H1, 0 images without alt, Fraunces on every H1, 0 console errors.
  - Theme toggle (M1) re-checked; night-theme home screenshots at hero and
    sunset section reviewed; lightbox open/focus/backdrop/Escape-focus-return
    OK; inner-page wheel glide + Reveal still working.
  - Reduced motion: scroll-only scene render (no ambient loop), plain XP list
    (4 cards opacity 1 stacked), cue animation none.
  - No-JS: poster shown, copy + all XP cards visible, mobile nav open.
  - WebGL disabled: poster stays, hero intact (three logs one caught error).
  - `BASE_PATH=/portfolio` build + static server crawl: 8 routes 200, 404 for
    unknown, 9 unique assets 200, 0 unprefixed URLs.
- Self-review (structured same-model review, not independent) found and the
  single remediation pass fixed: (High) no-JS mobile header hidden under the
  fixed scene → header `position: relative; z-index: 10`; (Medium) no-JS
  cursor ring at top-left → hidden until JS adds `.is-on`; (Medium) inert
  theme toggle in no-JS → hidden under `scripting: none`; (Low) dead CSS;
  (Low) Prettier drift; (Low) old-palette SVGs. Accepted: night-theme hero
  orb haze; three's WebGL-unavailable console.error. Details in `TESTING.md`.
  Second review pass re-ran check/lint/test/build, BASE_PATH crawl, the
  18-combo sweep, no-JS probes and reduced-motion checks: all clean.
- Docs updated: `DESIGN.md` (Pastel Journey system), `README.md`,
  `PRODUCT.md`, `KNOWLEDGE.md` (stack, scene architecture, gotchas),
  `PLAN.md` (milestones + scope decisions), `TESTING.md` (P1–P12 statuses +
  review log), `MODEL_HANDOFF.md`.

## Pastel Journey — second pass (owner review notes 1–8, 2026-12-31)

Owner notes: (1) sea/beach on the right of the road, camera further up /
zoomed out + UI controls to tweak, (2) 03 featured projects as 2-per-row
pinned steps like 02, (3) stacks snap smoothly instead of resting half-faded,
(4) experience numbering descending, (5) trail hinting at the next experience
below, (6) same init/scroll animation on Work + Experience as About +
Contact, (7) all 4 tabs fade cards in/out and settle snapped, (8) lighter,
more controlled wheel glide.

### N1 — Coastal finale, zoomed-out camera, Scene tuner

- `src/lib/scene/settings.ts` (three-free): `JourneySettings` (height, back,
  look, fov, shift), limits, defaults `{ height: 88, back: 28, look: -6,
fov: 36, shift: 7 }`, sanitizer/clamp helpers.
- `journey.ts`: route re-routed so the last leg runs along the coast (hills
  ≈ z −430, then a coastal lane around x 0–4 to z −520); the sea now sits to
  the **right (+X)** of that road — `seaEdgeX(z)` gates the shoreline in from
  the right between z −350 and −430 and then runs parallel with a gentle
  wave; beach is 30 units inland; sea mesh re-centred to the east side with
  shallow→deep colour by distance from the shoreline; palms (14) and beach
  umbrellas/towels (11) scattered on the strip between road and water;
  camera defaults raised/zoomed out; camera drifts right by `shift` on the
  finale so the composition is road left, beach middle, sea right;
  `createJourney(..., { settings })` + controller `setSettings()` added.
- `JourneyScene.svelte`: "Tune scene" pill (bottom-right) toggling a compact
  panel with five live sliders (Camera height 50–140, Tilt back 0–60, Look
  ahead −24–24, Zoom/FOV 26–50, Coast drift 0–24), numeric read-outs, Reset
  to defaults; settings persist in `localStorage['journey-settings']`.
- Paper wash narrowed (transparent by 94% of the 66vw column) so the car is
  never veiled at the finale.
- Verified (CDP 1440×900): frames at p=0, .42, .62, .8, .9, 1 show the
  zoomed-out country road, sunset descent onto the beach and the night
  finale with the car on the coastal road, sea filling the right side, moon,
  palms, umbrellas and headlight beams; tuner opens, slider changes persist
  across reload and Reset restores defaults (88/28/−6/36/7); 0 console errors.

### N2 — Home stacks: work rows pinned, settle-snap, descending numbers, trail

- `src/lib/scroll/bus.ts` (`gliding` / `snapping` flags) and
  `src/lib/scroll/snap.ts` (`installSettleSnap`): shared idle settle-snap —
  when scrolling rests with the element owning the viewport centre half-faded
  (< 0.985), animate (ease-out cubic, 240–520ms) to its nearest fully-visible
  position; never runs while the wheel glide, touch or keys are active; any
  new wheel/touch/key cancels it; no loops (the settled position has
  opacity 1). `SmoothScroll` marks glide state and ignores scroll events
  while a snap owns the position.
- `+page.svelte`: one generic stack controller drives both `.xp-stack` and
  `.work-stack` (100svh steps, sticky pins, `--stack-o` cross-fade);
  03 now renders `workRows` = two pinned steps of two cards each, followed by
  the "Browse all 8 projects" button in normal flow. Experience numbering is
  descending (`04 / 04` → `01 / 04`) with order unchanged. Each XP card gained
  a trail: progress dots (now/past/upcoming), dashed line and
  "Next ↓ {next company}" (last card: "End of the road") with a gentle bobbing
  arrow. Mobile keeps two compact cards side by side (86vw, wrapping badges) so
  a row fits one phone viewport.
- Glide tuning (owner note 8, part 1): wheel time constant 200ms → 120ms and
  a lead cap of ~0.85 viewport per input burst so one flick cannot skip
  sections.
- Verified (CDP 1440×900): page 8910px; XP steps at 1293/2193/3093/3993; work
  steps 5198/6098 (pins 575/670px tall); one step at opacity 1.000 at a time;
  snap test: scrolled to the mid-fade boundary (y 2654, ops 0.103/0.397) →
  settled at y 3093 with ops (0, 0, 1.000, 0); work boundary y 5659 → settled
  y 6098 op 1.000. Mobile 390×844: work pins 619/612px < 844 viewport, 2 cols
  of 163px cards, 0 overflow, snap settles (596 → 6023, op 1.000). check 0/0,
  lint 0, build green, 0 console errors.

### N3 — Inner-page consistency: init cascade, card fades, ghost-free settle

- `Reveal.svelte` gained a `snap` prop rendering `data-snap` on its wrapper.
  `SettleSnap.svelte` (used on `/projects/`, `/experience/`, `/about/`,
  `/contact/`) runs a settle pass when scrolling rests: any `[data-snap]`
  chapter that is visible and still half-faded (0.025 < opacity < 0.985) at a
  viewport edge is resolved by the smallest move — pull it fully in or push
  it fully out of the fade zone (≤ half the fade window, ~135px desktop) —
  via the shared ease-out snap; reduced motion opts out.
- Work (`/projects/`): intro block is now `<Reveal stagger snap>` with the
  toolbar inside it (filters, "Showing…" and gloss cascade in like About /
  Contact); each project card is `<Reveal stagger snap delay={(i%2)*90}>`
  (one-shot rise on first appearance + scroll-linked fade in/out); empty
  state wrapped too.
- Experience: intro, each role card and the teaser are `<Reveal stagger snap>`
  — same init cascade as About/Contact.
- About: skills split into a staggered header + one `<Reveal stagger snap>`
  per skill card (equal-height flex cards); writing/talks columns, each
  education card (new `.edu-list` wrapper) and the next-step band all use
  `<Reveal stagger snap>`.
- Contact: each of the three contact cards is its own `<Reveal stagger snap>`
  with 0/80/160ms delays; the note is `<Reveal snap>`.
- Verified (CDP 1440×900): on all four routes the intro `.reveal.stagger`
  reaches `is-visible` and its first child runs `reveal-child` (Work had no
  init animation before); snap markers = 9 / 6 / 13 / 5 (Work / Experience /
  About / Contact); ghost test on Work (scroll into the bottom fade zone):
  before y 547 with a top-edge ghost at opacity 0.056 → settled y 562, zero
  visible half-faded chapters; 0 console errors; 0 horizontal overflow.

### N4 — Lighter, bounded wheel glide

- `SmoothScroll.svelte`: exponential time constant 200ms → 120ms; a wheel
  "gesture" (events less than 200ms apart) can travel at most ~0.85 viewport
  (min 320px) from where it began, instead of accumulating unbounded momentum
  on the target; coordinate with `scrollBus` so settle-snaps and glide never
  fight. Measured (CDP /about/): single 120px tick → lands exactly at 120;
  parallel burst of 10×120px (1200px requested) → settles at ~765px
  (0.85 × 900); 25×160px burst → still ≈ one viewport.

### N5 — "Butter & Plum" palette + Outfit type + scene colour refresh (inspiration image)

Owner supplied an inspiration reference (butter-cream page, deep plum type and
pill button, rounded geometric sans, pastel clay-like 3D scene with a coral
car, white-dashed grey road, turquoise sea on the right, flower beds): keep
the layout and unboxed scene, adopt the colours/fonts/scene tones.

- Fonts: `@fontsource-variable/outfit` replaces `@fontsource-variable/fraunces`
  as `--font-display` (600 weight, tight tracking; fallbacks Avenir Next /
  Segoe UI / system-ui). Inter body + JetBrains Mono micro-labels unchanged.
  Heading scale retuned for Outfit; home hero `clamp(2.7rem, 5.2vw, 4.5rem)`.
- Day tokens: bg `#fbf4dc`, bg-2 `#f5ebcd`, surface `#fff9ea` → `#f3e6c6`;
  ink `#3b1e45`, ink-2 `#553360`, muted `#6e5478`; accent (primary buttons,
  links) deep plum `#4a2255` with hover `#5e2e6b` and cream ink `#fff8e6`;
  accent-2 teal `#177377` (numbers/secondary marks); new `--coral` `#b54b37`
  (text-safe) and `--coral-pop` `#e9836c` (dots/cues/arrow); pastels warmed
  (`#ffd9c2`, `#f8c8c6`, `#fbe9b0`, `#c9ecd8`, `#c2e4f2`, `#dcd2f5`, `#f5ddb0`).
  All text/accent pairs re-checked ≥ 4.7:1 (ink 13.1, muted 6.0, accent 11.6,
  accent-ink on accent 12.0, teal 5.1, coral 4.74).
- Night tokens: deep aubergine ground `#1d1329` / surfaces `#2a1d3d` →
  `#40305a`, cream ink `#fbf2e2`, butter-gold accent `#f6ce8e` (ink `#2a1630`),
  teal accent-2 `#86d9d2`; app.html + toggle theme-color updated.
- Scene (`journey.ts`): palette warmed/refreshed — turquoise sea (`#a6ede2` →
  `#3fc4cf`), grey road `#b7b4c3` with white edge lines and white dashes, paler
  golden sand, richer pastel greens, coral car `#ef8a76` with plum glass; new
  instanced wildflower beds (≈190 clusters, 6 colours) scattered along both
  road edges (skipping water). Night lighting shifted from blue to violet
  (`#c7b9ff`/`#a58ff0`/`#7a5fb8` → `#d0c4ff`/`#a693f2`/`#775dbb`) and the
  `.grade-night` veil to plum-indigo so the coast reads as violet dusk with a
  blue sea.
- Poster SVG recoloured to the same tones; 7 project-preview SVGs remapped
  (plum primary, teal secondary, cream panels, plum-tint borders); favicon
  redrawn (peach→lilac tile, plum HB, coral dot). Monogram dot, positioning
  dot, cue dot, trail "now" dot and trail arrow moved to `--coral-pop`.
- Tuner button becomes icon-only (40px, aria-label) on ≤900px so it no longer
  overlaps hero buttons on phones.
- Verified (CDP): home hero / XP / work row / coast / finale + night-theme hero
  screenshots reviewed; 18/18 route×viewport sweep clean (0 overflow, 1 H1,
  0 missing alt, 0 console errors, Outfit on every H1); no-JS (poster, mobile
  header/nav, cursor hidden), reduced motion and WebGL-off fallbacks still
  pass; check 0/0, lint 0, 17 tests, build green.

### N6 — Second-pass regression fix, final QA, docs (2026-12-31)

- Fixed a regression found in self-review: after a settle-snap, SmoothScroll's
  `lastSetY` was stale, so the first wheel tick after a snap could cancel its
  own glide. The wheel handler now resyncs `lastSetY` (and position) whenever
  it starts a new glide. Verified: snap to y 3084 (XP op 1.000) → wheel 120
  glides 3143 → 3183 → 3192 → 3197 → 3200 → 3204; next tick continues.
- Final QA (built site, preview 4173 / BASE_PATH crawl server 4188): check
  0/0, lint 0, 17 tests, `npm run build` and `BASE_PATH=/portfolio npm run
build` green; crawl 8 routes 200 + 404 + 9 assets + 0 unprefixed; 18/18
  route×viewport sweep clean (Outfit on every H1, 0 overflow, 0 console
  errors); no-JS, reduced-motion and WebGL-off fallbacks re-verified; mobile
  390×844 hero, row-2 work cards (badges wrap, pin 627px), tuner icon 40×40.
- Docs refreshed for the second pass: `DESIGN.md` (Butter & Plum tokens,
  Outfit, coastal scene + tuner, stacks/trail/snap), `README.md`,
  `PRODUCT.md`, `KNOWLEDGE.md`, `PLAN.md`, `TESTING.md` (Q1–Q10 + review),
  `MODEL_HANDOFF.md`.

## Third pass — GitHub activity panel + video preview slot (2026-12-31)

- `scripts/fetch-github-activity.mjs` (new, no deps): fetches the public
  contribution calendar (`github.com/users/codeabider/contributions` — 369
  day cells with level + tooltip count), profile (37 public repos, joined 2016) and public events from the GitHub REST API; counts commits for repos
  active in the last 30 days via `/repos/:owner/:repo/commits?since=` (the
  events feed no longer carries commit counts). Writes the typed snapshot
  `src/lib/github-activity.ts` (generated header, do not edit). Keeps the
  previous snapshot and exits 0 when GitHub is unreachable/rate-limits
  (`--strict` opts into failure). Latest local run: 369 days · 81
  contributions · 40 commits in `codeabider/workout-tracker` · 2 recent
  activity rows.
- `.github/workflows/deploy.yml`: added daily `schedule` (`17 4 * * *`) and a
  `Refresh GitHub activity snapshot` step (before check/test/lint/build, with
  `GITHUB_TOKEN` and `continue-on-error: true`). Push to `main` still
  builds + deploys to Pages under `/portfolio/`.
- `GitHubActivity.svelte` (new) on the home page between 03 and 04:
  "GitHub — live from the profile" card with "81 contributions in the last
  year", stats sub-line, 53-week heatmap (teal ramp, month + weekday labels,
  Less→More legend, per-cell tooltips, aria-label summary), "Created 40
  commits in 1 repository · last 30 days" with a teal→plum bar, recent
  activity rows (coral dots ×N counts), "github.com/codeabider ↗" pill and a
  snapshot-date footnote. Fluid desktop heatmap; on phones the calendar keeps
  ~9px cells in a horizontal scroller auto-scrolled to the latest weeks.
- Video slot: `TODO(video previews)` commented `<video autoplay muted loop
playsinline preload="metadata" poster=…>` block in `ProjectCard.svelte`
  (WebM + MP4 sources from `withBase('/videos/projects/<slug>.…')`), matching
  `.preview :global(video)` CSS, new `static/videos/projects/` directory with
  `.gitkeep` + README (naming, ffmpeg recipe, size/LFS notes). No clips yet;
  cards render exactly as before.
- Verified (CDP): desktop panel 733×583, 371 cells, labels Jan–Dec, 0
  console errors/overflow; mobile 390×844 heatmap scrolls to Jul–Dec, 0
  overflow; check 0/0, lint 0, 17 tests, both builds green, BASE_PATH crawl
  clean, 18/18 sweep clean. `npm ci --dry-run` clean. Workflow not executable
  here (no remote).
- Docs: `DEPLOYMENT.md` (schedule, snapshot step, what Pages can host + limits
  - LFS caveat), `README.md`, `DESIGN.md`, `KNOWLEDGE.md`, `PLAN.md`,
    `TESTING.md` (G1–G7), `MODEL_HANDOFF.md`.

## Fourth pass — simplify scrolling + default pointer (2026-12-31)

- Owner feedback: custom pointer looked buggy → restore the default pointer
  (leave selection highlight); trackpad scrolling was hit-or-miss/finicky
  while keyboard worked → simplify, consistent & snappy, check touch.
- Removed `CursorRing.svelte`, `SmoothScroll.svelte`, `SettleSnap.svelte`,
  `src/lib/scroll/snap.ts`, `src/lib/scroll/bus.ts`; removed the `snap` prop
  from `Reveal.svelte`, `<SettleSnap />`/`snap` from the four tab pages and
  `installSettleSnap` from `+page.svelte`; removed `--cursor-*` tokens from
  `app.css`; `::selection` untouched.
- Scrolling is now 100% native: no wheel/touch preventDefault, no glide, no
  JS snap nudges, no scroll writes outside explicit UI (lightbox lock,
  SvelteKit/anchor navigation). Passive scroll-linked visuals remain: journey
  scene progress, stack `--stack-o` cross-fade and Reveal fades.
- Stack cross-fade hand-over narrowed to ±0.025 viewport (≈±22px at 900px),
  so a card holds full opacity until the midpoint and the next is opaque a
  few pixels later — reads as a snap-in-place without moving the scroll.
  Reveal fade window tightened to `clamp(90px, 16vh, 180px)` so resting cards
  are opaque except within ~140px of the viewport edge.
- Verified (CDP): `/about/` wheel events `defaultPrevented: false`, scrollY
  0 → 180 → 300 (diagonal dx 40/dy 120 included) → 200; PageDown native to 1060. Home wheel 0 → 150 → 300 native; parked at a boundary for 1.2s → no
  auto-move; `--stack-o` 1 → 0.532 at +12px → 1.000 at +30px. Mobile
  390×844 touch gestures: 501 → 1404, no jump after 1.5s, active step 1.000.
  No `.cursor-pebble` in DOM/build, body cursor `auto`. check 0/0, lint 0, 17
  tests, both builds, BASE_PATH crawl clean, 18/18 sweep clean, reduced /
  no-JS / WebGL-off fallbacks pass.
- Docs updated: `DESIGN.md` (Motion & scroll rewritten, cursor bullet
  removed), `KNOWLEDGE.md`, `README.md`, `PLAN.md`, `TESTING.md` (S1–S5),
  `MODEL_HANDOFF.md`.

## GitHub widget freshness (2026-12-31)

- Owner asked why the widget didn't move after recent commits. Cause: the
  panel is a build-time snapshot (`src/lib/github-activity.ts`), and locally
  nothing re-ran the fetch script; CI only refreshes it when the deploy
  workflow runs on GitHub (push to `main`, daily cron, manual dispatch), and
  the refreshed copy is not committed back. (Live GitHub data did move: 81 →
  83 contributions; 40 → 42 commits in the last 30 days.)
- Added `npm run refresh:github` and a `predev` hook so `npm run dev`
  refreshes the snapshot from the public profile on every start (fails soft
  and keeps the committed snapshot when offline). `npm run build` stays
  deterministic; the deploy workflow still refreshes before building.
- Refreshed the committed snapshot with the script (369 days, 83
  contributions, 12 active days, 42 commits in `codeabider/workout-tracker`,
  refreshed 2026-12-31T10:04Z). Docs updated (`README.md`, `KNOWLEDGE.md`,
  `DEPLOYMENT.md`, `MODEL_HANDOFF.md`).

## Fifth pass — sticky tab sub-headers + consistent scroll fades (2026-12-31)

- Owner test notes: GitHub widget should fade like the cards; Projects,
  Experience, About (and Contact for consistency) need a compact sticky
  sub-header under the main header (heading + filters, description hidden when
  stuck); cards and the experience timeline should fade smoothly in/out from
  top or bottom; case-study paragraphs should fade block by block.
- `src/lib/reveal/fade.ts`: shared two-way fade engine extracted from
  `Reveal.svelte` (one rAF-throttled scroll listener; initial-viewport rule;
  reversible restore for Back/Forward). `Reveal.svelte` now wraps it (same
  external API) with the one-shot stagger cascade; fade band widened from
  clamp(90px, 16vh, 180px) to clamp(160px, 30vh, 280px) → ≈270px at 900px tall
  for a clearly perceptible fade from the bottom edge and back in from the
  top edge when scrolling up.
- `RevealProse.svelte` (new): renders Markdown and registers each direct child
  block (skips `<hr>`) with the shared engine → per-heading/paragraph/list
  fade on case-study pages.
- `Subhead.svelte` (new): in-flow header (eyebrow, large h1, lead, optional
  extras/compact snippet) with staggered entrance, plus a **fixed overlay
  bar** that fades in beneath the site header once a sentinel after the header
  crosses it (IntersectionObserver). The bar shows heading + compact extras
  (Work: filter chips) with no description; 53px desktop with chips, ~49px
  without, ~49–51px mobile, 0 overflow. Overlay rather than shrinking sticky
  block → no layout shift, no scroll-anchoring fights. Accessibility: bar
  `aria-hidden` + `visibility:hidden` while off; in-flow extras `inert` +
  `aria-hidden` while the bar is on; SSR ships the bar hidden; no-JS never
  shows the bar. Projects focus fallback: if filtering hides the bar, focus
  moves to the matching in-flow chip.
- Pages: Projects header now `<Subhead eyebrow="01 — Work" title="Projects"
lead=… compact={filterChips}>` with the toolbar (shared `filterChips`
  snippet) as children; filters keep working in the bar. Experience, About
  (`lead={profile.summary}`, `.intro` paragraphs in their own Reveal) and
  Contact use `<Subhead>`; old intro Reveals removed. Case-study body →
  `<RevealProse html={bodyHtml} />`. Home GitHub panel wrapped in
  `<Reveal stagger>`.
- Verified (CDP): bars on all four tabs desktop/mobile; bar filter click
  (Frontend keeps bar; RAG hides bar, clamps scroll, focus lands on in-flow
  RAG chip); card fades 0.16 → 0.65 → 1 entering and 0.32 → 1 re-entering from
  the top; case-study blocks 0.15 → 0.51 → 1 and fade out at the top; GH panel
  0.22 → 0.52 → 1; reduced motion (all static, bar still pins), no-JS (bar
  hidden, header static, chips hidden + note, content visible); check 0/0,
  lint 0, 17 tests, both builds, BASE_PATH crawl clean, 18/18 sweep clean.
- Docs updated: `DESIGN.md`, `KNOWLEDGE.md`, `README.md`, `PLAN.md`,
  `TESTING.md` (T1–T8), `MODEL_HANDOFF.md`.

## Skills tab — "The Skill Trail" (2026-12-31, branch `feat/skills-trail`)

- Owner brief: new "Skills" tab inspired by rleonardi.com/interactive-resume —
  personalised (weekend cyclist, PS5 gamer, Kobo reader), Butter & Plum palette,
  a 5–8 slide story from the resume PDF only, with the resume's skills as a
  gamified chart in a middle slide. Branched from `feat/pastel-journey-redesign`
  (`feat/skills-trail`).
- Added: `content/skills.ts` (7 stops: start, Cognizant, Globant, skill-tree
  checkpoint, Nagarro, UBS, finish — every fact/date/number from the resume;
  only owner-supplied personal tags are non-resume); `src/lib/trail/ride.ts`
  (pure hold/transition timeline, unit-tested); `TrailScene.svelte` (pastel
  landscape + cyclist, parallax/tints driven by `--x`/`--dusk`/`--night`);
  `SkillTree.svelte` (12 resume skills in 4 branches, rank pips 1–4, years
  bars, rank filters with `aria-pressed` + `aria-live`); `TrailIcon.svelte`;
  `src/routes/skills/+page.svelte` (stacked default for mobile/no-JS/reduced
  motion; pinned horizontal ride mode driven passively by native vertical
  scroll; HUD dots; skip link/back-to-start/focus rescue); 3 SVG hill tiles in
  `static/images/skills/`; nav entry "Skills" in `+layout.svelte`; tests
  `tests/skills.test.ts` (8) and `tests/ride.test.ts` (7).
- Verification (all on the final tree): `svelte-check` 0/0; Vitest 32 passed
  (17 existing + 15 new); ESLint 0; `npm run build` + `BASE_PATH=/portfolio
npm run build` green; BASE_PATH crawl 6 routes 200, unknown 404, tile 200,
  0 unprefixed URLs in 19 HTML files; ride holds/mid-transitions at 1440×900
  (x = 0…6 exactly at holds, n.5 mid-pan, wheel `defaultPrevented:false`);
  fit probe clean at 1440×900, 1366×768, 1280×720, 1200×720, 1024×768,
  1024×736 (no content overflow, no card/cyclist overlap, no clipped leaves);
  HUD dot/skip/back-to-start with focus hand-off; skill filters 12/5/3/3/1,
  `aria-pressed`, live status, keyboard Enter; mobile 390×844 stacked clean;
  reduced-motion, no-JS and night theme verified (night hero plate); 9 routes
  × 2 viewports sweep clean; 5-item header nav fits 721–960px; child-route nav
  round trip clean. Evidence: `TESTING.md` K1–K16.
- Self-review (same-model): F1–F8 recorded in `TESTING.md`; one remediation
  pass (finish/tree fit at 720px heights, night hero plate, heading tabindex,
  clipped leaf labels at 1024, ride thresholds, mobile connectors/tap sizes,
  `scroll-margin-top`, Prettier); re-verified; no open critical/high/medium.
- Accepted limitations: HUD dots are 26px pointer targets (desktop only);
  mobile is the stacked story (no pin/pan); scene is CSS/SVG (not 3D); headless
  smooth-scroll timing is slow but settles exactly; pre-existing
  `/projects/workout-tracker/` 390px layout width 448px unchanged.
- Docs updated: `PLAN.md`, `TESTING.md`, `DESIGN.md`, `KNOWLEDGE.md`,
  `README.md`, `MODEL_HANDOFF.md`, `PROGRESS.md`.

## Sixth pass — fades/sticky fixed for client-side navigation (2026-12-31)

- Diagnosed the owner's report ("scrolling off again", GH widget not fading,
  no tab cards fading in): my probes had only used full page loads. With
  SvelteKit client-side nav, the destination page mounts before/around the
  scroll reset, so the fade engine marked nodes "entered" using the old page's
  scroll offset → everything stayed opaque with no fades; and
  `html { scroll-behavior: smooth }` animated SvelteKit's scroll-to-top, leaving
  the new page parked at the old offset for hundreds of ms.
- Fix 1: `src/lib/reveal/fade.ts` rewritten stateless — `inP`/`outP` from the
  current rect each frame; removed `decided`/`entered`/restore-check; added a
  90ms post-register re-measure. `Reveal`/`RevealProse` APIs unchanged.
- Fix 2: removed `scroll-behavior: smooth` (and its reduced-motion override)
  from `html` in `app.css` — route changes and Back/Forward jump/restore
  instantly.
- Verified (CDP, client-side flows): home bottom → Work nav → y=0, ops
  [1,1,0×6]; wheel to 980 → [0.977, 0.977, 1, 1, 0×4] + bar on 53px; open
  project → Back → y=980 restored with same ops/bar; scrolled tab → home → scene
  live, GH 0 at top → 0.739 entering → 1 in view with panel rise; Work →
  Experience nav → y=0 [1,0,0,0] → wheel 1200 → [0,1,1,0] + bar on. Fresh loads
  unchanged (top content opaque, below-fold at 0).
- New Skills tab (`feat/skills-trail` commit f6037aa) left untouched; branch
  now `feat/skills-trail` with this fix on top.
- Regression: sweep 18/18 ok (incl. /skills/), BASE_PATH crawl clean, check
  0/0, lint 0, 32 tests, both builds green, reduced/no-JS/WebGL-off fallbacks
  pass. Docs updated (KNOWLEDGE, DESIGN, PLAN, TESTING U1–U7, PROGRESS,
  MODEL_HANDOFF).

## Release — merged to main, pushed, deployed (2026-12-31)

- History audit: linear chain `9425bfe (old main) → 0f724f7 … 5aa94b5 (pastel
redesign + all passes) → f6037aa (Skills tab) → 7859ea9 (EDITING_GUIDE) →
db1f9be (client-nav fade fix) → 01aa0de (release docs + configure-pages
enablement)`. `main` was an ancestor of the tip; no commits existed on any
  other branch that were missing.
- Docs audit & updates: README structure block repaired (scene/trail/routes
  entries had been mis-nested under `scripts/` after the Skills commit) and
  linked to `EDITING_GUIDE.md`; README deployment lines now point at the live
  site; `MODEL_HANDOFF.md` rewritten for the released state;
  `DEPLOYMENT.md` updated with live outcome + first-push notes; snapshot
  refreshed (`npm run refresh:github`, 83 contributions at the time; CI later
  refreshed it to 119). `git status --ignored` clean apart from
  `.impeccable/critique/` and `resume/` (both untracked/gitignored).
- Release verification before merge: check 0/0, 32 tests (4 files), lint 0,
  `npm run build` + `BASE_PATH=/portfolio npm run build` green, `npm ci
--dry-run` clean, subpath crawl 8 routes 200 + 404 + 9 assets + 0 unprefixed,
  18/18 route×viewport sweep ok (incl. `/skills/`), no PDF/resume/private files
  in `build/` (2.3 MB).
- Merge: archived old `main` as local branch `archive/main-signal-city`
  (`9425bfe`); fast-forwarded `main` to `01aa0de`; switched to `main`; deleted
  merged `feat/skills-trail` and `feat/pastel-journey-redesign`.
- Push: added `origin https://github.com/codeabider/portfolio.git` (public repo,
  previously empty) and pushed `main` (01aa0de). Push triggered workflow
  "Deploy to GitHub Pages" run 52957792055. First attempt failed only at
  `actions/configure-pages@v5` (workflow token cannot create the Pages site);
  all build steps (snapshot refresh, check, test, lint, build) had passed.
  Enabled Pages once via API (`POST /repos/codeabider/portfolio/pages`,
  `build_type: workflow`, owner credential) → site URL
  `https://codeabider.github.io/portfolio/`; re-ran the workflow → attempt 2
  **success** (build + deploy). HTTPS enforced is on.
- Live verification (https://codeabider.github.io/portfolio/): home 200 with
  scene `is-live`, Outfit, 5-item nav and GitHub panel showing the CI-refreshed
  snapshot ("119 contributions in the last year", busiest 31 Dec with 37);
  `/projects/`, `/projects/magical-companion/`, `/experience/`,
  `/experience/ubs-knowledge-graph-tooling/`, `/skills/`, `/about/`,
  `/contact/` all 200; unknown path 404 with the custom error page after
  hydration; `og-image.png`, `favicon.svg`, skills hill tile 200. Live
  client-side nav home → Work: y=0, card ops [1,1,0,…]; wheel to 900 →
  [1,1,1,1,0,0,0,0] with 53px sticky bar; Skills tab loads; no unexpected
  console errors.

## Portfolio dedupe + humanise copy — uncommitted, pending owner review (2026-12-31)

Owner instruction for this pass: work solo, **no commits, no push**; all
changes stay uncommitted in the working tree so the owner can discard or
commit. Baseline before edits: `npm run check` 0/0, `npm run test` 32 passed,
`npm run lint` exit 0, `npm run build` green (HEAD `d4ac946`).

- **M1 content model:** removed `Profile.headline`, `Profile.strengths`,
  `Profile.aiFocus`, `Profile.highlights`, `Profile.skillGroups` (+ `SkillGroup`
  interface) and `Project.contribution` from `src/lib/types.ts` and all
  content. `content/profile.ts` now keeps only name, role, positioning,
  summary, location, email, github, linkedin, siteUrl, writing, talks,
  education, with positioning/summary reworded plainly (same facts).
  `TrailChapter` dropped `story`/`loot`/`achievement` for one `line` per role
  (100,000+ users; nearly 50%; ~10%; Svelte 3 to 5). `trailFinish` dropped the
  strengths grid, route timeline and writing/talks paragraph; it is now a
  short close plus a link to About. The 12 resume skills are unchanged.
- **M2 Home/About/Contact:** Home §02 derives from `caseStudies` (company,
  role, summary, `/experience/<slug>/`); §04 derives from non-featured
  AI Agents/RAG projects (title + tagline + link); duplicate "Full experience
  timeline" button removed. About leads with the canonical summary, intro
  trimmed with no metric enumeration, skills section replaced by a pointer to
  the Skills page noting project stacks live on project pages. Contact
  location card shows location + Experience link only; bottom phone/PDF note
  removed.
- **M3 Experience/Projects templates:** Experience list cards render
  `summary`, no per-card Draft chips, no draft sentence in the lead, and the
  writing teaser is one linked line to About. Experience detail keeps one
  Draft badge ("Case study draft, pending my review."), renders
  Responsibilities from `bullets`, body without its Responsibilities/Outcomes
  sections, Outcomes from `outcomes[]`, then "Architecture". Project detail
  has no My contribution section; demo/repo/`linksNote` render once in the
  sidebar; sidebar Status/Timeframe repeats removed.
- **M4 Skills page:** 7-stop ride structure and ids kept. Chapter slides are
  compact (kicker, company, role, one `line`, case-study link; achievement
  card removed). Finish slide is a short close + CTAs + About link; strengths
  grid, route card and second off-clock block removed (off-clock remains only
  in the hero player card).
- **M5 copy:** experience bodies lost their Responsibilities/Outcomes
  sections and the "High level only:" / "Verified from my resume:" /
  UBS proprietary-code sentences. Project bodies trimmed stack enumerations
  and limitation repeats (facts remain in features/decisions/challenges);
  `linksNote` shortened to one factual line per local project; illustration
  captions shortened to one short line keeping "Illustrative preview"
  (Birthday Card screenshot caption kept factual). Em dashes removed from
  all user-visible copy in `src/`, `content/`, `static/` artwork and
  `scripts/` (verbatim external article/talk titles in `content/profile.ts`
  are the only remaining em dashes), plus filler/hedging phrases. No new
  facts: every number, date, employer, stack item and limitation already
  existed in the previous text/resume sources. `needsReview: true` kept on
  all 4 case studies with the single detail-page draft badge.
- **M6 tests + docs:** `tests/content.test.ts` dropped contribution and
  skillGroups assertions; `tests/skills.test.ts` rewritten for `line`
  chapters and slim `trailFinish` (ids, dates, roles, hrefs, allowed
  percentages, 12 resume skills, off-clock labels). Evidence in `TESTING.md`
  (D1–D6 plus self-review, one remediation pass, final re-review).
- **Verification (actual):** baseline above; after implementation and again
  after remediation: check 0/0, 32 tests passed, lint 0, `npm run build` and
  `BASE_PATH=/portfolio npm run build` green; served crawl 18 routes 200 +
  unknown 404, 37 internal URLs, 0 broken, 0 unprefixed; grep proof 0 removed
  -field references and 0 em dashes outside verbatim titles; CDP browser
  checks at 1440×900 and 390×844 (Home, Skills ride holds at `--x` 0/2/6,
  project + experience detail, About, Contact) with agreeing DOM counts and
  screenshots reviewed. Verification server (127.0.0.1:4188) and headless
  Chrome probes stopped and verified gone.
- **Current state:** uncommitted working-tree changes only on `main`
  (`d4ac946`); nothing committed, pushed or deployed. Owner to review, then
  discard or commit as they choose.

## Resume validation after dedupe (2026-12-31, still uncommitted)

- Compared the full site content against
  `resume/Harshdeep Bilaiya_FrontEnd_10_YoE_Resume_Feb_2026.pdf` (identity,
  summary, all 17 experience bullets with dates/roles/numbers, the 12-row
  skills table, education, articles/talk links). Evidence table V1–V8 in
  `TESTING.md`.
- **Verified correct:** roles/dates/locations/companies, every percentage
  (~15%, nearly 50%, ~30%, ~10% ×2, ~20%), 100,000+ users, 5+ modules, 15+
  engineers, Svelte 3→5, skills ranks/years, education, and exact
  article/talk URL sets (PDF annotations == site hrefs). Resume phone number
  is absent from site content.
- **Fixed (3):** LinkedIn URL now uses the resume annotation
  (`/in/harshdeep-bilaiya-362094158`, live-checked HTTP 200; the old short
  URL returned LinkedIn’s HTTP 999), profile summary now says “working
  exposure to React in large-scale production systems” (resume wording), and
  the delivered Svelte & SvelteKit webinar sentence was restored to the
  About intro (it had been lost in the intro trim and was absent from the
  built site).
- **Known intentional omissions** (owner’s dedupe instruction dropped the
  strengths grid): infinite scroll, lazy loading, SOLID principles,
  explainability, architectural discussions and clean separation of concerns
  are not on the site; underlying bullet-supported facts remain covered.
- Re-verification after fixes: check 0/0, 32 tests, lint 0, both builds green;
  built About contains the webinar sentence and only the suffixed LinkedIn
  URL. Still no commit/push.

## Engineering Strengths restored, full resume coverage (2027-01-01, uncommitted)

- Owner reversed the V7 omission: the resume’s four Engineering Strengths
  are back, once, as a canonical section on About (after the intro, before
  the Skills pointer), backed by a restored `Profile.strengths` in
  `content/profile.ts` and rendered only there. Wording is the resume’s:
  knowledge-graph tools for exploration/explainability/validation;
  cross-functional work, code reviews and architectural discussions;
  infinite scroll, lazy loading, modular components, clean separation of
  concerns, maintainability/scalability/load times; Three.js/Svelte
  prototyping, SOLID principles, mentoring peers.
- The summary’s “translating complex requirements into clean, accessible and
  user-friendly interfaces” sentence was also restored to `profile.summary`,
  completing the resume summary (with the earlier React-wording, clients and
  webinar fixes, every resume summary/strengths fact is now covered; “clean
  architecture” and close collaboration with designers/backend/data teams
  are covered in substance by the architecture/cross-functional strengths
  plus the UBS/Nagarro bullets).
- Structure follows current portfolio guidance (web research): proof-first
  Home/Experience/Projects, Skills as evidence, About as the credibility
  page (strengths → skills pointer → writing/talks → education), Contact as
  the next step. No strengths content was added to Home or Skills.
- Tests: `content.test.ts` now asserts the 4 strength titles and key
  phrases. Verification (TESTING S1–S4): check 0/0, 32 tests, lint 0, both
  builds green; coverage grep all present; strength techniques occur once
  (only `content/profile.ts`, only About renders them); CDP About checks at
  1440×900 + 390×844 clean. Server/browser stopped and verified gone.
- Still uncommitted on `main` (`d4ac946`); no commit/push.

## Sticky breadcrumbs on detail pages (2027-01-01, uncommitted)

- Owner request: keep the breadcrumbs visible when scrolled to the bottom of
  a page. Converted both existing breadcrumbs (project detail, experience
  detail) to a shared, CSS-only sticky bar:
  `src/lib/components/Breadcrumbs.svelte`, rendered before `.wrap` so it
  spans full width and pins at `top: var(--header-h)` under the fixed site
  header; `z-index: 40`, header-style background/blur/border; inner
  `<nav class="wrap" aria-label="Breadcrumb">`; 44px link target; long current
  crumb ellipsizes; no-JS mobile pins at `top: 0`. Removed the old per-page
  `.breadcrumb` markup/CSS from both detail pages.
- Also removed an accidental duplicate block of `.main-col`/`.section-list`/
  `.sidebar` CSS inside the `@media (max-width: 900px)` rule of the
  experience detail page (introduced by the dedupe pass; it now only sets
  `.sidebar { position: static }`).
- No other breadcrumbs exist on the site (grep: only these two routes).
- Verification (TESTING B1–B7): `npm run check` 0/0, `npm run test` 32/32,
  `npm run lint` 0, `npm run build` and `BASE_PATH=/portfolio npm run build`
  green; HEAD-style server on 4188 serving `BASE_PATH` build; CDP at
  1440×900 + 390×844 on both detail pages: bar at y=68..113 flush under
  header at scroll top and page bottom, hit-tested back link click navigates
  to `/projects/` / `/experience/`, SPA list→detail→back, night theme,
  reduced motion, no-JS mobile (bar pinned at top 0 while header flowed
  away); `scrollWidth == innerWidth`; no console errors; screenshots
  reviewed (day desktop/mobile, night desktop, no-JS mobile).
- **Uncommitted** on `main` (`d4ac946`), together with the pending dedupe
  pass. No commit, push or deploy (owner said no commits until their review).

### Sticky breadcrumbs — remediation after first self-critic pass (2027-01-01)

- Self-critic (fresh context) confirmed B1–B7 and found: (medium) desktop
  sticky sidebar sat at `top: 84px`, clipped under the 68–113px bar;
  (medium) sticky-in-`main` bar released at page bottom on short viewports
  (844×390: bar at −19..26, hidden behind the header); (low) docs cited
  B1–B6 instead of B1–B7; (low) link focus ring top clipped by the header.
- Fixes: `app.css` gains `--crumb-h: 2.8125rem`; `Breadcrumbs.svelte` now
  renders a `.crumb-spacer` + `position: fixed; top: var(--header-h)` bar of
  height `--crumb-h` (no-JS mobile keeps a sticky fallback at `top: 0` with
  the spacer hidden); link focus uses `outline-offset: -3px` + inset
  box-shadow; both detail-page `.sidebar` offsets are now
  `calc(var(--header-h) + var(--crumb-h) + 1rem)`; stale doc ranges fixed.
- Re-verification (TESTING R1–R8): check 0/0, 32/32 tests, lint 0, both
  builds green; CDP at 1440×900, 390×844, 844×390 and 320×568 on both detail
  pages: fixed bar 68–113 in view at top and max scroll everywhere, back link
  click from 844×390 page bottom navigates, sidebar cardTop 129 > barBottom
  113 (h2 hit-test ok), keyboard Tab reaches crumb with inset focus ring,
  night/reduced-motion/SPA/no-JS mobile pass, no console errors. Noted
  pre-existing 320px layout-viewport widening on `/projects/` and
  `/projects/magical-companion/` (wide filter row / badge), unrelated.
  Server and Chrome stopped and verified gone. Still uncommitted; no commit/push.
- Final self-critic pass: all four findings confirmed fixed, no new defects
  (independent re-probe on port 4198; processes stopped/verified gone).
  Accepted as complete on top of the uncommitted dedupe pass; no commit/push.

## Branch feat/portfolio-redesign — milestones 1–2 + reviewer fixes (2027-01-01)

- Branch `feat/portfolio-redesign` created from `main` (`d4ac946`); 9 commits.
- Milestone 1: hero positioning + proof chips, resume download (`static/resume.pdf`),
  About "Now" section, case studies approved (`needsReview: false`), skill-trail stop order fixed.
- Milestone 2: `/writing/` and `/resume/` pages, `visualizer360` project, nav updated.
- Dedupe refactor: home §02/§04 are pointers; About keeps strengths/Now; Resume is a hub;
  writing/talks canonical on `/writing/`; education moved to `/resume/`.
- Reviewer fixes: dead CSS removed (check 0/0), education rendered on `/resume/`,
  experience teaser corrected, RAG link added, proof chip contextualised,
  resume CTA removed from Contact, trailFinish orphan data removed, tests updated.
- Footer restoration fix: `body.skills-route` class toggled on mount/unmount.
- Verification on HEAD: `npm run check` 0 errors/0 warnings, `npm test` 32/32,
  `npm run lint` 0, `npm run build` + BASE_PATH build green.
- Resume PDF privacy decision pending owner: published `/resume.pdf` is currently
  byte-identical to the source resume (includes phone number). Owner will replace
  the file; download link stays unchanged.

## Concern-addressing pass (2027-01-01)

Addressed the external critique items that are actionable in-repo:
- Canonical/OG URLs now overridable per deployment target via `PUBLIC_SITE_URL`/`SITE_URL` (default GitHub Pages); documented in DEPLOYMENT.md.
- GitHub activity panel reframed: removed the self-deprecating "Low-signal by nature" line; copy now describes the snapshot plainly.
- RAG result reframed as retrieval-evaluation practice on a small corpus (profile proof line + Magical Companion body/feature/evaluation note); scope note added.
- Scene tuner gated out of public builds (dev, `?tune`, or persisted opt-in only).
- Home reduced from 8 sections to 5 (hero, work, experience, more-on-site, contact); positioning copy consolidated.
- Positioning made consistent: About h1 and home contact band now use "Frontend-first, AI applied."
- Resume PDF verified present in `build/` at `/resume.pdf`.
- MISSING_INFO updated: resume PDF marked published; AI credibility owner actions recorded.

Strategic items left to the owner (not fabricatable): verifiable AI artifact (demo/repo/video), production AI/ML evidence, case-study approval, writing depth. needsReview notices retained per evidence-only policy.

Verification: `npm run check` 0/0, `npm test` 32/32, `npm run lint` 0, `npm run build` + `BASE_PATH=/portfolio npm run build` green.
