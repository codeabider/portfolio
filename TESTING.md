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
