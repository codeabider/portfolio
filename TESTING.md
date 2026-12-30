# Testing — portfolio

Test scenarios and recorded evidence for the SvelteKit portfolio. Results below
are as recorded during M1–M4 on 2026-12-30 (see `PROGRESS.md`); this file does
not claim a fresh re-run after the docs-only `impeccable init` session.

## Automated checks

| ID | Scenario / command | Expected | Recorded result (2026-12-30) |
|---|---|---|---|
| A1 | `npm run check` | 0 errors, 0 warnings | Pass — 0 errors, 0 warnings |
| A2 | `npm run test` | Content and markdown suites pass | Pass — 16 passed in 2 files (content integrity 12 + markdown 4) |
| A3 | `npm run lint` | ESLint exits 0 | Pass — exit 0 |
| A4 | `npm run build` | Production build succeeds, all routes prerendered | Pass — 17 `index.html` routes + `404.html` |
| A5 | `BASE_PATH=/portfolio npm run build` | Build succeeds; internal URLs prefixed with `/portfolio/`; canonical/OG absolute | Pass — no unprefixed `href`/`src` for internal routes/assets; canonical and OG absolute |
| A6 | `build/` privacy audit | No resume PDF, phone number, or private material in `build/` | Pass — no PDF/resume files; `resume/` gitignored and untracked |

### Content integrity coverage (`tests/content.test.ts`)

- At least the current 8 projects exist with unique slugs; each project has
  non-empty required fields (title, tagline, description, body > 200 chars,
  ≥3 features, ≥2 architecture layers, ≥3 data-flow steps, ≥1 contribution /
  decision / challenge / lesson / gallery item, ≥2 tags, ≥1 stack group).
- Categories are valid; featured projects include local-ai-observer,
  magical-companion, workout-buddy, and workout-tracker.
- Related slugs exist; gallery files (and `srcSmall` variants) exist on disk;
  illustrations are labelled "illustration" and use `.svg`.
- Public links are honest: repo URLs point to `github.com/codeabider/`, demo
  URLs are `https://`, and projects without either must carry a `linksNote`.
- Category counts cover all projects.
- At least 4 case studies exist, sorted newest-first, each with `needsReview`
  boolean, non-empty company/role, body > 500 chars, ≥3 bullets, ≥2
  technologies, ≥1 outcome.
- Profile identity fields and link formats; 6 skill groups; 5 writing items.
- No phone number, `TODO`, `lorem ipsum`, or `.pdf` reference in published
  content.
- `favicon.svg`, `og-image.png`, and `.nojekyll` exist; `og-image.png` is
  1200×630 (PNG header check).

### Markdown coverage (`tests/markdown.test.ts`)

- `prefixBase` prefixes root-relative `href`/`src` with an explicit base, and
  prefixes the bare root `"/"` to `"/portfolio/"`.
- External, protocol-relative, and fragment URLs are untouched.
- An empty base path (local dev / root build) is a no-op.

## Browser / manual scenarios

| ID | Scenario | Expected | Recorded result (2026-12-30) |
|---|---|---|---|
| B1 | Serve `build/` under `/portfolio/`; request `/portfolio/`, `/portfolio/projects/`, `/portfolio/projects/magical-companion/`, `/portfolio/experience/`, case study, `/portfolio/about/`, `/portfolio/contact/` | All return 200 | Pass — all 8 checked URLs returned 200 |
| B2 | Request unknown path (`/portfolio/does-not-exist/`) | HTTP 404 with Svelte `404.html` fallback rendered | Pass |
| B3 | Projects filter `?category=RAG` | URL syncs, 2 cards shown, RAG button `aria-pressed=true`; open Magical Companion then Back restores filtered state; Work nav unfilters to 8 cards | Pass — via CDP against `/portfolio` build |
| B4 | Project gallery lightbox keyboard behavior | Opens with focus on Close; background `inert` (including skip link); body scroll locked; Tab/Shift+Tab trapped skipping disabled controls; Esc closes and returns focus to trigger; scroll/inert restored | Pass — via CDP |
| B5 | `/about/` with JavaScript disabled | `.reveal` content computed opacity 1 | Pass — `@media (scripting: none)` fallback |
| B6 | Thank-you-note body contains `<name>` | Escaped code text in built HTML, no fabricated element | Pass |
| B7 | Responsive layouts at 1440×900 and 390×844 (emulated) | No horizontal overflow; hamburger present at 390px; pages readable | Pass — `scrollWidth == innerWidth` at 390px; screenshots reviewed for home, projects, project detail, experience, case study, about, contact, 404 |
| B8 | Nav `aria-current` on detail pages; canonical/OG URLs derive from `profile.siteUrl` | Correct section marked; canonical/OG use `https://codeabider.github.io/portfolio` | Pass |
| B9 | Reduced motion / no-JS reveals | Motion disabled with preference; content never stays at opacity 0 | Pass (code audit + `Reveal` 900ms fallback) |
| B10 | Back/Forward cache restore in a real browser | In-page bfcache restore keeps state intact | **Not verified** — not exercisable in headless Chrome; SvelteKit history handling verified via `history.back()` and code audit. Manual check recommended after deployment (filter on `/projects/`, open a project, press Back) |

