# Model Handoff

## Current state

- Branch **`feat/pastel-journey-redesign`** (cut from `main` at `9425bfe`),
  working tree clean after the final docs commit;
  nothing pushed or deployed (no remote). `resume/` untracked/gitignored.
- **Pastel Journey redesign — second pass complete (2026-12-31):**
  - First pass: `0f724f7` plan+deps, `b1912ac` M1 foundation (tokens, night
    toggle, cursor), `388575f` M2 scene + `dfec8a0` lint, `cbabc5a` M3 home
    journey, `cdc2813` M4 polish + docs.
  - Owner review (notes 1–8 + inspiration image):
    - `e189cb2` N1 — coastal finale with sea on the **right** of the road,
      camera further up/zoomed out (`height 88, back 28, look −6, fov 36,
shift 7` in `src/lib/scene/settings.ts`), "Tune scene" panel with five
      live sliders + Reset, persisted in `localStorage['journey-settings']`.
    - `1814365` N2 — 03 featured projects as two pinned two-card rows; shared
      `installSettleSnap` (`src/lib/scroll/snap.ts`, `bus.ts`) so home stacks
      never rest half-faded; XP numbering `04 / 04 → 01 / 04`; trail with
      dots + "Next ↓ company" / "End of the road"; glide 120ms time constant
      and ~0.85 viewport per-gesture cap.
    - `a44bef3` N3+N4 — all four tab pages use `<Reveal stagger snap>` for
      intros and per-card chapters (init cascade + scroll fades) and
      `<SettleSnap />` resolves any visible half-faded chapter at rest by the
      smallest move; glide verified.
    - `07e3bde` N5 — "Butter & Plum" palette from the inspiration image
      (butter-cream ground, plum ink/buttons, teal + coral accents, aubergine
      night), Outfit Variable display (Fraunces + Space Grotesk retired),
      refreshed scene colours (turquoise sea, grey road with white dashes,
      golden sand, coral car, ~190 wildflower clusters along the road, violet
      night grade), recoloured poster / SVG previews / favicon, icon-only
      mobile tuner.
    - `781da43` — SmoothScroll `lastSetY` resync after snaps, second-pass QA
      and docs (`DESIGN.md`, `README.md`, `PRODUCT.md`, `KNOWLEDGE.md`,
      `PLAN.md`, `TESTING.md` Q1–Q10, `PROGRESS.md`).
  - Third pass (owner follow-up, 2026-12-31) — `42f34a1`:
    - GitHub activity panel — `scripts/fetch-github-activity.mjs` writes
      `src/lib/github-activity.ts` (369 days, 81 contributions, 40 commits in
      `workout-tracker`, recent events) and `GitHubActivity.svelte` renders it
      on home between 03 and 04; `.github/workflows/deploy.yml` gained a daily
      `schedule` cron and a refresh step before the checks (push to `main`
      still builds + deploys under `/portfolio/`).
    - Video preview slot — commented `TODO(video previews)` `<video>` block in
      `ProjectCard.svelte` + `static/videos/projects/` (`.gitkeep`, README
      with naming/ffmpeg/LFS notes); cards unchanged until the owner uncomments
      after adding clips.
    - Docs updated (`DEPLOYMENT.md`, `README.md`, `DESIGN.md`, `KNOWLEDGE.md`,
      `PLAN.md`, `TESTING.md` G1–G7, `PROGRESS.md`).
  - Fourth pass (owner follow-up, 2026-12-31), final commit on the branch:
    - Removed the custom cursor (`CursorRing.svelte`, `--cursor-*` tokens) —
      default OS pointer restored, `::selection` untouched.
    - Removed ALL JS scroll interception/writing: `SmoothScroll.svelte`
      (wheel glide), `SettleSnap.svelte`, `src/lib/scroll/{snap,bus}.ts`,
      Reveal `snap` prop, `installSettleSnap` on home and `<SettleSnap />` on
      the four tab pages. Scrolling is native everywhere (wheel, trackpad
      momentum/diagonal gestures, touch, keyboard, scrollbar).
    - Kept passive scroll-linked visuals: scene progress, stack `--stack-o`
      cross-fade (hand-over within ±0.025 viewport → crisp snap-in-place with
      no scroll movement), Reveal fades now `clamp(90px, 16vh, 180px)`.
    - Docs updated (DESIGN Motion & scroll rewritten, KNOWLEDGE, README,
      PLAN, TESTING S1–S5, PROGRESS).
