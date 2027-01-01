# Model Handoff

## Sticky detail breadcrumbs — also uncommitted (2027-01-01)

- On top of the uncommitted dedupe pass below (still no commits/push), the
  owner asked for sticky breadcrumbs wherever present. Both breadcrumbs
  (project detail, experience detail) now use a shared
  `src/lib/components/Breadcrumbs.svelte`: a CSS-only pinned bar rendered
  inside `<main>` as an in-flow `.crumb-spacer` plus a
  `position: fixed; top: var(--header-h); z-index: 40` bar (height token
  `--crumb-h: 2.8125rem` in `app.css`, header-style translucent
  background/blur/border). Fixed, not sticky, so it stays pinned at page
  bottom even on short viewports; the spacer keeps layout height unchanged.
  No-JS mobile falls back to sticky at `top: 0` (no spacer). Both detail-page
  `.sidebar` sticky offsets are `calc(var(--header-h) + var(--crumb-h) + 1rem)`
  to clear the bar; link focus uses an inset ring.
- Also removed a duplicated CSS block accidentally left inside the
  `@media (max-width: 900px)` rule of `src/routes/experience/[slug]/+page.svelte`
  by the dedupe pass (now only `.sidebar { position: static }`).
- Evidence: `TESTING.md` B1–B7 (first pass) + R1–R8 (after remediation);
  check 0/0, 32 tests, lint 0, both builds; BASE_PATH crawl; CDP at 1440×900,
  390×844, 844×390, 320×568: bar 68–113 in view at top and max scroll, back
  link click from 844×390 page bottom, sidebar clears bar (cardTop 129), Tab
  focus ring inset, night, reduced motion, SPA nav, no-JS mobile; no console
  errors. First self-critic pass findings (sidebar clipped, sticky release at
  short viewports, stale B-range, focus ring clipped) all fixed and
  re-verified. Server and Chrome stopped and verified gone.
- Still **uncommitted** on `main` (`d4ac946`) together with the dedupe pass;
  owner review pending, no commit/push.

## Uncommitted dedupe pass — read this first (2026-12-31)

- HEAD is still `d4ac946` on `main`. **The working tree is dirty on purpose:**
  a portfolio dedupe + humanise pass (M1–M6 in `PLAN.md` / `PROGRESS.md`) is
  implemented and verified but **uncommitted, pending owner review**.
  Owner instruction: no commits, no push — do not commit, discard or push it
  unless the owner asks in a later session.
- What changed: slimmed `Profile`/`Project`/`TrailChapter`/`trailFinish`
  content model; Home §02/§04 now derive from `caseStudies`/projects; About
  skills section replaced by a Skills pointer; Contact location card slimmed;
  Experience list renders `summary`, experience detail renders
  Responsibilities/Outcomes once with the single Draft badge; project detail
  links only in the sidebar; Skills chapters/finish compacted; em dashes and
  hedging filler removed from user-visible copy (verbatim article/talk titles
  excepted); tests rewritten. No new facts; `needsReview: true` retained.
- Evidence: `TESTING.md` D1–D6 (check 0/0, 32 tests, lint 0, both builds,
  BASE_PATH crawl 18 routes + 404 with 0 broken/unprefixed URLs, grep proofs
  at 0, CDP browser checks at 1440×900 + 390×844 including Skills ride holds).
  Verification server/browsers were stopped and verified gone.
- Resume validation (TESTING V1–V8) also done: identity, roles/dates/numbers,
  skills table, education and article/talk URLs all match the Feb 2026 resume
  PDF. Three fixes were applied and re-verified: LinkedIn URL now the
  resume’s suffixed form, React summary wording restored to the resume’s,
  and the Svelte & SvelteKit webinar sentence restored to About.
- Engineering Strengths were then restored at the owner’s request
  (2027-01-01, TESTING S1–S4): `Profile.strengths` (4 resume items) renders
  only on About, and the summary’s “translating complex requirements…”
  sentence is back. Every discrete resume fact is now covered (phone number
  intentionally unpublished). Do not re-drop the strengths section without
  owner instruction.
- Next step is the owner's: review the diff (`git diff`), then discard
  (`git checkout -- .` / `git restore .`) or commit it themselves. Live site
  still serves the committed `d4ac946` release until then.

