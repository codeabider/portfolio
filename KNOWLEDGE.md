# Knowledge — portfolio

## Stack & constraints

- SvelteKit 2 + Svelte 5 + TypeScript + Vite, `@sveltejs/adapter-static`.
- Fonts (self-hosted via `@fontsource-variable/*`): Fraunces Variable display,
  Inter Variable body, JetBrains Mono labels. Space Grotesk is retired.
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
- `src/lib/` — types, content loader (`content.ts`), markdown helper, `withBase()` helper, components (Seo, Reveal, JourneyScene, CursorRing, SmoothScroll, ScrollProgress, ProjectCard, Lightbox, ArchitectureDiagram, CopyEmail).
  - `src/lib/scene/journey.ts` — procedural three.js world (terrain, road ribbon, car, instanced trees/palms/rocks/umbrellas, sea, clouds, fireflies, time-of-day keys) and scroll controller; `createJourney(canvas, stage, { reduced, onReady })`.
  - `src/lib/components/JourneyScene.svelte` — fixed `aria-hidden` home stage: inline SVG sunrise poster (always rendered, permanent fallback), canvas, dawn/dusk/night grading layers, stars, sun/moon orbs; lazy `import('$lib/scene/journey')`.
  - Theme lives in `src/app.css` tokens (`:root` day, `:root[data-theme='night']`), toggled in `+layout.svelte`, applied pre-paint by the inline script in `src/app.html` from `localStorage.theme`.
  - Removed in the pastel redesign: `SignalField`, `AutoGallery`, `Parallax` components and the `.snap-gallery`/`.grid-bg`/`.glow`/`.drift` CSS.
- `src/routes/` — prerendered SvelteKit routes: `/`, `/projects`, `/projects/[slug]`, `/experience`, `/experience/[slug]`, `/about`, `/contact`, `+error` (fallback `404.html`).
- `tests/content.test.ts` — Vitest content-integrity suite (run via `npm run test`).
- `static/images/projects/<slug>/` — birthday-card real screenshot (+720px srcset variant); all other projects use hand-authored SVG illustrations labelled "Illustrative preview" (workout-tracker and thank-you-note-threejs live UIs gate behind sign-in/name input, so screenshots were not representative).
- `.github/workflows/deploy.yml` — GitHub Pages deployment.

- `/` home (redesign 2026-12-31): fixed journey scene right on desktop / full-viewport behind on mobile; 01 hero + scroll cue; 02 highlights as a pinned single-card stack (`--xp-o` cross-fade, plain list without JS/reduced motion); 03 featured projects as a 2-column grid; 04 AI list; 05 contact panel; `.site-footer.is-home` left-column footer on desktop and transparent on mobile.

## Key decisions

- SvelteKit adapter-static with all routes prerendered → correct deep links and
  refresh behaviour on GitHub Pages without hash routing.
- Content as typed TS modules with Markdown bodies → one-file project editing,
  type-safe metadata, no CMS/backend.
- Real screenshots for deployed apps; original abstract illustrations for
  local-only AI projects (clearly labelled).
- Professional case studies stay resume-grounded and flagged `needsReview`.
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

## Gotchas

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