## Failures and remediation history

- **Review cycle 1 (High):** projects filter used native `history.replaceState`
  and local state that diverged from URL/back navigation. Fixed: SvelteKit
  `goto(replaceState)` with URL-derived reactive filter and prerender guard.
- **Review cycle 1 (Medium):** lightbox lacked a focus trap, background inert,
  and scroll lock. Fixed with enabled-only focus trap, background inert
  (including skip link), body scroll lock + restore, and focus return to
  trigger. Re-verified via CDP (B4).
- **Review cycle 1 (Medium):** content tests blocked the documented workflow
  (adding projects / clearing `needsReview`). Fixed by making tests generic
  (counts ≥ current, `needsReview` is boolean, current slugs present).
- **Review cycle 1 (Lows):** escaped `<name>` in Markdown, canonical derived
  from `profile.siteUrl`, section-prefix `aria-current`, lightbox reset on slug
  change, removed meaningless `aria-pressed`, softened overclaiming case-study
  verbs, `@media (scripting: none)` reveal fallback, markdown base-path
  prefixing + `srcSmallWidth`.
- **Review cycle 2:** `prefixBase` now receives an explicit base and also
  prefixes bare `href="/"`; tests exercise the `/portfolio` branch; skip link
  added to the lightbox inert set (verified via CDP). Commit `a30c58a`.
- **Orchestrator final verification:** on HEAD `331ccb1`, check 0/0, 16 tests
  passed, lint exit 0, both builds green, 17 routes + 404, link crawl reported
  0 broken routes/assets and 0 unprefixed internal URLs. Focused re-review found
  no open High/Medium.
- **Open:** B10 (manual bfcache check post-deploy); owner review of case-study
  wording and optional content/assets in `MISSING_INFO.md`.

## Signal City redesign (2026-12-30 →)

The redesign fixes the 24 `CRITIQUE.md` findings on the new "Signal City"
world (`DESIGN.md`). M1/M2 evidence is logged in `PROGRESS.md`; the table below
records the scenarios checked for each redesign milestone.

