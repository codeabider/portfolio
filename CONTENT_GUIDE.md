# Content Guide

All site content lives in `content/` as typed TypeScript. No CMS, no backend,
no runtime API calls. Edit a file, run the checks, and the site rebuilds.

## Add a project

1. Create `content/projects/<slug>.ts` (slug = lowercase, hyphenated, unique).
2. Export a default object `satisfies Project` (see `src/lib/types.ts`).
3. Add preview images to `static/images/projects/<slug>/`.
4. Run `npm run test` (checks fields, categories, related slugs, file
   existence), `npm run check`, then `npm run build`.

Required fields: `slug`, `title`, `tagline`, `description` (card text),
`kind`, `status`, `timeframe`, `featured`, `categories`, `tags`, `stack`
(grouped `[{label, items}]`), `gallery`, `body` (Markdown overview &
motivation), `features`, `architecture`, `dataFlow`, `contribution`,
`decisions`, `challenges`, `lessons`. Optional: `role`, `repoUrl`, `demoUrl`,
`linksNote`, `related` (slugs; related projects are also auto-derived by shared
category), `needsReview`.

Categories (`CATEGORIES` in `src/lib/types.ts`): `Frontend`, `AI Agents`,
`RAG`, `Full Stack`, `Experiments`. Kinds: `Personal project`, `Experiment`,
`Learning project`.

### Honest links

- Local-only projects: set `repoUrl: null, demoUrl: null` and write a
  `linksNote` such as “Local project — no public repository; walkthrough
  available on request”. Never invent a GitHub URL.
- Estimates keep a `~` prefix; do not add metrics you cannot evidence.

### Architecture & data flow

`architecture: { layers: [{ title, items: [{ label, note?, accent? }] }] }`
renders as stacked layers with connectors. `dataFlow` is a numbered list of
steps, written in the order a request/feature actually travels.

### Decisions & challenges

`decisions: [{ title, body, tradeoff? }]`, `challenges: [{ title, body }]`,
`lessons: string[]`.

## Gallery items: screenshot vs illustration

```ts
{
  src: '/images/projects/<slug>/preview.jpg',      // path under static/
  srcSmall: '/images/projects/<slug>/preview-720.jpg', // optional 720–800px variant for srcset
  width: 1440, height: 900,
  kind: 'screenshot' | 'illustration',
  alt: '...', caption: '...'
}
```

- **Screenshot**: a real capture of the app. Caption states where/when it was
  captured. Recommended size ~1440×900, plus a 720–800px-wide `srcSmall`
  variant. If the variant is not 720px wide, set `srcSmallWidth` to its actual
  pixel width so the `srcset` descriptor is correct. Keep files < 400 KB
  (JPEG via `sips -s format jpeg` on macOS).
- **Illustration**: an original, hand-authored SVG (`illustration.svg`,
  viewBox `0 0 1200 750`) in the site palette. `alt` and `caption` must say it
  is an original illustrative preview, **not** an application screenshot. Cards
  and the lightbox show an “Illustrative preview” badge; screenshots show a
  “Screenshot” badge. Never use stock imagery or fake UI that looks real.

## Add an experience role / case study

Create `content/experience/<slug>.ts` exporting a default `satisfies
CaseStudy`: `slug`, `company`, optional `companyNote` (e.g. anonymised client
description), `role`, `timeframe`, `startSort` (`YYYY-MM`, drives timeline
order newest-first), `location`, `summary`, `bullets`, `technologies`,
`needsReview`, `body` (Markdown: product context, responsibilities,
challenges, approach, collaboration, outcomes, lessons), optional
`architecture` (generic original diagram) and `outcomes`.

**`needsReview: true`** shows a “Draft case study — pending owner review
before publication” notice on the case-study page and a “Draft · review” pill
on `/experience/`. To clear it: review the wording, then set
`needsReview: false` in that file and rebuild. Content tests only require
`needsReview` to be a boolean, so clearing flags never breaks `npm run test`
or the deploy workflow. Never include proprietary code,
internal screenshots, or confidential employer material — keep case studies
grounded in resume statements only.

## Profile, contact & identity

Edit `content/profile.ts` for name, role, headline, positioning, summary,
location, email, GitHub, LinkedIn, strengths, AI focus, highlights, skill
groups (no percentages — evidence links point at project/case-study routes),
writing entries (`title` + optional `href`), talks (`title` + optional `href`),
and education. `/about/` renders an external link when `href` is present and
falls back to a plain title with an honest note when it is not. The phone
number is deliberately not published; do not add it. `siteUrl` is the canonical base used for
canonical/OG URLs.

## Screenshots workflow (live sites)

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --no-first-run \
  --window-size=1440,900 --virtual-time-budget=9000 \
  --screenshot=/path/out.png https://…
```

Inspect the capture before publishing. If the first scene is a plain gate or
sign-in wall, prefer an illustrative preview labelled as such over a
misleading capture.

Markdown bodies may link to root-relative paths (`/projects/...`, `/images/...`);
`renderMarkdown` prefixes them with the configured base path automatically, so
body links and images work under `BASE_PATH`. External URLs are left untouched.

## Verify before publishing

```bash
npm run check && npm run test && npm run lint && npm run build
BASE_PATH=/portfolio npm run build   # then inspect build/ for /portfolio/ prefixes
```

Confirm `build/` contains no PDF/resume/private files (`resume/` is
gitignored and must never be copied into the build).
