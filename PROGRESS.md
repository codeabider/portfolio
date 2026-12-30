# Progress

## Current milestone
Complete (M1–M4 implemented and verified 2026-12-30). Awaiting independent review; no push/deploy made.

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

## Next steps
- Independent review; fix any critical/high findings; final local commits.
- Owner: review case studies (clear `needsReview`), optionally supply article URLs / local-project demos, then push + enable Pages.
