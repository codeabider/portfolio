# Knowledge — portfolio

## Stack & constraints

- SvelteKit 2 + Svelte 5 + TypeScript + Vite, `@sveltejs/adapter-static`.
- Fonts (self-hosted via `@fontsource-variable/*`): Outfit Variable display,
  Inter Variable body, JetBrains Mono labels. Space Grotesk and Fraunces are
  retired.
- Design palette "Butter & Plum" (day): butter-cream `#fbf4dc`, cream surfaces,
  plum ink `#3b1e45`, plum accent `#4a2255`, teal `#177377`, coral
  `#b54b37` / `#e9836c`; night = aubergine `#1d1329` + butter-gold `#f6ce8e`.
  Tokens live in `src/app.css`.
- `three` 0.188 + `@types/three` for the home-page journey scene, imported
  lazily (own ~143 KB gzip chunk). Everything else stays dependency-free.
- Deploy target: GitHub Pages project site `https://codeabider.github.io/portfolio/`.
  Base path supplied at build time via `BASE_PATH` env (workflow sets `/portfolio`).
- No runtime backend, no runtime API keys, no runtime GitHub API calls.
- Content must stay evidence-backed (resume, local project docs, public GitHub).
  Never publish resume PDF, phone number, proprietary code, internal screenshots,
  or confidential employer material.
- Local project docs (documents with project state) live in repo root; the
  site's own docs are README.md, CONTENT_GUIDE.md, DEPLOYMENT.md, MISSING_INFO.md.

## Directory map (implemented)

- `content/profile.ts` — profile, positioning, strengths, skills, highlights,
  writing/talks, education, contact.
- `content/projects/<slug>.ts` — one file per project (typed metadata +
  Markdown body + gallery + architecture/data flow + decisions/challenges).
- `content/experience/<slug>.ts` — roles/case studies (typed + Markdown body,
  `needsReview` flag).
- `static/images/projects/<slug>/` — screenshots / original illustrations.
- `static/` — favicon, og-image, `.nojekyll`.
- `src/lib/` — types, content loader (`content.ts`), markdown helper, `withBase()` helper, components (Seo, Reveal, RevealProse, Subhead, JourneyScene, GitHubActivity, ScrollProgress, ProjectCard, Lightbox, ArchitectureDiagram, CopyEmail).
  - `src/lib/reveal/fade.ts` — shared two-way scroll-fade engine (`registerFade(el)` → unregister; one rAF-throttled scroll listener; fade band `clamp(160px, 30vh, 280px)`; nodes already in view at load are marked "entered" and stay opaque; undo restores inline styles). Used by `Reveal.svelte` (wrapper + one-shot stagger cascade via IntersectionObserver) and `RevealProse.svelte` (registers each direct child of the rendered Markdown body, skipping `<hr>`).
  - `src/lib/components/Subhead.svelte` — tab sub-header for `/projects/`, `/experience/`, `/about/`, `/contact/`: in-flow header (eyebrow, h1, lead, optional children + `compact` snippet) plus a **fixed overlay bar** (heading + compact chips) that fades in once a 1px sentinel after the header crosses under the main header (IntersectionObserver, `rootMargin: -69px 0 0 0`). While the bar is on: bar `aria-hidden=false`, in-flow extras `inert` + `aria-hidden=true`; while off the reverse. No layout height changes, so no jump/scroll-anchoring fight.
  - `src/lib/scene/journey.ts` — procedural three.js world (terrain, road ribbon, car, instanced trees/palms/rocks/umbrellas/wildflowers, coastal sea on the right, clouds, fireflies, time-of-day keys) and scroll controller; `createJourney(canvas, stage, { reduced, settings, onReady })` → `{ setSettings, dispose }`.
  - `src/lib/scene/settings.ts` — three-free camera defaults `{ height: 88, back: 28, look: -6, fov: 36, shift: 7 }`, limits, clamping/sanitising (imported by both the scene and `JourneyScene.svelte`, so no three.js in the main chunk).
  - `src/lib/components/JourneyScene.svelte` — fixed `aria-hidden` home stage: inline SVG sunrise poster (always rendered, permanent fallback), canvas, dawn/dusk/night grading layers, stars, sun/moon orbs; lazy `import('$lib/scene/journey')`.
  - Theme lives in `src/app.css` tokens (`:root` day, `:root[data-theme='night']`), toggled in `+layout.svelte`, applied pre-paint by the inline script in `src/app.html` from `localStorage.theme`.
  - Removed in the pastel redesign: `SignalField`, `AutoGallery`, `Parallax` components and the `.snap-gallery`/`.grid-bg`/`.glow`/`.drift` CSS.
- `src/routes/` — prerendered SvelteKit routes: `/`, `/projects`, `/projects/[slug]`, `/experience`, `/experience/[slug]`, `/about`, `/contact`, `+error` (fallback `404.html`).
- `tests/content.test.ts` — Vitest content-integrity suite (run via `npm run test`).
- `static/images/projects/<slug>/` — birthday-card real screenshot (+720px srcset variant); all other projects use hand-authored SVG illustrations labelled "Illustrative preview" (workout-tracker and thank-you-note-threejs live UIs gate behind sign-in/name input, so screenshots were not representative).
- `.github/workflows/deploy.yml` — GitHub Pages deployment.