## Current state

- **`main` is the release branch** and holds the complete site: Butter & Plum
  "Pastel Journey" redesign (scene, tuner, stacks, GitHub activity panel,
  video slot, sticky tab sub-headers, consistent scroll fades), native
  scrolling + default pointer, and the Skills tab ("The Skill Trail").
- Branches:
  - `main` — everything (fast-forwarded from `feat/skills-trail` at release).
  - `archive/main-signal-city` — the old `main` (`9425bfe`, Signal City era
    plus its scroll-feel commits) kept as a local archive branch.
  - `feat/pastel-journey-redesign`, `feat/skills-trail` — merged and deleted
    after release (history is in `main`).
- Remote: **`origin` → `https://github.com/codeabider/portfolio.git`** (repo
  was empty before the first push). Pages: **GitHub Actions** source; the
  deploy workflow's `actions/configure-pages@v5` runs with `enablement: true`
  so the first run enables Pages if it is not on yet. Target URL:
  `https://codeabider.github.io/portfolio/`.
- Deploy workflow (`.github/workflows/deploy.yml`): triggers on push to `main`,
  daily cron `17 4 * * *` UTC, and manual dispatch; steps: `npm ci` → refresh
  GitHub activity snapshot (`scripts/fetch-github-activity.mjs`, `GITHUB_TOKEN`,
  `continue-on-error`) → `check` → `test` → `lint` → `BASE_PATH=/<repo> build`
  → `configure-pages` → `upload-pages-artifact` → `deploy-pages`.
- Release evidence recorded in `PROGRESS.md` / `TESTING.md` (final release
  section): check 0/0, 32 tests (4 files), lint 0, `npm run build` +
  `BASE_PATH=/portfolio npm run build` green, subpath crawl clean, 18/18
  route×viewport sweep ok (incl. `/skills/`), reduced-motion / no-JS /
  WebGL-off checks pass, `build/` contains no PDF/resume/private files.

## Session history (all in `main`)

1. Original portfolio (Ink & signal) and "Signal City" redesign — commits up
   to `9425bfe` (now `archive/main-signal-city`).
2. Pastel Journey redesign on `feat/pastel-journey-redesign`:
   `0f724f7` plan+deps → `b1912ac` M1 tokens/night toggle/fonts →
   `388575f` M2 three.js journey scene (+`dfec8a0`) → `cbabc5a` M3 home
   journey layout → `cdc2813` M4 polish + docs.
3. Owner review pass 1 (notes 1–8 + inspiration image): `e189cb2` coastal
   sea-right finale, zoomed-out camera, Tune scene panel → `1814365` pinned
   two-up work rows, settle-snap, descending XP indices, trail → `a44bef3`
   tab-page reveal consistency + lighter glide → `07e3bde` Butter & Plum
   palette, Outfit display type, scene colour refresh + wildflower borders →
   `781da43` glide/snap fix + docs.
4. GitHub activity panel + video preview slot: `42f34a1` (build-time snapshot
   script `scripts/fetch-github-activity.mjs` → `src/lib/github-activity.ts`,
   `GitHubActivity.svelte`, workflow refresh + daily cron, commented
   `TODO(video previews)` in `ProjectCard.svelte`,
   `static/videos/projects/`).
5. Simplification pass: `cf3d33a` removed the custom cursor (`CursorRing`),
   the wheel glide (`SmoothScroll`) and the settle-snap system — native
   scrolling everywhere, default pointer.
6. Freshness: `62b6cd5` `refresh:github` script + `predev` hook.
7. Sticky tab sub-headers + consistent fades: `5aa94b5` (`fade.ts` engine,
   `RevealProse.svelte`, `Subhead.svelte` fixed overlay bar, home GH panel
   wrapped in `Reveal`).
8. Skills tab: `f6037aa` ("The Skill Trail" — `/skills/` route + nav entry,
   `content/skills.ts`, `TrailScene`, `SkillTree`, `ride.ts`, tests) and
   `7859ea9` (`EDITING_GUIDE.md`).
9. Client-side navigation fix: `db1f9be` — stateless fade engine +
   `scroll-behavior: smooth` removed (fades/sticky had broken on tab clicks).
