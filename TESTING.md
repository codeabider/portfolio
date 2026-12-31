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
| R18 | M5 site-wide sweep (10 routes × 2 viewports) | 0 console errors, 0 failed requests, 0 overflow, 0 text <13px, 0 heading skips, 1 H1, all images have alt | Pass (2026-12-31) — all 20 combos clean; `/404.html` direct URL logs one expected SvelteKit not-found error (probe artifact) |
| R19 | M5 no-JS at 390×844 (`/`, `/about/`, `/projects/`) | Mobile nav links visible, menu button hidden, reveals visible, content present | Pass — `#mobile-nav` block with Work/Experience/About/Contact, `.menu-btn` none, reveal opacity 1, 8 cards on `/projects/` |
| R20 | M5 skip link, reduced motion, home hierarchy | Skip link first tab stop; reduced motion disables drift and keeps reveals visible; first employer within 2 viewports | Pass — active element `.skip-link`; reveal opacity 1, `.drift` transform none; UBS top 692px @1440×900 (first viewport) and 1136px @390×844 (~1.35 viewports); mobile home height 5599px (was 8742) |
| R21 | M5 detector scans (`impeccable detect`) | Source + URL scans at both viewports, every rule family classified | Source: 50 findings, all advisory (48 font-size off the DESIGN.md ramp, 1 radius 5px, 1 shadow rgba), 0 warning/error. URL: 20 scans → 52 raw findings (26 warning / 26 advisory / 0 error): intentional eyebrow system (kicker-above-heading 16 + hero-eyebrow-chip 10) + intentional advisories (em-dash 8, nested-cards 8, numbered labels 8, grid background 2). 0 undersized-text (was 58), 0 line-length (was 17), 0 skipped heading, 0 unbalanced heading, 0 straggler (was 42); raw total 167 → 52 |
| R22 | M5 align + optical (`impeccable measure`) | 16 align + 16 optical runs, classify hits | 8 raw align hits, all the known intentional wordmark lockup on desktop; 0 optical. One real 4px near-miss on mobile home (Browse-all button vs gallery hint) fixed via shared 1rem gutter; re-measured 0 |
| R23 | M5 BASE_PATH build + crawl | 8 routes 200, unknown → 404, prefixed assets, 0 unprefixed URLs | Pass — `/portfolio/` 200 ×8, `/portfolio/does-not-exist/` 404, 34 assets OK, 0 unprefixed, 0 bad assets |
| R24 | M5 stale-content grep on `build/` | No old claims/tokens/asset references; no PDF | Pass — no "each one local-first", "the preview says so", "hosted on GitHub Pages", "Clipboard unavailable", "Ink & signal", "Fraunces", old palette; no PDF in `build/` |
| R25 | M5 cleanup | README/PRODUCT/PLAN reflect Signal City; unused font dep removed; og-image in new world | Pass — README rewritten; PRODUCT incumbent = Signal City; `@fontsource-variable/fraunces` uninstalled (package.json + lockfile); `og-image.png` regenerated 1200×630 in Signal City (PNG header check passes) |
| R26 | Re-critique (dual independent pass) | Fresh design review + detector/browser evidence; compare to 28/40 | **32/40 — good** (was 28/40); heuristics 3,3,3,3,4,3,3,3,4,3; cognitive load 8/8; 0 P0, 1 P1, 1 P2, 10 P3; all 24 prior findings verified fixed in rendering (lightbox enlargement partial at review time). Report + resolutions appended to `CRITIQUE.md` |
| R29 | Scroll feel: smooth glide + scroll story (2026-12-31) | Wheel input glides with inertia and lands exactly; everything else native; staggered reveals cascade; reduced motion / no-JS keep content visible | Pass — glide samples 154→245→301→330→344→352→**360** for a 360px wheel input (exact landing; float-position tracking fixes the Chrome fractional-scrollTo stall); reduced motion jumps natively (240 immediately); device/touch emulation flips `pointer: fine` to false so the glide never attaches; horizontal deltaX over the gallery moves only the track (0→540px, page stable); keyboard End scrolls natively without fighting; wheel while the lightbox is locked does nothing; regression: check 0/0, 17 tests, lint 0, both builds + BASE_PATH crawl clean, 20/20 CDP sweep clean |
| R30 | Two-way section fade + scroll progress line (2026-12-31) | Sections brighten entering from below and dim leaving above, both directions, scroll-linked; first viewport never half-dimmed; 2px cyan progress line at top; no-JS / reduced motion static | Pass — fade evidence on a block: entry 0.221 → 0.687 → 1, steady 1, exit 0.32 → 0 (scroll-linked, reversible); initial-viewport rule keeps content already on screen at opacity 1 at load (mobile first viewport fully opaque); reduced-motion and no-JS: opacity 1, `animation: none`; progress bar 0 → 0.52 → 1 and hidden on the 404; detector after the rule: 20 URL scans → 38 raw findings (20 warning + 18 advisory, all intentional families) — the 7 transient `low-contrast` warnings from an earlier mid-fade draft are gone |
| R28 | Writing & talk links from the resume (2026-12-31) | Five Medium article links + one UINXT YouTube link on `/about/`; notes only when unlinked; tests cover hrefs | Pass — 5 `medium.com/p/…` + 1 `youtu.be/k3PKQ8a1dtE` links in built `/about/`, each `target="_blank" rel="noopener noreferrer"`; 0 leftover unlinked notes; new content test passes (17 tests); check 0/0, lint 0, build OK; CDP 1440×900 + 390×844: 0 overflow, 0 text <13px; YouTube target confirmed via oEmbed, Medium URLs verified from resume PDF annotations only (Cloudflare blocks automated fetches) |
| R27 | Post-critique fixes (F1–F12, B1–B2) | No-JS hero visible; gallery starts still on touch and stops on manual input; lightbox enlarges at 1440 and mobile; 44px targets; no-JS filters explained; accent = Live only; Experience list de-duplicated + quiet draft note; Contact email row compact + input only on failure; RAG gloss; invalid filter URL normalised | Pass (2026-12-31) — no-JS 390: header static 347px, H1 top 418 (/), 426 (/about/), toolbar hidden + note on /projects/; gallery: desktop 0→540px then 0 after toggle/pointerdown, mobile stays 0 until Play (then 348px); lightbox 1440 painted 1181×738 vs inline 1118×699, mobile dialog 390×413 / image 390×243 vs inline 356×223; targets wordmark 44×44, nav 44px, footer 44px; badges: 0 accent badges in cards, detail accent only on Live status; Experience 4 muted review notes, 0 amber badges, 0 summaries; Contact link+Copy same row (171px + 71×44), input absent until failure then 307px focused/selected [0,19]; invalid category → `/projects/`; RAG deep link unchanged. Re-run: check 0/0, 16 tests, lint 0, both builds, BASE_PATH crawl clean, 20/20 CDP combos clean, URL detect 52 raw (intentional families only), align 8 wordmark hits / optical 0 |

