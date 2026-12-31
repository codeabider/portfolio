# Model Handoff

## Current state

- Branch **`feat/skills-trail`**, cut from `feat/pastel-journey-redesign` at
  `5aa94b5`; working tree clean after the Skills-tab commit; nothing pushed or
  deployed (no remote). `resume/` stays untracked/gitignored.
- **Skills tab — "The Skill Trail" delivered (2026-12-31)** on this branch:
  - New `/skills/` route + **Skills** nav entry (desktop + mobile), stacked
    pastel story by default and a pinned horizontal ride mode on desktop.
  - `content/skills.ts`: resume-only content for 7 stops (start, Cognizant,
    Globant, skill-tree checkpoint, Nagarro, UBS, finish) + the three
    owner-supplied personal tags (weekend cyclist, PS5 gamer, Kobo reader).
  - `src/lib/trail/ride.ts`: pure timeline (`buildTimeline`, `positionAt`,
    `holdCenter`) — holds keep a stop centred, transitions pan linearly.
  - Components: `TrailScene.svelte` (sky, sun/moon, clouds, 3 parallax hill
    tiles in `static/images/skills/`, road + dashes, dusk/night tints, stars,
    inline cyclist), `SkillTree.svelte` (12 skills, 4 branches, rank pips +
    years bars, rank filter chips with `aria-pressed`/`aria-live`),
    `TrailIcon.svelte`, and `src/routes/skills/+page.svelte` (slides, HUD,
    anchor/focus handling).
  - Ride mode only when
    `(min-width: 1024px) and (min-height: 736px), (min-width: 1200px) and (min-height: 720px)`
    and no `prefers-reduced-motion`. Scroll stays native; the page only reads
    scrollY (rAF-throttled, passive) to set `--x`, `--dusk`, `--night`.
    `window.scrollTo` runs only from HUD dots, the skip link, back-to-start,
    initial `#hash`, and keyboard focus rescue.
  - Tests: `tests/skills.test.ts` (8) and `tests/ride.test.ts` (7).
  - Evidence: `TESTING.md` → "Skills tab — The Skill Trail" K1–K16, with the
    same-model self-review findings F1–F8 and the single remediation pass.
- Previous passes on `feat/pastel-journey-redesign` (unchanged): Butter & Plum
  redesign, second pass / tuner / stacks, GitHub activity panel + video slot,
  native scrolling + default pointer, sticky tab sub-headers + consistent
  scroll fades. See `PROGRESS.md` for the full log.
- **Sixth pass on top of the Skills commit (`cf7891`, 2026-12-31):** fixed
  fades/sticky after **client-side navigation** (owner report: GH widget and
  tab cards never faded, scrolling "off again"). `src/lib/reveal/fade.ts` is
  now stateless — opacity/offset come from the current rect every frame, no
  "entered" flags, plus a 90ms re-measure after registration; and
  `scroll-behavior: smooth` was removed from `html` in `app.css` so SvelteKit's
  scroll reset / Back-Forward restore are instant. The Skills tab was not
  touched. Evidence: `PROGRESS.md` "Sixth pass", `TESTING.md` U1–U7 (SPA nav
  flows: home→Work, project→Back, tab→home→GH panel, Work→Experience).
  Reminder: probe scroll effects with **client-side navigation** (clicking nav
  links from a scrolled page), not only full page loads.
- Final evidence for this branch: `svelte-check` 0 errors/0 warnings; Vitest
  **32 passed** (4 files: 17 existing + 15 new); ESLint exit 0; `npm run build`
  and `BASE_PATH=/portfolio npm run build` green; BASE_PATH crawl 6 routes 200
  - unknown 404 + tile 200, 0 unprefixed URLs across 19 HTML files; CDP probes
    for ride holds/mid-pans, fit at 1440×900 / 1366×768 / 1280×720 / 1200×720 /
    1024×768 / 1024×736, HUD/skip/back-to-start focus, filters 12/5/3/3/1,
    mobile/reduced/no-JS/night modes, 5-item nav fit 721–960, client-nav
    round-trip, 9 routes × 2 viewports sweep.

## Current task

None — Skills tab delivered and committed on `feat/skills-trail`. Next human
steps: review the branch (screenshots/commands below), then merge
`feat/skills-trail` → `feat/pastel-journey-redesign` (or directly into `main`
along with it) and push when ready. Do not push/deploy without explicit
approval.

## Next task (optional follow-ups)

- Optional mobile polish (owner: low priority): the Skills tab uses the
  stacked story on phones by design; a phone-specific tweak would be
  shortening the hero lead or the finish strengths copy.
- Optional a11y polish (owner: low priority): enlarge the HUD dot targets
  (26px, desktop-only) to ~32–36px, at the cost of a wider HUD pill at 1024px.
- Owner review of the hero copy and the "Level 01…04" vs "NN / 07" framing
  (chapters are Levels 1–4; the HUD numbers the seven stops).
- Earlier follow-ups still open: regenerate `static/og-image.png` in Butter &
  Plum; owner check on a real GPU device for the home scene; drop video clips
  into `static/videos/projects/` and uncomment the card `<video>` block;
  first deploy (push to GitHub, Pages → GitHub Actions, see `DEPLOYMENT.md`).

## Outstanding issues / owner-only items

- `MISSING_INFO.md` items unchanged (case-study approvals, contact posture,
  local-project demos, push + Pages).
- Skills-tab accepted limitations (see `TESTING.md` / `KNOWLEDGE.md`): HUD dots
  are 26px pointer targets (desktop-only secondary nav); the scene is a
  CSS/SVG composition (the home scene is the 3D one); the night-theme hero
  uses a dark plate over the scene; headless CSS smooth scroll is slow
  (settled positions exact); pre-existing `/projects/workout-tracker/` 390px
  layout width 448px is unchanged from before this branch.

## How to verify

- `npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build` + serve under `/portfolio/` (crawl
  routes, 404, tiles `/portfolio/images/skills/hills-*.svg`, prefixed URLs).
- `npx vite preview --host 127.0.0.1 --port 4173` → open `/skills/` at 1440×900
  (ride mode): scroll through all seven stops; dots, "Skip to the skill tree",
  "Back to the start ↑"; filter the skill tree; check 1280×720 and 1024×768
  fit; 390×844 stacked; reduced motion; JS disabled; night theme toggle.
- Headless CDP probe scripts from this session live in the temp dir
  (`skills-shots.mjs`, `fit.mjs`, `skills-modes.mjs`, `dbg3.mjs`,
  `widths.mjs`, `sweep.mjs`), not in the repo. Restart `vite preview` after
  each rebuild and poll `scrollY` to settle before asserting (headless smooth
  scroll is slow).