| ID | Scenario | Expected | Recorded result |
|---|---|---|---|
| R0 | Redesign M1 (shell) + M2 (home) | New tokens/fonts, no-JS mobile nav, truthful footer, proof-first home order, featured 2 frontend + 2 AI | Pass — see `PROGRESS.md` "Redesign M1"/"Redesign M2" (check 0/0, 16 tests, lint 0, builds green, screenshots at 1440×900 + 390×844, source/URL detect only intentional advisories) |
| R1 | M3 automated checks | check 0/0, 16 tests, lint 0, both builds green | Pass (2026-12-31) — check 0 errors/0 warnings; test 16 passed (2 files); lint exit 0; `npm run build` + `BASE_PATH=/portfolio npm run build` OK |
| R2 | M3 BASE_PATH build | 8 routes + 404 under `/portfolio/`, internal URLs prefixed, assets load | Pass — `/portfolio/` 200 ×8, unknown path 404, 34 internal assets 200, 0 unprefixed internal URLs |
| R3 | Projects index heading outline (F20) | H1 → H2 per card, no H1→H3 skip | Pass — 1×H1 "Projects" + 8×H2 card titles (390 & 1440) |
| R4 | Projects index lead copy (F6) | No "each one local-first" / "the preview says so"; honest note pointing to cards | Pass — lead rewritten; cards carry a "Local-only · no public repo" badge for the 5 projects without repo/demo |
| R5 | Projects filters (F22) | 4 filters, no per-chip counts, "Showing X of 8", overlap note, URL state + aria-pressed + keyboard + invalid fallback | Pass — All/Frontend/AI Agents/RAG (44px tall chips); `?category=RAG` → 2 cards; keyboard Enter on Frontend → 4 cards; Space on AI Agents → 4 cards, URL `?category=AI+Agents`; `?category=Bogus` → All/8; focus stays on pressed chip; status line "Showing 2 of 8 projects in RAG. Some projects appear under more than one category." |
| R6 | ProjectCard one link per destination (F21) | Card title is the only project-detail tab stop; demo/repo links remain separate; "View project" non-focusable | Pass — cards with repo+demo expose 3 anchors (title, demo, repo), local-only cards 1; clicking the "View project →" affordance falls through to the stretched title link; focus ring drawn on the card |
| R7 | Project detail preview (F4, F13) | No overlay kind badge, no doubled illustration label, spacing above "Data flow", no old tokens | Pass — 0 overlay badges on `.main-preview`; caption below the image is the single label; "Data flow" gap 28px; zoom hint 13px; 0 text <13px; 0 overflow (birthday-card + magical-companion, 390 & 1440) |
| R8 | Lightbox mobile enlargement (F10) | Dialog image visibly larger than inline preview at 390×844 | Pass — dialog 390×844, displayed bitmap 390×244 vs inline preview 358×223 (full-viewport dialog, `object-fit: contain`) |
| R9 | Lightbox chrome (F18, F19) | Single-image galleries: no counter/arrows; ≥44px controls; icon glyphs are SVG | Pass — single-image: only Close (44×44, focus on open); multi-image (temporary 2-item gallery, reverted): `1 / 2`, Previous/Next/Close all 44×44, ArrowRight/Left navigate, Tab cycles Close → Previous → Next → Close |
| R10 | Lightbox focus/inert/Esc (regression) | Focus trapped, background inert, scroll locked, Esc restores | Pass — `main > .wrap` + header/footer/skip-link inert while open; body overflow hidden; Tab stays on Close (single-image); Esc closes, focus returns to `.main-preview`, inert + scroll restored |
| R11 | Reduced motion on new pages | Reveals visible, transitions off | Pass — `prefers-reduced-motion: reduce` → reveal opacity 1, transition 1e-05s |
| R12 | Illustration palette (redesign consistency) | No old lime/olive/ivory/copper in previews | Pass — 7 SVGs recolored to Signal City hex values; baked-in "ILLUSTRATIVE PREVIEW — NOT A SCREENSHOT" labels kept; geometry unchanged |
| R13 | M4 Experience list (F2, F3, F9) | Badge pill not stretched; nested bullets free of timeline rail/dots; long text ≤64ch | Pass (2026-12-31) — `.role-head .badge` 147×33 @1440 (13px) & 156×35 @390 (14px); `.bullets li` ::before `none`, border-left 0, padding-left 0; summary/bullets/teaser at 64ch; teaser h2 32px/24px; 0 overflow, 0 text <13px |
| R14 | M4 Case study (F7, F9) | Single "Outcomes" H2; sidebar only non-duplicative facts; no duplicated bullets | Pass — 1×H2 "Outcomes" (from body); sidebar has 1 card (Technologies); "At a glance"/"Highlights" gone; review notice badge 147×33 / 156×35; 64ch prose; 0 overflow, 0 text <13px |
| R15 | M4 About (F14–F17) | New intro facts, balanced H1 with no orphan, honest Writing/Talks notes, next-step band | Pass — h1 "Frontend depth, AI close by." = 2 lines at 1440 & 390; intro paragraphs 686px (64ch); Writing note "Not linked here yet — ask me for a copy or a link."; Talks note "No recording or slides linked yet."; next-step band links `/experience/` + `/contact/` |
| R16 | M4 Contact / CopyEmail (F23, F24) | Cause-neutral failure text, one live region, no button wrap surprise, tokens migrated | Pass — mocked success → status "Email copied to clipboard.", button label stays "Copy email", button not a live region; mocked rejection → "Couldn't copy automatically — the address is selected, press Ctrl/Cmd + C.", input focused + selected [0,19], status class `failed`; input 307×49 + button 307×50 deliberately stacked full-width in 360px card @1440 (305px @390); 0 overflow |
| R17 | M4 404 + old-token sweep | 404 renders in Signal City; no `--sage`/`--copper`/old palette left | Pass — H1 + 3 CTAs, 0 overflow, 0 text <13px; grep clean across `src/` and `static/` SVGs |