10. Release pass: README structure fix, `configure-pages` `enablement: true`,
    refreshed GitHub snapshot, full verification, old `main` archived,
    `main` fast-forwarded, pushed to `origin` (Pages deploy).

## Current task

Owner review of the uncommitted dedupe pass above (see top section). The
underlying release is complete and **live**. `main` is pushed to `origin`
(`https://github.com/codeabider/portfolio.git`, up to date with local `main`).
Pages is enabled (GitHub Actions source, HTTPS enforced) and the Deploy
workflow run 52957792055 (attempt 2) is green: build + deploy succeeded.
Live URL: **https://codeabider.github.io/portfolio/** — verified 200 on home
(3D scene live, GitHub panel refreshed in CI), all 7 inner routes, assets and
the custom 404; live client-side navigation, scroll fades and the 53px sticky
bar were re-checked. The daily cron (`17 4 * * *` UTC) refreshes the GitHub
snapshot and redeploys; every push to `main` also deploys.
`archive/main-signal-city` is a local-only archive branch (not pushed).

## Next task (optional follow-ups)

- Regenerate `static/og-image.png` in Butter & Plum (still the Signal City
  card).
- Optional: drop 20-second clips into `static/videos/projects/<slug>.mp4` and
  uncomment the `TODO(video previews)` block in `ProjectCard.svelte`.
- Optional owner polish (Skills tab): enlarge HUD dots (26px secondary nav),
  phone hero copy length, hero copy / "Level 01…04" vs "NN / 07" framing.
- Optional: re-check the night-theme home hero orb dimming; the tuner defaults
  live in `src/lib/scene/settings.ts`; tuner visibility can be gated via a flag
  in `JourneyScene.svelte` if it should be owner-only.
- If Pages was not auto-enabled by the workflow (permissions), set
  **Settings → Pages → Build and deployment → Source: GitHub Actions** once,
  then re-run the workflow.

## Outstanding issues / owner-only items (MISSING_INFO.md)

- Case-study `needsReview` approvals, contact posture, optional local-project
  demos — unchanged.
- `og-image.png` old world; accepted quirks (three logs one caught
  `console.error` with WebGL disabled; stack fading needs JS; resting exactly
  on a home stack boundary (±~22px) can leave the hand-over partly faded;
  headless timing in probes is slower than real GPUs).

## How to verify

- `npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build` + serve `build/` under `/portfolio/`
  (crawl routes incl. `/skills/`, 404, tiles, prefixed URLs, no PDF/resume).
- `npx vite preview --host 127.0.0.1 --port 4173` then headless Chrome + CDP
  at 1440×900 and 390×844: sweep all 9 routes × 2 viewports; exercise
  **client-side navigation** (click nav links from a scrolled page) when
  checking fades/sticky bars; check `/skills/` ride mode at 1440×900 and
  1280×720, stacked mobile, reduced motion, no-JS, night theme; check the
  home scene (`is-live`), tuner, GitHub panel fade, project filters.
- After pushing: `git ls-remote origin`, GitHub Actions run for "Deploy to
  GitHub Pages", then `https://codeabider.github.io/portfolio/` and deep links.
- Probe scripts live in the orchestrator temp dir (not the repo); restart
  `vite preview` after each rebuild.


## Reminder
- Skill progress math in Skills tab needs rework (per-skill years vs org tenures).

## Current branch state (2027-01-01)

- Active branch: `feat/portfolio-redesign` (not `main`). `main` remains at `d4ac946`.
- HEAD: `50772d2` (reviewer fixes). Working tree clean.
- Milestones 1 and 2 implemented; dedupe refactor and footer fix applied.
- Verification: check 0/0, tests 32/32, lint 0, build green.
- Resume PDF privacy decision pending owner replacement of `static/resume.pdf`.

## Concern-addressing pass (2027-01-01)

- Branch: `feat/portfolio-redesign` (clean after this pass). HEAD `8969ba1` + uncommitted? This pass is currently uncommitted in the working tree (no commit/push per owner policy).
- Changes: canonical env override, GitHub panel reframe, RAG scope note, tuner gating, home section reduction, positioning consistency, docs updates.
- Verification: check 0/0, tests 32/32, lint 0, both builds green.
- Owner follow-ups recorded in MISSING_INFO.md (AI artifact/demo, production AI evidence, case-study approval, writing depth). needsReview retained.
