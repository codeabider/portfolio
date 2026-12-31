# Deployment — GitHub Pages

Target: `https://codeabider.github.io/portfolio/` (project site, repo
`codeabider/portfolio`).

## How it works

`.github/workflows/deploy.yml` runs on pushes to `main`, on a daily schedule
(`cron: '17 4 * * *'`, UTC) and on manual dispatch:

1. `npm ci`
2. `node scripts/fetch-github-activity.mjs` — refreshes the public GitHub
   activity snapshot for the home-page contributions panel (`GITHUB_TOKEN` is
   passed only to raise the API rate limit; `continue-on-error`, and the
   script itself keeps the previous snapshot and exits 0 if GitHub is
   unreachable or rate-limits)
3. `npm run check`, `npm run test`, `npm run lint`
4. `BASE_PATH=/portfolio npm run build` → `build/`
5. Uploads `build/` as a Pages artifact and deploys it.

The refreshed snapshot is used for that deploy but **not committed back** to
the repo — the copy in git is the offline fallback; run
`npm run refresh:github` before a local build/preview if you want the newest
numbers on your machine.

Scheduled runs use the workflow on the **default branch** (`main`), so merge
to `main` before expecting the daily refresh. GitHub disables scheduled
workflows in repositories with no activity for 60 days — any push re-enables
them, and pushes deploy a fresh snapshot anyway.

All routes are prerendered; unknown paths serve `build/404.html` (the
Svelte not-found page) — GitHub Pages handles this automatically for a
`404.html` at the site root.

## Release outcome (2026-12-31)

- `main` pushed to `origin` (`01aa0de`, then the docs commit after it); the
  push triggered **Deploy to GitHub Pages** run
  [#52957792055](https://github.com/codeabider/portfolio/actions/runs/52957792055):
  build (snapshot refresh → check → test → lint → `BASE_PATH=/portfolio`
  build → configure-pages → upload artifact) **success**, deploy **success**.
- Pages was enabled with the API (`POST /repos/codeabider/portfolio/pages`,
  `build_type: workflow`) using the owner's stored HTTPS credential, because
  the workflow token's `enablement: true` could not create the Pages site on
  the very first run. Pages is now `https_enforced: true`, source = GitHub
  Actions; later runs (and the daily cron) need no manual step.
- Live checks after deploy: `/portfolio/` (home + scene `is-live` + GitHub
  panel showing the CI-refreshed snapshot: "119 contributions in the last
  year" with a 31 Dec busiest day), `/portfolio/projects/`,
  `/portfolio/projects/magical-companion/`, `/portfolio/experience/`,
  `/portfolio/experience/ubs-knowledge-graph-tooling/`, `/portfolio/skills/`,
  `/portfolio/about/`, `/portfolio/contact/` all **200**; unknown path →
  **404** with the custom "Page not found" page after hydration; assets
  (`og-image.png`, `favicon.svg`, skills hill tile) **200**.
- Client-side nav on the live site works: home → Work resets to top with cards
  at `[1, 1, 0, …]`, wheel to 900 fades rows and shows the 53px sticky bar;
  Skills tab loads; 0 unexpected console errors.

## Release state & first push

- Remote: `origin` → `https://github.com/codeabider/portfolio.git`
  (public repo; it was empty before the first push on 2026-12-31).
- Branches: `main` holds the whole site; the old Signal City `main` is kept
  locally as `archive/main-signal-city`; the feature branches were merged
  (fast-forward) and removed.
- The workflow's `actions/configure-pages@v5` step runs with
  `enablement: true`. On the very first run the workflow token could not
  create the Pages site (step failed before Pages existed) — Pages was then
  enabled once through the API (`build_type: workflow`), after which the
  workflow has run green and needs no manual step. On a fresh clone/account,
  either enable **Settings → Pages → Source: GitHub Actions** before the first
  push or expect to enable it once and re-run.
- After a successful run verify:
  - `https://codeabider.github.io/portfolio/` (home + scene + GH panel),
  - `/portfolio/projects/`, `/portfolio/projects/magical-companion/`,
  - `/portfolio/experience/`, `/portfolio/experience/ubs-knowledge-graph-tooling/`,
  - `/portfolio/skills/`, `/portfolio/about/`, `/portfolio/contact/`,
  - an unknown path → 404 page,
  - the Deploy workflow's next daily run (04:17 UTC) refreshes the GitHub
    activity snapshot.
- Local pushes: `git push -u origin main` (HTTPS credentials come from the
  macOS keychain helper).

## What GitHub Pages can host (and limits)

- Everything here is static (prerendered HTML, CSS, JS, fonts, images, JSON-in-
  TS snapshot, optional MP4 clips) — Pages serves it all; there is no server,
  database or runtime API call.
- Page weight: the first-load JS/CSS is small; `three.js` (~145 KB gzip) is a
  lazy chunk loaded after first paint; fonts are self-hosted (~150 KB total).
- Soft limits: published site ≤ 1 GB (recommended), ≤ 100 GB bandwidth/month,
  ≤ 10 builds/hour; hard file limit 100 MB per file on push. **Git LFS is not
  supported for Pages** — commit video/image assets as normal files.
- 20-second muted screen recordings compressed to 720p–1080p H.264 are
  typically 1–4 MB each; eight of them plus the current assets stay far below
  every limit. See `static/videos/projects/README.md` for the ffmpeg recipe.
- The build step is ~10 s and the deploy job is a single Pages action; both
  fit GitHub Actions free minutes for public repositories.

## Local subpath verification

```bash
BASE_PATH=/portfolio npm run build
# serve build/ under /portfolio/ (any static server mapping
# /portfolio/... → build files, unknown paths → build/404.html),
# then curl /portfolio/, /portfolio/projects/, a detail page, and a 404.
```

Check that every `href`/`src` in the built HTML is `/portfolio/`-prefixed and
that canonical/OG URLs use `https://codeabider.github.io/portfolio`.

Note: `static/robots.txt` is deployed at `/portfolio/robots.txt`; crawlers
only honour `robots.txt` at the domain root, so on this project subpath it is
effectively informational — harmless, but do not rely on it for SEO control.

## Custom domain (optional, later)

1. Add a `CNAME` file in `static/` with your domain (e.g. `harshdeep.dev`).
2. Set `paths.base` to `''` at build time (omit `BASE_PATH`, or set it empty
   in the workflow) and update `profile.siteUrl` in `content/profile.ts` to
   the new origin (canonical/OG URLs derive from it).
3. Configure DNS (A records / CNAME to `codeabider.github.io`) and enable
   HTTPS in Pages settings.

## Pre-publish checklist

- [ ] `npm run check && npm run test && npm run lint && npm run build` green
- [ ] `node scripts/fetch-github-activity.mjs` ran (or the committed snapshot is recent)
- [ ] Videos, if enabled, are committed in `static/videos/projects/` (not LFS) and compressed
- [ ] Case studies reviewed (`needsReview` cleared where approved)
- [ ] No phone number, resume PDF, or private files in `build/`
- [ ] Screenshots/illustrations labelled correctly
- [ ] Deep links and 404 work under `/portfolio/`
