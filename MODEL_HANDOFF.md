# Model Handoff

## Current state
- Local `main`, **nothing pushed or deployed** (no remote). `resume/` is
  untracked/gitignored; `build/` has no PDF/private files.
- Original build (M1–M4) accepted at `331ccb1` (check 0/0, 16 tests, lint 0,
  both builds, link crawl, CDP probes). `CRITIQUE.md` (28/40, 24 findings) is
  the redesign brief.
- **"Signal City" redesign in progress (started 2026-12-30):**
  - M1 foundation + shell — `c710278` (+ `a97e428` CursorRing fix).
  - M2 home (`+page.svelte`, `AutoGallery`, featured order) — `bacecc5`.
  - M3 projects gallery + detail + lightbox — the commit after `bacecc5`
    (`feat: redesign projects gallery, detail page and lightbox`), includes
    the previously uncommitted `ProjectCard.svelte` work, the 4-filter
    projects index, the migrated detail page, the full-viewport mobile
    lightbox with single/multi-image chrome, recolored SVG illustrations and
    `ArchitectureDiagram`. Details + evidence in `PROGRESS.md` ("Redesign M3").
- Current checks on M3: `npm run check` 0/0, `npm run test` 16 passed,
  `npm run lint` exit 0, `npm run build` and `BASE_PATH=/portfolio npm run build`
  succeed (9 routes incl. 404, 34 internal assets OK, 0 unprefixed URLs).
- Stale docs still to clean up in M5 (see below): `README.md` (still describes
  "Ink & signal" + Fraunces + `@fontsource-variable/*` for all fonts),
  `PRODUCT.md` ("incumbent implementation is Ink & signal"), `package.json`
  (`@fontsource-variable/fraunces` unused), `PLAN.md` stack/font line.

## Current task
Redesign **M4 — Experience + case studies + About + Contact + 404** (not
started). Work from `CRITIQUE.md` findings and the list below; keep
`PRODUCT.md` constraints (evidence-only content, privacy, honest local links,
case-study `needsReview` flags, no push/deploy).

### M4 checklist
1. **Global token cleanup:** `--sage` and `--copper` are undefined in
   `src/app.css` and still used in `src/routes/experience/+page.svelte`,
   `src/routes/experience/[slug]/+page.svelte`, `src/routes/about/+page.svelte`,
   `src/routes/contact/+page.svelte` (ArchitectureDiagram, Lightbox, project
   detail are already migrated). Replace with `--muted` / `--muted-dim` /
   `--warn`; also remove any old green-black rgba backgrounds left on these
   pages.
2. **Experience list** — verify "Draft · review" badge no longer stretches
   (F2: `.role-head` align-items + `.badge` global rule may already cover it);
   fix nested bullets inheriting timeline dots/borders/line fragments via
   child combinators `.timeline > li` / `.timeline > li::before` (F3); cap
   role summary/bullet line length ~68ch (F9); labels ≥13px incl. `.t-company`.
3. **Case-study pages** — remove duplicated sidebar "At a glance" /
   "Highlights" content and duplicate "Outcomes" H2 (F7: sidebar only
   non-duplicative facts — stack, timeframe, links, related case studies;
   demote sidebar labels to `<h3>` or bold text); cap prose/bullets to 68ch (F9).
4. **About** — rewrite paragraph 2 so it doesn't repeat the lead (F15); make
   Writing honest: link published pieces or label unpublished ones + an honest
   line such as "Not published online yet — ask me for a copy." (F16); add a
   compact next-step band after Education linking to case studies and contact
   (F17); check heading wrap / orphan ("by.") (F14); cap body copy (F9).
5. **Contact / CopyEmail** — cause-neutral failure wording ("Couldn't copy
   automatically — the address is selected, press Ctrl/Cmd + C") and one live
   region only (F23); fix copy button wrapping below the field at 1440px
   (`flex: 1 1 12rem; min-width: 0` or intentional full-width stack) (F24);
   migrate tokens.
6. **404** — verify it renders in Signal City tokens and has a useful next step.

## Next task after M4
**M5 — site-wide QA + docs:**
- `npm run check`, `npm run test`, `npm run lint`, `npm run build`,
  `BASE_PATH=/portfolio npm run build`; serve under `/portfolio/` (deep links +
  404) and re-run the link/asset crawl.
- Re-check all 8 pages at 390×844 and 1440×900 (screenshots + CDP probes):
  overflow, heading outline, focus order, lightbox, no-JS nav/reveals,
  reduced motion, functional text <13px, `.chip .count`/`.zoom`/`.side-card h3`
  /`.t-company`-style micro-labels.
- Run detector scans / `measure align` / `optical` if the impeccable tooling
  is available; re-run `/impeccable critique` to compare the 28/40 score.
- Docs cleanup: `README.md` (Signal City + self-hosted Space Grotesk in
  `static/fonts/`, Inter/JetBrains via `@fontsource-variable/*`), `PRODUCT.md`
  (incumbent = Signal City), remove unused `@fontsource-variable/fraunces` from
  `package.json` (+ lockfile), update `PLAN.md` (redesign milestones all
  ✅ / stack font line), `DESIGN.md` if components changed, `TESTING.md`,
  `PROGRESS.md`, `MODEL_HANDOFF.md`.
- End with a clean git tree. **Never push or deploy without explicit owner
  instruction.**

## Acceptance criteria
- `CRITIQUE.md` findings F2–F4, F6–F7, F9–F10, F12–F24 addressed or explicitly
  judged intentional; `PLAN.md` redesign milestones M1–M5 and `DESIGN.md`.
- `PRODUCT.md` constraints preserved (evidence-only, no invented metrics, no
  phone/resume PDF, honest local-only links, `needsReview: true` until owner
  approves, no push/deploy).

## Outstanding issues / owner-only items (MISSING_INFO.md)
- Review the four professional case studies and clear `needsReview` where
  approved (tests treat it as boolean).
- Confirm public email/location posture and omission of phone/resume PDF.
- Supply article URLs and talk links for the About "Writing & talks" list.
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