- Freshness follow-up (2026-12-31): `npm run refresh:github` + `predev` hook
  added; committed snapshot refreshed (83 contributions, 42 commits). The
  widget is still a build-time snapshot: live site updates when the deploy
  workflow runs (push to `main` / daily cron / manual dispatch); CI does not
  commit the refreshed file back.
  - Fifth pass (owner test notes, 2026-12-31), final commit on the branch:
    - `src/lib/reveal/fade.ts` shared fade engine (Reveal wraps it; fade band
      `clamp(160px, 30vh, 280px)`; ≈270px at 900px); `RevealProse.svelte`
      fades each Markdown block on case-study pages; home GitHub panel wrapped
      in `<Reveal stagger>`.
    - `Subhead.svelte`: in-flow tab header + fixed overlay bar (heading +
      compact filter chips on Work, no description; 53px desktop / ~49px
      mobile) triggered by an IO sentinel; `aria-hidden`/`inert` swap between
      bar and in-flow chips; focus fallback on Projects when a filter hides
      the bar. Used on `/projects/`, `/experience/`, `/about/`, `/contact/`.
    - Docs updated (DESIGN, KNOWLEDGE, README, PLAN, TESTING T1–T8, PROGRESS).
- Final evidence: check 0/0, 17 tests, lint 0, both builds green, BASE_PATH
  crawl 8 routes 200 + 404 + 9 assets + 0 unprefixed, 18/18 route×viewport
  sweep clean, native-scroll + fallback + panel probes in `TESTING.md`
  Q1–Q10, G1–G7, S1–S5 and T1–T8.

## Current task

None — fifth pass (sticky tab sub-headers, consistent scroll fades, case-study
prose fade, GH widget fade) delivered on the branch.
Next human steps: review, merge `feat/pastel-journey-redesign` → `main`, push
to GitHub, set Settings → Pages → Source = GitHub Actions once (see
`DEPLOYMENT.md`); after that every push to `main` deploys and the daily cron
refreshes the GitHub snapshot. Do not push/deploy without explicit approval.

## Next task (optional follow-ups)

- Regenerate `static/og-image.png` in Butter & Plum (still Signal City card).
- Owner check on a real GPU phone/desktop: scene brightness at night, tuner
  defaults, snap feel (headless timing is distorted by software WebGL).
- If the owner prefers the tuner hidden for visitors, gate the `.scene-tuner`
  markup behind a query flag or build env in `JourneyScene.svelte`.
- Drop 20s clips into `static/videos/projects/<slug>.mp4` and uncomment the
  `TODO(video previews)` block in `ProjectCard.svelte` (instructions also in
  `static/videos/projects/README.md`).
- First deploy: push to GitHub, enable Pages (GitHub Actions source), confirm
  the workflow refreshes the snapshot and deploys `/portfolio/`; scheduled
  runs only start once the workflow is on `main`.

## Outstanding issues / owner-only items

- `MISSING_INFO.md` items unchanged (case-study approvals, contact posture,
  local-project demos, push + Pages).
- Deploy workflow was not executed here (no remote); it is validated by static
  review, `npm ci --dry-run` and local runs of the snapshot script.
- Accepted quirks: three logs one caught `console.error` when WebGL is
  unavailable (poster still renders); stack fading needs JS (no-JS/reduced
  motion show plain static lists); tuner overrides live in localStorage per
  device; resting exactly on a stack boundary (±~22px) can leave the hand-over
  partially faded until the next scroll — accepted with native scrolling.

## How to verify

- `npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build` + serve under `/portfolio/` (crawl
  routes, 404, assets, prefixed URLs).
- `npx vite preview --host 127.0.0.1 --port 4173` then headless Chrome + CDP at
  1440×900 and 390×844: wait for `.journey-stage.is-live`; sample scroll
  progress; check `.xp-step`/`.work-step` `--stack-o`, `#tuner-*` sliders,
  `[data-snap]` ghost resolution, `scrollWidth == innerWidth`, console logs.
  Restart the preview server after each rebuild.
