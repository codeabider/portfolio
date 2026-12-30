# Model Handoff

## Current state
- Complete implementation + remediation cycles 1 and 2 (final) on `main`, no
  remote, nothing pushed/deployed. `git status` clean. Re-review confirmed
  all prior findings resolved; cycle 2 fixed the last 2 Lows
  (prefixBase root handling + skip-link inert).
- Commits: `5f9c5c6` scaffold, `25ce54d` routes/assets/docs, `9851610` docs,
  `70a61f4` remediation cycle 1, plus follow-up fix + docs commits (see
  `git log`).
- All checks green 2026-12-30 (post-remediation): check 0/0, test 14 passed,
  lint exit 0, build + BASE_PATH build OK, 17 routes + 404.html. CDP
  real-time checks (a)–(d) from the review all pass.
- `resume/` untracked/gitignored; `build/` has no PDF/private files.

## Current task
No open findings. Implementation is complete and verified; awaiting owner
review / deployment decision.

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
