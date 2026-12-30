# Model Handoff

## Current state
- Local `main`, **nothing pushed or deployed** (no remote). `resume/` is
  untracked/gitignored; `build/` has no PDF/private files.
- Original build (M1–M4) accepted at `331ccb1` (check 0/0, 16 tests, lint 0,
  both builds, link crawl, CDP probes). `CRITIQUE.md` (28/40, 24 findings) is
  the redesign brief.
- **"Signal City" redesign in progress (started 2026-12-30):**
  - M1 foundation + shell — `c710278` (+ `a97e428` CursorRing fix).
  - M2 home (`+page.svelte`, `AutoGallery`, featured order) — `bacecc5`.
  - M3 projects gallery + detail + lightbox — `72393ca` (`feat: redesign
    projects gallery, detail page and lightbox`): finished the previously
    uncommitted `ProjectCard.svelte` work, 4-filter projects index, migrated
    detail page, full-viewport mobile lightbox with single/multi-image chrome,
    recolored SVG illustrations and `ArchitectureDiagram`.
  - M4 experience, case studies, About, Contact, 404 — the commit after
    `72393ca` (`feat: redesign experience, case study, about and contact
    pages`): token cleanup, badge pill + bullet reset + 64ch measures on
    Experience, de-duplicated case-study sidebar/Outcomes, About headline /
    intro / honest Writing notes / next-step band, cause-neutral single-live-
    region CopyEmail with deliberate stacked layout, 404 verified.
- **M5 site-wide QA + cleanup in progress** (same session): site-wide probes
  (20 route×viewport combos), no-JS/reduced-motion/skip-link checks, detector
  scans, align/optical, BASE_PATH crawl, README/PRODUCT/og-image/fraunces
  cleanup, fresh dual-agent critique. See `PROGRESS.md` "Redesign M5".
- Stale leftovers resolved in M5: `README.md` (now Signal City + self-hosted
  Space Grotesk), `PRODUCT.md` (incumbent = Signal City), unused
  `@fontsource-variable/fraunces` removed from `package.json` + lockfile,
  `static/og-image.png` regenerated in Signal City, `PLAN.md` stack/font line.

## Current task
M5 finishing touches only: fold the fresh re-critique findings (if any) into
the backlog, keep docs truthful, keep the tree clean. Do not push/deploy.
Keep `PRODUCT.md` constraints (evidence-only content, privacy, honest local
links, case-study `needsReview` flags, no push/deploy).

## Next task (fresh-session target)
- If the fresh critique surfaced any real defects, fix them on top of the
  current HEAD and re-record evidence in `PROGRESS.md` / `TESTING.md`.
- Owner-only items remain in `MISSING_INFO.md` (case-study approvals, contact
  posture, article/talk links, optional local-project demos, push + Pages).

## Outstanding issues / owner-only items (MISSING_INFO.md)
- Review the four professional case studies and clear `needsReview` where
  approved (tests treat it as boolean).
- Confirm public email/location posture and omission of phone/resume PDF.
- Supply article URLs and talk links for the About "Writing & talks" list.
- Optionally publish repos/demos or better screenshots for local-only projects.
- Push to `codeabider/portfolio` and enable GitHub Pages — only after explicit
  approval. Manual Back/Forward cache check on `/projects/` after deployment.

## How to verify
- `npm install && npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build`, then serve `build/` under `/portfolio/`
  and check `/portfolio/`, deep project/case-study links, and
  `/portfolio/does-not-exist/` → 404 page.
- Confirm `build/` contains no PDF/resume/private content.
- Headless Chrome + CDP probes (Node 26 built-in `WebSocket`) work well for
  screenshots at 390×844 / 1440×900 and for lightbox/filter/focus checks;
  remember to restart any static server after rebuilding (`vite preview` can
  serve stale hashed assets).