- `/` home (redesign 2026-12-31, second pass): fixed journey scene right on desktop / full-viewport behind on mobile; 01 hero + scroll cue; 02 highlights and 03 featured projects are both pinned stacks (`.stack` + `.stack-step` + `.stack-pin`, `100svh` steps, sticky pins at 24vh / 16vh, shared `--stack-o` cross-fade; 03 = two rows of two cards); 04 AI list; 05 contact panel; `.site-footer.is-home` left-column footer on desktop and transparent on mobile. Without JS/reduced motion both stacks are plain lists.
- Experience cards show descending indices (`04 / 04` → `01 / 04`) and a trail (dots + "Next ↓ Company" / "End of the road"). A fixed "Tune scene" panel (icon-only on phones) edits the camera live and persists `localStorage['journey-settings']`.
- Work / Experience / About / Contact headers use `<Subhead>` (Projects passes `compact` filter chips); the in-flow lead/paragraphs and per-card chapters use `<Reveal stagger>` (`Reveal` fade + one-shot child cascade). Case-study bodies use `<RevealProse>` (per-block fade). Home's GitHub panel sits inside `<Reveal stagger>`.

## Key decisions

- SvelteKit adapter-static with all routes prerendered → correct deep links and
  refresh behaviour on GitHub Pages without hash routing.
- Content as typed TS modules with Markdown bodies → one-file project editing,
  type-safe metadata, no CMS/backend.
- Real screenshots for deployed apps; original abstract illustrations for
  local-only AI projects (clearly labelled).
- Professional case studies stay resume-grounded and flagged `needsReview`.
- Scrolling is **native**: `SmoothScroll` (wheel glide), the idle settle-snap (`bus.ts`/`snap.ts`/`SettleSnap.svelte`), the Reveal `snap` prop and the custom cursor (`CursorRing.svelte`) were removed after the owner reported trackpad scrolling as finicky and the pointer as buggy. Nothing calls `preventDefault()` on wheel/touch, nothing writes `window.scrollTo` outside explicit user-driven UI (lightbox lock, in-page anchors/SvelteKit). Scroll-linked visuals (scene, stack `--stack-o` cross-fade, Reveal fades) only read scroll on rAF-throttled listeners. The stack hand-over completes within ±0.025 viewport; Reveal fades over `clamp(90px, 16vh, 180px)` at each edge.
- Day-default pastel design with an opt-in night theme (owner brief): all colour goes through semantic CSS tokens, so inner pages picked up the new palette without layout/behaviour changes.
- Real-time 3D scene (three.js) rather than a decorative canvas: the owner asked for a low-poly top-view car journey with a scroll-driven day cycle. It is lazy-loaded, procedural (no model assets), and always backed by an inline SVG poster for no-JS, WebGL failure and reduced-motion-before-load.
- Home scroll progress (`scrollY / (scrollHeight − innerHeight)`) drives scene progress linearly: car position on the arc-length route, lighting keys, CSS grading vars and sun/moon arcs. Reduced motion renders the scene only on scroll (no ambient rAF loop).

## Sources inspected

- Resume: Harshdeep Bilaiya, Senior Frontend Engineer, 10+ YoE. UBS (Aug 2025–),
  Nagarro (Jun 2022–Jul 2025), Globant (May 2018–May 2022), Cognizant
  (Feb 2016–May 2018). B.E. CS, Rishiraj Institute of Technology (2011–2015).
- Local projects: magical-companion, local-ai-observer, workout-buddy,
  magic-wand, ai-agent-tutorial, workout-tracker, birthday-card,
  thank-you-note-threejs (GitHub remote), react-chat-app, etc.
- GitHub: https://github.com/codeabider.

- `scripts/fetch-github-activity.mjs` → `src/lib/github-activity.ts`: build-time snapshot of the public GitHub profile (contribution calendar from `https://github.com/users/<login>/contributions` HTML — per-day `data-date`/`data-level` + tooltip counts; profile + public events from the REST API; commit counts per recently active repo from `/repos/:owner/:repo/commits?since=`). Rendered by `GitHubActivity.svelte` on home between 03 and 04. No runtime API calls on the page. Workflow runs it before `npm run check` on push/dispatch/daily cron (default branch only), tolerates failure by keeping the committed snapshot.
- `static/videos/projects/` (+ `.gitkeep`, README) is the drop-in directory for optional 20-second card clips; the `<video>` markup is a commented `TODO(video previews)` block in `ProjectCard.svelte` (and `.preview :global(video)` CSS is already in place).

## Gotchas

