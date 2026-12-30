# Progress

## Current milestone
Accepted (M1–M4 complete, 2026-12-30). Independent review done: 1 High, 2 Medium and Lows were fixed across 2 remediation cycles (max 2); re-review found no open High/Medium; orchestrator final verification passed. No push/deploy made — owner action only.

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
