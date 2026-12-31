# Portfolio — Harshdeep Bilaiya

A static, prerendered portfolio for a senior frontend engineer who also builds
practical local-first AI systems. Design: **Pastel Journey — Butter & Plum**
— butter-cream paper, deep plum type and pill buttons, Outfit display sans,
coral/teal accents, an optional night theme, and a scroll-driven low-poly
road-trip scene (country lane → forest → wildflower hills → coastal road with
the sea on the right, sunrise → night) with a live "Tune scene" camera panel;
full system in [DESIGN.md](DESIGN.md).

Live: https://codeabider.github.io/portfolio/ (GitHub Pages, deployed by the
workflow on every push to `main` and refreshed daily).

## Stack

- SvelteKit 2 + Svelte 5 (runes) + TypeScript (strict) + Vite
- `@sveltejs/adapter-static` — every route prerendered, `404.html` fallback
- Content layer: typed TypeScript files in `content/` (one file per project /
  case study, Markdown bodies rendered with `marked`)
- Self-hosted fonts (no runtime Google Fonts requests, all via
  `@fontsource-variable/*`): Outfit Variable (display), Inter Variable
  (body), JetBrains Mono Variable (labels)
- `three` (tree-shaken, lazily imported as its own ~143 KB gzip chunk) for the
  procedural home-page journey scene; a static SVG poster is the no-JS /
  reduced-motion-before-load / WebGL-failure fallback
- Vitest content-integrity tests, `svelte-check`, ESLint

## Quick start

```bash
npm install
npm run dev        # local preview at http://localhost:5173 (refreshes the GitHub snapshot first)
npm run refresh:github  # refresh src/lib/github-activity.ts from the public GitHub profile
npm run check      # svelte-check / TypeScript
npm run test       # Vitest
npm run lint       # ESLint
npm run build      # production build → build/ (root paths)
BASE_PATH=/portfolio npm run build   # GitHub Pages subpath build
npm run preview    # preview the production build
```

## Structure

```text
content/
  profile.ts            # identity, strengths, skills, writing, education
  projects/<slug>.ts    # one typed file per project (metadata + Markdown)
  experience/<slug>.ts  # one typed file per role / case study
  skills.ts             # resume-only content for the /skills/ Skill Trail
src/
  lib/types.ts          # Project, CaseStudy, Profile types
  lib/content.ts        # eager glob loader, helpers (featured, related, counts)
  lib/markdown.ts       # marked renderer
  lib/components/       # Seo, Reveal, RevealProse, Subhead, JourneyScene,
                        # GitHubActivity, ProjectCard, Lightbox,
                        # ArchitectureDiagram, CopyEmail, ScrollProgress,
                        # TrailScene, SkillTree, TrailIcon, …
  lib/reveal/fade.ts    # shared two-way scroll-fade engine (rAF, passive)
  lib/scene/journey.ts  # procedural three.js world + scroll-driven day cycle
  lib/scene/settings.ts # camera defaults/limits for the Tune scene panel
  lib/trail/ride.ts     # pure hold/transition timeline for /skills/ ride mode
  lib/github-activity.ts # generated snapshot of the public GitHub profile
  routes/               # /, /projects, /projects/[slug], /experience,
                        # /experience/[slug], /skills, /about, /contact, +error
scripts/
  fetch-github-activity.mjs # build-time refresh of the GitHub snapshot (Actions)
static/
  favicon.svg  og-image.png  .nojekyll  robots.txt
  images/projects/<slug>/   # screenshots / original SVG illustrations
  images/skills/            # pastel hill tiles for the /skills/ scene
  videos/projects/          # optional 20s preview clips (see README there)
.github/workflows/deploy.yml  # GitHub Pages (snapshot refresh → check/test/lint → build → deploy)
tests/                  # content integrity, markdown, GitHub snapshot, skills/ride
```

## Editing content

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) — adding a project is one new file in
`content/projects/` plus images in `static/images/projects/<slug>/` — and
[EDITING_GUIDE.md](EDITING_GUIDE.md) for keeping resume-derived UI copy
(profile, highlights, skills, Skill Trail) in sync with the resume.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md). Pushing to `main` deploys automatically via
`.github/workflows/deploy.yml` (GitHub Pages, Actions source, base path
`/portfolio`).

## Known open items

See [MISSING_INFO.md](MISSING_INFO.md) (owner review of case studies, article
URLs, local-project demos).
