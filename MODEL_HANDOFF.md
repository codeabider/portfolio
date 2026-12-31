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
    - Final commit (this one) — SmoothScroll `lastSetY` resync after snaps,
      second-pass QA and docs (`DESIGN.md`, `README.md`, `PRODUCT.md`,
      `KNOWLEDGE.md`, `PLAN.md`, `TESTING.md` Q1–Q10, `PROGRESS.md`).
- Final evidence: check 0/0, 17 tests, lint 0, both builds green, BASE_PATH
  crawl 8 routes 200 + 404 + 9 assets + 0 unprefixed, 18/18 route×viewport
  sweep clean, snap/trail/tuner/animation probes in `TESTING.md` Q1–Q10.

## Current task

None — second pass delivered on the branch. Next human step: owner glance at
the Tuner defaults / colours, then merge. Do not push/deploy without explicit
approval.

## Next task (optional follow-ups)

- Regenerate `static/og-image.png` in Butter & Plum (still Signal City card).
- Owner check on a real GPU phone/desktop: scene brightness at night, tuner
  defaults, snap feel (headless timing is distorted by software WebGL).
- If the owner prefers the tuner hidden for visitors, gate the `.scene-tuner`
  markup behind a query flag or build env in `JourneyScene.svelte`.
- Merge `feat/pastel-journey-redesign` → `main`, then push/Pages when approved.

## Outstanding issues / owner-only items

- `MISSING_INFO.md` items unchanged (case-study approvals, contact posture,
  local-project demos, push + Pages).
- Accepted quirks: three logs one caught `console.error` when WebGL is
  unavailable (poster still renders); settle snaps need JS (no-JS shows the
  plain static stacks/lists); tuner overrides live in localStorage per device.

## How to verify

- `npm run check && npm run test && npm run lint && npm run build`
- `BASE_PATH=/portfolio npm run build` + serve under `/portfolio/` (crawl
  routes, 404, assets, prefixed URLs).
- `npx vite preview --host 127.0.0.1 --port 4173` then headless Chrome + CDP at
  1440×900 and 390×844: wait for `.journey-stage.is-live`; sample scroll
  progress; check `.xp-step`/`.work-step` `--stack-o`, `#tuner-*` sliders,
  `[data-snap]` ghost resolution, `scrollWidth == innerWidth`, console logs.
  Restart the preview server after each rebuild.
