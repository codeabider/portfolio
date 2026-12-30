# Knowledge — portfolio

## Stack & constraints
- SvelteKit 2 + Svelte 5 + TypeScript + Vite, `@sveltejs/adapter-static`.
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
- `src/lib/` — types, content loader (`content.ts`), markdown helper, `withBase()` helper, components (Seo, Reveal, SignalField canvas, ProjectCard, Lightbox, ArchitectureDiagram, CopyEmail).
- `src/routes/` — prerendered SvelteKit routes: `/`, `/projects`, `/projects/[slug]`, `/experience`, `/experience/[slug]`, `/about`, `/contact`, `+error` (fallback `404.html`).
- `tests/content.test.ts` — Vitest content-integrity suite (run via `npm run test`).
- `static/images/projects/<slug>/` — birthday-card real screenshot (+720px srcset variant); all other projects use hand-authored SVG illustrations labelled "Illustrative preview" (workout-tracker and thank-you-note-threejs live UIs gate behind sign-in/name input, so screenshots were not representative).
- `.github/workflows/deploy.yml` — GitHub Pages deployment.

## Key decisions
- SvelteKit adapter-static with all routes prerendered → correct deep links and
  refresh behaviour on GitHub Pages without hash routing.
- Content as typed TS modules with Markdown bodies → one-file project editing,
  type-safe metadata, no CMS/backend.
- Real screenshots for deployed apps; original abstract illustrations for
  local-only AI projects (clearly labelled).
- Professional case studies stay resume-grounded and flagged `needsReview`.

## Sources inspected
- Resume: Harshdeep Bilaiya, Senior Frontend Engineer, 10+ YoE. UBS (Aug 2025–),
  Nagarro (Jun 2022–Jul 2025), Globant (May 2018–May 2022), Cognizant
  (Feb 2016–May 2018). B.E. CS, Rishiraj Institute of Technology (2011–2015).
- Local projects: magical-companion, local-ai-observer, workout-buddy,
  magic-wand, ai-agent-tutorial, workout-tracker, birthday-card,
  thank-you-note-threejs (GitHub remote), react-chat-app, etc.
- GitHub: https://github.com/codeabider.

## Gotchas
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
