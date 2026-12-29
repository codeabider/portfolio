# Model Handoff

## Current state
- Repo initialized (`main`, no commits yet, no remote).
- `INSTRUCTIONS.md` and `resume/` present; docs `PLAN.md`, `PROGRESS.md`,
  `KNOWLEDGE.md`, `MODEL_HANDOFF.md` created.
- No site implementation yet.

## Current task
Implement the complete SvelteKit portfolio (M1–M3) per `PLAN.md` and the
orchestrator brief: scaffold, content layer, all pages/components, assets,
docs, workflow, tests.

## Next task
Independent review by reviewer subagent; remediation if needed; final
verification (build with/without `BASE_PATH`, tests, check, lint, served
subpath check, screenshots), then local git commits.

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
