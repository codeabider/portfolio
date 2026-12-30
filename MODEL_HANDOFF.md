# Model Handoff

## Current state
- Local `main`, **nothing pushed or deployed** (no remote). `resume/` is
  untracked/gitignored; `build/` has no PDF/private files.
- Original build (M1–M4) accepted at `331ccb1` (check 0/0, 16 tests, lint 0,
  both builds, link crawl, CDP probes). `CRITIQUE.md` (28/40, 24 findings) is
  the redesign brief.
- **"Signal City" redesign complete (2026-12-30 → 2026-12-31):**
  - M1 foundation + shell — `c710278` (+ `a97e428` CursorRing fix).
  - M2 home (`+page.svelte`, `AutoGallery`, featured order) — `bacecc5`.
  - M3 projects gallery + detail + lightbox — `72393ca`.
  - M4 experience, case studies, About, Contact, 404 — `b9f990d`.
  - M5 cleanup (README/PRODUCT/og-image/fraunces/64ch measure/mobile gutter) —
    `2492532`.
  - **Re-critique fixes + docs** — the final commits after `2492532`
    (`fix: address Signal City re-critique findings`, `docs: record ...`):
    no-JS mobile header static, AutoGallery auto-scroll only on fine pointers
    with labelled "Auto-scroll" toggle, wider desktop + content-hugging mobile
    lightbox, 44px wordmark/nav/footer targets, no-JS filter fallback, accent
    badge = Live only, Experience list de-duplicated + quiet draft note,
    Contact email row with Copy button and input only on failure, RAG gloss,
    invalid `?category` URL normalisation, DESIGN.md drift fixes.
- **Fresh dual-agent critique: 32/40 (was 28/40)**, heuristics
  3/3/3/3/4/3/3/3/4/3, cognitive load 8/8, 0 P0 / 1 P1 / 1 P2 / 10 P3; all
  fixed or explicitly accepted (hidden scrollbars) and re-verified. Full
  report + resolution table in `CRITIQUE.md` (bottom).
- Final checks: check 0/0, 16 tests, lint 0, `npm run build` and
  `BASE_PATH=/portfolio npm run build` green (BASE_PATH crawl: 8 routes 200 +
  404, 34 assets OK, 0 unprefixed); site-wide CDP sweep 20/20 route×viewport
  combos clean; detector URL scans 52 raw findings (26 warning + 26 advisory,
  all the intentional eyebrow system / intentional advisories); source scan 52
  advisory-only docs-drift findings; measure 16 align (8 wordmark-lockup hits
  only) + 16 optical (0).
- **Scroll feel (2026-12-31):** owner picked "smooth glide + scroll story",
  then asked for **two-way section fades** ("no v-scroll" = keep native
  scrolling). Shipped: `SmoothScroll.svelte` (wheel-only inertial glide,
  ~200ms time constant, exact landing via float-position tracking — Chrome
  floors fractional scrollTo so the tail must be tracked in JS), a 2px
  `ScrollProgress` line at the top, and a rewritten `Reveal` with a shared
  rAF loop driving a scroll-linked two-way fade (brighten entering, dim
  leaving, reversible; content already in the first viewport at load never
  fades in; no-JS/reduced-motion static). Evidence in `PROGRESS.md`
  "Scroll feel upgrade" and `TESTING.md` R29–R30. Detector after this: 20
  URL scans → 38 raw findings, all intentional families (transient
  low-contrast warnings from an earlier draft eliminated).
- **Writing & talk links (2026-12-31):** the owner supplied the Medium article
  URLs and the UINXT talk link from the resume PDF; all five writing items and
  the talk now link out from `/about/` (`content/profile.ts` `href` fields,
  `TalkItem` type, conditional "not linked yet" notes, new content test → 17
  tests). See `PROGRESS.md` "Writing & talk links from the resume".
- `git status` clean; nothing pushed or deployed (no remote).

## Current task
None — redesign M1–M5 and the re-critique fixes are complete and committed.
Do not push/deploy. Keep `PRODUCT.md` constraints (evidence-only content,
privacy, honest local links, case-study `needsReview` flags, no push/deploy).

## Next task (fresh-session target)
- Optional polish only (all P3/advisory): reconcile the DESIGN.md type ramp
  with the layout-specific font sizes so the 50 source `design-system-*`
  advisories clear; consider a gallery position cue if hidden scrollbars are
  ever revisited.
- Owner-only items remain in `MISSING_INFO.md` (case-study approvals, contact
  posture, optional local-project demos, push + Pages). Article/talk links are
  done (from the resume).

## Outstanding issues / owner-only items (MISSING_INFO.md)
- Review the four professional case studies and clear `needsReview` where
  approved (tests treat it as boolean).
- Confirm public email/location posture and omission of phone/resume PDF.
- Optionally publish repos/demos or better screenshots for local-only projects.
- Push to `codeabider/portfolio` and enable GitHub Pages — only after explicit
  approval. Manual Back/Forward cache check on `/projects/` after deployment.

## How to verify
- `npm install && npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build`, then serve `build/` under `/portfolio/`
  and check `/portfolio/`, deep project/case-study links, and
  `/portfolio/does-not-exist/` → 404 page.
- Confirm `build/` contains no PDF/resume/private content.
- Headless Chrome + CDP probes (Node 26 built-in `WebSocket`) work well for
  screenshots at 390×844 / 1440×900 and for lightbox/filter/focus checks;
  remember to restart any static server after rebuilding (`vite preview` can
  serve stale hashed assets).