## Pastel Journey redesign (2026-12-31) — planned before implementation

| ID | Scenario | Expected | Status |
|---|---|---|---|
| P1 | Automated suite (M1–M4) | `npm run check` 0/0, `npm run test` 17 pass, `npm run lint` exit 0, `npm run build` + `BASE_PATH=/portfolio npm run build` green, crawl clean | not run |
| P2 | Day theme inner pages (1440×900, 390×844) | `/experience/`, `/about/`, `/contact/`, `/projects/`, a project, a case study, 404 render with pastel light palette, no overflow, 1 H1 | Pass (M1, 2026-12-31) — 8 routes day + night at 1440×900, About/Experience day + Contact night at 390×844: `scrollWidth == innerWidth`, 1 H1, body bg `rgb(251,245,236)` day / `rgb(22,21,43)` night, Fraunces applied; screenshots reviewed |
| P3 | Night toggle | Toggle switches `data-theme="night"`, persists in localStorage across routes and reload, no flash on reload, label updates, scene not broken | Pass for shell (M1) — click sets `data-theme=night`, localStorage `night`, label "Switch to day theme", meta `#16152b`; survives client nav to `/contact/` and reload (script sets attribute pre-paint); OS dark preference ignored (stays day). Scene check pending M2 |
| P4 | Cursor | Fine pointer: custom ring/dot follows and grows on links; hidden on coarse pointer and reduced motion; native cursor kept | not run |
| P5 | 3D scene render (M2) | Canvas present on home at 1440 & 390 with non-blank pixels; no console errors; scene pauses when tab hidden | Pass (M2, desktop 1440×900) — `.journey-stage.is-live` reached, 0 console errors/warnings, WebGL frames rendered through the lazy chunk; mobile 390 check + visibility pause re-checked in the home layout (M3). Chunk `three` 564 KB raw / 143 KB gzip, separate from the page chunk |
| P6 | Scene journey | Scroll 0 / 25 / 50 / 75 / 100% shows car advancing along the route, sunrise → day → sunset → night, country → forest → beach; ending is night beach | Partial (M2) — stage frames at 0/30/50/68/80/90/100% show car advancing, country quilt → forest → wildflower hills, sunrise → golden day → sunset → moonlit night with moon, stars, beams and fireflies; final beach frame blocked by the old full-width home footer, re-verified on the new home layout (M3) |
| P7 | Scene fallback | Reduced motion, no-JS and WebGL failure show the static poster with hero text readable | Partial (M2) — poster is the always-rendered base layer (SVG sunrise scene) under the canvas; full no-JS / reduced-motion / WebGL-off browser checks run on the new home (M3) |
| P8 | Home structure | 01 hero + scroll cue, 02 one experience in view at a time (all 4 reachable), 03 two cards per row, 04 list, 05 contact, footer; all original links/labels still present | Pass (M3) — DOM check at 1440×900: all original copy (case-insensitive for the intentional uppercase styles) and 12 hrefs present; 4 XP cards with case-study links (opacity 1.000 one at a time at p=.15/.30/.45, others 0); work grid `grid-template-columns: 357px 357px` with 4 cards; 3 AI links; 05 CTAs; footer links |
| P9 | Home responsive | 1440×900 and 390×844: scene right / centred, text overlaps scene slightly on desktop, ~70% centred copy on mobile, no horizontal overflow, readable contrast | Pass (M3) — desktop: scene 58vw right, copy column 66vw overlapping with paper-wash feather; mobile 390×844: scene centred full-width behind, hero + XP copy 273px (70vw) centred, section plates 84vw, 0 horizontal overflow at every sampled scroll (9 positions each) and at 1440; screenshots reviewed at both sizes |
| P10 | Inner-page scroll behaviour unchanged | SmoothScroll glide + Reveal two-way fade still work on `/experience/`, `/about/`, `/contact/` | not run |
| P11 | No hardcoded old palette | No `#2fe6ff`/`#ff4fd8`/`#05070d` outside tokens/poster; lightbox, diagram, chips, cards use tokens | Partial (M1) — grep clean in all components/routes except `SignalField.svelte` and `routes/+page.svelte` (both replaced in M2/M3) |
| P12 | Self-review + remediation | Findings recorded; one remediation pass; re-check | not run |
