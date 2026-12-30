# Model Handoff

## Current state
- Complete implementation on `main`, no remote, nothing pushed/deployed.
- Commits: `5f9c5c6` (scaffold + content layer), `25ce54d` (all routes, assets,
  docs, workflow) — plus this docs commit.
- All checks green 2026-12-30: check 0/0, test 12 passed, lint exit 0,
  build + BASE_PATH build OK, 17 routes + 404.html, subpath serve verified,
  CDP filter/lightbox checks passed, screenshots inspected.
- `resume/` untracked/gitignored; `build/` has no PDF/private files.

## Current task
Independent review of the completed implementation; remediate critical/high
findings only (max 2 cycles per milestone), then final verification.

## Next task
Owner review: clear `needsReview` on approved case studies, optionally add
article URLs / local-project demos, then push and enable GitHub Pages
(see DEPLOYMENT.md).

## Acceptance criteria
See `PLAN.md` milestones M1–M4 and the orchestrator brief (content accuracy,
base path, deep links, 404, accessibility, reduced motion, no private data,
docs, GitHub Actions workflow).

## Outstanding issues / missing info
- Owner must review: professional case study wording (`needsReview: true`),
  public email/location, omission of phone, article URLs, whether to publish
  a resume PDF, screenshots/real demos for local-only AI projects.
- No push or deploy without owner instruction.

## How to verify
- `npm install && npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build` then serve `build/` under `/portfolio/`
  and check `/portfolio/`, deep project links, case-study links, and
  `/portfolio/does-not-exist/` → 404 page.
- Confirm `build/` contains no PDF/resume/private content.