- ESLint rule `svelte/prefer-svelte-reactivity` flags `new Map()` / `new Set()` inside `.svelte` scripts — use plain arrays/objects for non-reactive lookups in components (the node script under `scripts/` is not linted by that rule).
- `src/lib/github-activity.ts` is generated — don't hand-edit. It is a **snapshot**, not a live feed: `npm run refresh:github` (and `predev`, so `npm run dev` always refreshes when online) rewrites it locally; `npm run build` does not fetch, the deploy workflow refreshes it right before building; on the live site it changes only when that workflow runs (push to `main`, daily 04:17 UTC cron, or manual dispatch). The refreshed copy in CI is used for that build but not committed back, so a local clone can be older than the deployed site. GitHub's own contribution calendar also lags commits (default-branch/gh-pages commits only, linked email) and its public events feed can trail by minutes to hours. It is a `.ts` module (not JSON) because the repo tsconfig doesn't enable `resolveJsonModule`.
- The public events API's PushEvent payload no longer includes commit counts (`size`/`commits` missing), so the script counts commits via the per-repo commits endpoint for repos active in the last 30 days (≤5 repos, 1 request each).
- Mobile heatmap: `.cal-inner` gets `min-width: 560px` inside a horizontal `.cal-scroll`, and onMount jumps to the far right (most recent weeks); desktop is fluid 100%.
- The three.js chunk is large; keep `import('$lib/scene/journey')` dynamic and do not import `$lib/scene/journey` types at runtime (type-only imports are erased).
- Svelte prunes CSS selectors it cannot see in markup: runtime classes (`is-live`, `is-on`) must be written as `:global(.is-live)` / `:global(.is-on)` in component styles or they are removed (and `svelte-check` warns). `class:` directives are deprecated in this Svelte version — use class strings.
- `roadBag.quad` winding matters: faces are culled if wound clockwise viewed from above. Current order: `(p0, p1, p2, p3)` with p0→p1 across the road to the right, p2 along travel.
- On the home page the fixed `.journey-stage` (z-index 0) sits behind `main` content; in no-JS mobile the header must stay `position: relative; z-index: 10` or the stage paints over it. `.cursor-pebble` starts `display: none` until JS adds `.is-on` (otherwise a ring shows at the top-left corner without JS).
- Mobile scene camera: `camK = clamp(0.95 / aspect, 1, 1.75)` raises the camera and aims _behind_ the car (`pz - CAM_LOOK * camK * 1.5`) so the car sits in the upper third above the copy; desktop keeps looking ahead (`CAM_LOOK = -4`).
- Redesign verification scripts (CDP helper, probes, screenshot matrix) live in the orchestrator temp dir, not in the repo.
- `og-image.png` was not regenerated in the pastel palette (still the Signal City card); owner-side follow-up.
- Existing `.gitignore` self-ignored itself; fix so `.gitignore` is tracked
  while `resume/` stays ignored.
- `resume/` must never be committed or copied into `build/`.
- Use `withBase`/`$app/paths` for all asset URLs so `/portfolio` deployments work.
- Do not push or deploy externally.
- Headless Chrome enforces a 500px minimum window width; use CDP `Emulation.setDeviceMetricsOverride` for true 390px checks.
- `Reveal` has a 900ms in-viewport fallback so content can never stay at opacity 0 if IntersectionObserver callbacks are delayed; `@media (scripting: none)` keeps `.reveal` visible without JS.
- Lightbox renders inside `<main>` (project page): when open it sets `inert` on header/footer/`.skip-link` and on `main`'s children except `.backdrop`, and locks body scroll. Keep that structure if refactoring the modal.
- `renderMarkdown` runs `prefixBase(html, basePath = base)` to prefix root-relative `href`/`src` with `BASE_PATH`; `GalleryItem.srcSmallWidth` feeds the `srcset` descriptor (default 720).
- Verification scripts used ad hoc live under the orchestrator temp dir (CDP probes + static `/portfolio` server), not in the repo; `npm run preview` serves at root only.
- ESLint: `svelte/no-navigation-without-resolve`, `svelte/no-at-html-tags`, `svelte/require-each-key` are intentionally off (withBase links, trusted local Markdown, small stable arrays).

## Second-pass gotchas (2026-12-31)

- Never statically import `$lib/scene/journey` or `$lib/scene/settings` values from `journey.ts`; import defaults/sanitisers from `$lib/scene/settings` and the controller type with `import type`.
- Section 03's rows stay 2-up on mobile with compact card overrides (`.work-grid :global(.project-card ...)`) and `white-space: normal` on `.badge`; measured pin height 619/612px < 844px viewport.
- `seaEdgeX(z)` gates the shoreline in from the right between z −350 and −430 and then runs `15 + 1.8 sin(0.07 z)`; `d = seaEdgeX(z) − x` is "distance inland". Route tail ends at (1, −520); camera pans right by `shift` via `smooth(0.62, 0.9, p)`.
- Camera aspect adaptation: `camK = clamp(0.92 / aspect, 1, 1.9)` raises the camera on narrow stages; when `aspect < 0.8` the camera aims behind the car (`pz − look·camK·1.45`) so it rides in the top band above mobile copy.
- Night grade is plum-indigo (`.grade-night` multiply) and night light keys are violet (`#c7b9ff`/`#a58ff0`/`#7a5fb8` → `#d0c4ff`/`#a693f2`/`#775dbb`).
- `og-image.png` is still the old Signal City card (owner follow-up); everything else (UI, scene, poster, SVG previews, favicon) uses Butter & Plum.
