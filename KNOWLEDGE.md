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

## Directory map (planned)
- `content/profile.ts` — profile, positioning, strengths, skills, highlights,
  writing/talks, education, contact.
- `content/projects/<slug>.ts` — one file per project (typed metadata +
  Markdown body + gallery + architecture/data flow + decisions/challenges).
- `content/experience/<slug>.ts` — roles/case studies (typed + Markdown body,
  `needsReview` flag).
- `static/images/projects/<slug>/` — screenshots / original illustrations.
- `static/` — favicon, og-image, `.nojekyll`.
- `src/lib/` — types, content loader, components, styles.
- `src/routes/` — prerendered SvelteKit routes.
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
