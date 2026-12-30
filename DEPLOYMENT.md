# Deployment — GitHub Pages

Target: `https://codeabider.github.io/portfolio/` (project site, repo
`codeabider/portfolio`).

## How it works

`.github/workflows/deploy.yml` runs on pushes to `main` (or manual dispatch):

1. `npm ci`
2. `npm run check`, `npm run test`, `npm run lint`
3. `BASE_PATH=/portfolio npm run build` → `build/`
4. Uploads `build/` as a Pages artifact and deploys it.

All routes are prerendered; unknown paths serve `build/404.html` (the
Svelte not-found page) — GitHub Pages handles this automatically for a
`404.html` at the site root.

## First-time setup (owner)

1. Push this repo to GitHub as `codeabider/portfolio`.
2. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub
   Actions**.
3. Push to `main` (or run the workflow manually from the Actions tab).
4. Verify `https://codeabider.github.io/portfolio/`, a deep link
   (`/portfolio/projects/magical-companion/`), and an unknown path.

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
- [ ] Case studies reviewed (`needsReview` cleared where approved)
- [ ] No phone number, resume PDF, or private files in `build/`
- [ ] Screenshots/illustrations labelled correctly
- [ ] Deep links and 404 work under `/portfolio/`
