# Plan — Personal Portfolio (Harshdeep Bilaiya)

## Goal

Build a complete, polished, static-deployable personal portfolio for Harshdeep
Bilaiya — a senior frontend engineer (10+ years) who also builds practical local
AI systems (RAG, voice/vision assistants, model integrations, coding-agent
workflows). The site must feel like the work of an experienced frontend
engineer, present only evidence-backed content, support editable Markdown/TS
case studies and projects, and deploy to GitHub Pages at
`https://codeabider.github.io/portfolio/` via GitHub Actions.

## Stack (decided)

- **Framework:** SvelteKit 2 + Svelte 5 + TypeScript + Vite, `@sveltejs/adapter-static`
  with every route prerendered (static HTML per route, `404.html` fallback for
  unknown paths on GitHub Pages).
- **Base path:** `paths.base = process.env.BASE_PATH || ''`; workflow sets
  `BASE_PATH=/${{ github.event.repository.name }}` (`/portfolio`).
- **Content layer:** typed TypeScript modules in `content/`
  (`content/profile.ts`, `content/projects/*.ts`, `content/experience/*.ts`),
  each project/case study is one file with typed metadata + Markdown body
  rendered with `marked`. Loaded eagerly via `import.meta.glob('/content/...')`.
- **Assets:** `static/images/projects/<slug>/`, `static/images/experience/`,
  `static/favicon.svg`, `static/og-image.png`. No runtime GitHub API calls.
- **Fonts:** self-hosted (no runtime Google Fonts requests): Space Grotesk
  variable in `static/fonts/`, Inter Variable and JetBrains Mono Variable via
  `@fontsource-variable/*`.
- **Testing:** Vitest for content-integrity and utility tests; `svelte-check`
  for types; ESLint/Prettier for lint/format; `vite build` for production.
- **Deployment:** `.github/workflows/deploy.yml` using official GitHub Pages
  actions (`actions/configure-pages`, `actions/upload-pages-artifact`,
  `actions/deploy-pages`). Nothing is pushed or deployed externally without the
  owner's explicit instruction.

## Design direction (redesign 2026-12-30 — replaces "Ink & signal")

- **Identity:** "Signal City" — Apple product-site polish × cyberpunk.
  Obsidian-blue surfaces (`#05070d`–`#18263f`), electric cyan signal
  (`#2fe6ff`), sparing magenta spark (`#ff4fd8`), amber only for draft/caution.
  Huge expressive type, generous space, sharp detail, confident motion.
  Full system in `DESIGN.md`. The former ink-green/ivory/lime/Fraunces look
  is deliberately not preserved.
- **Type:** Space Grotesk (self-hosted variable, `static/fonts/`) display,
  Inter Variable body, JetBrains Mono only for data/labels/numerals.
  Body measure 62–70ch, balanced headings, pretty paragraph wraps.
- **Hero:** huge name, "Frontend-first, AI applied" positioning, primary CTA
  to projects, secondary to experience, canvas node/constellation signal
  field (cyan/magenta, paused for `prefers-reduced-motion`, offscreen or
  hidden tab; static fallback). First employer appears within the first two
  viewport heights.
- **Motion:** Apple-style scroll storytelling — inertial wheel glide
  (`SmoothScroll`: wheel-only eased momentum; touch, keyboard, scrollbar,
  programmatic scrolls and reduced motion stay native), two-way scroll-linked
  section fade (brighten entering, dim leaving; first viewport never dimmed),
  2px scroll-progress line, sticky proof framing, horizontal snap galleries
  with accessible auto-scroll, staggered section reveals, subtle GPU
  transform-only parallax (`Parallax` component, ≤18px, disabled for
  reduced motion), IntersectionObserver reveals. No content is
  hidden without JavaScript and no reduced-motion user sees animation.
- **Shell details:** no visual scrollbars anywhere (scrolling still works),
  cyan `::selection`, focus-visible ring, caret color, custom cursor ring
  on fine pointers only (native cursor kept), ≥13px functional labels.
- **Responsive:** 390 / 768 / 1024 / 1440 px layouts, no horizontal overflow.
- **Accessibility:** semantic landmarks, skip link, visible focus, keyboard
  operable menu/filters/lightbox, alt text, AA contrast, reduced-motion
  support, unique title/description/OG metadata per page, no-JS navigation.

### Redesign milestones (2026-12-30, fixing all 24 CRITIQUE.md findings)

- **M1 — Foundation + shell** ✅ (2026-12-30, `c710278` + `a97e428`): new
  tokens, hidden scrollbars, header/nav/footer, no-JS mobile nav, truthful
  footer, ≥13px labels, `DESIGN.md` generated. Acceptance: check/test/lint
  green; 390×844 and 1440×900 screenshots; no overflow;
  keyboard/no-JS/reduced-motion verified.
- **M2 — Home** ✅ (2026-12-30, `bacecc5`): hero → proof/timeline (02) →
  featured snap gallery (2 frontend-forward + 2 applied-AI) → one "AI, applied"
  section linking only non-featured work → contact band. No repeated
  meta/strengths/AI rows.
- **M3 — Projects gallery + detail + lightbox** ✅ (2026-12-31, see
  `PROGRESS.md`): metadata strips instead of overlay badges, honest status
  labels, truthful lead, 4 filters with "Showing X of 8" + overlap note, one
  focusable link per card, H2 card titles on the index, mobile-enlarging
  lightbox with ≥44px SVG controls, single-image chrome hidden, Signal City
  migration of detail page, ArchitectureDiagram and SVG illustrations.
- **M4 — Experience + case studies + About + Contact + 404** ✅ (2026-12-31,
  `b9f990d`): badge pill fix, bullet timeline reset, de-duplicated case-study
  sidebar and Outcomes, About headline / intro / writing honesty / next-step
  band, cause-neutral single-live-region CopyEmail with deliberate stacked
  layout, complete `--sage`/`--copper` token cleanup, 64ch measures.
- **M5 — Site-wide QA + docs** ✅ (2026-12-31): full check/test/lint/build +
  BASE_PATH build + crawl, all routes at both viewports (CDP sweep), no-JS /
  keyboard / reduced-motion checks, detector scans both viewports,
  `measure align`/`optical`, docs cleanup (README, PRODUCT, package.json +
  unused Fraunces dep, og-image, PLAN, DESIGN, TESTING, PROGRESS,
  MODEL_HANDOFF), fresh dual-agent critique (**32/40**, was 28/40; its 1 P1,
  1 P2 and 10 P3 findings fixed and re-verified), clean tree.

## Information architecture

- `/` Home — hero, intro, CTAs, selected projects, engineering strengths, AI
  work, professional highlights, contact band.
- `/projects/` Gallery — category filters (All, Frontend, AI Agents, RAG,
  Full Stack, Experiments) with counts, polished preview cards, kind/status
  badges, links.
- `/projects/[slug]/` Project detail — overview/motivation, gallery +
  accessible lightbox, main features, architecture diagram, data flow, my
  contribution, technical decisions & trade-offs, challenges & lessons,
  stack, repo/demo links, related projects.
- `/experience/` — readable timeline of 4 roles + case study cards.
- `/experience/[slug]/` — professional case study pages (markdown): company
  or anonymized description, role/timeframe, product context, ownership,
  technical challenges, architecture approach, collaboration/leadership,
  verified outcomes only, technologies, lessons. Flagged `needsReview` where
  the owner should review before publishing.
- `/about/` — narrative, grouped skills with evidence links (no percentages),
  writing & talks, education.
- `/contact/` — email, GitHub, LinkedIn, location, copy-email affordance.
- 404 — useful not-found experience linking back to home/projects.

## Projects (8 curated, evidence-backed)

1. `magical-companion` — Magical Companion (Lumos) — local-first, voice-first
   AI companion (Svelte 5 + Three.js + FastAPI + Ollama + hybrid RAG +
   faster-whisper/Kokoro + wake phrase). [AI Agents, RAG] — local project.
2. `local-ai-observer` — Local AI Observer — private local voice + vision
   assistant (Svelte 5 + FastAPI + Ollama vision + Moonshine STT + Kokoro TTS
   - macOS camera + WebSockets + SQLite). [AI Agents, Full Stack].
3. `workout-buddy` — Workout Buddy — local-first AI workout coach: MediaPipe
   Pose Landmarker in-browser + deterministic TS rep engine + Ollama coach.
   [AI Agents, Frontend].
4. `magic-wand` — Magic Wand — Raspberry Pi 5 AI wand: Moonshine ASR + Gemma 3
   1B via Ollama, spellbook fast path, LED effects, Telegram bot; software
   tested, Pi hardware wiring pending. [AI Agents, Experiments].
5. `ai-agent-tutorial` — AI Agent Tutorial — learn-by-uncommenting local AI
   companion (Svelte + FastAPI + Ollama + RAG + streaming + voice + optional
   OpenCode Go, LESSON_01–30). [RAG, Full Stack].
6. `workout-tracker` — Workout Tracker — local-first strength/body tracker
   with optional Supabase sync; live at
   https://codeabider.github.io/workout-tracker/ . [Frontend, Full Stack].
7. `birthday-card` — Birthday Card — interactive multi-scene SvelteKit
   birthday experience; live at https://codeabider.github.io/birthday-card/ .
   [Frontend, Experiments].
8. `thank-you-note-threejs` — Thank You Note (Three.js) — personalised
   Three.js 3D thank-you note; live at
   https://codeabider.github.io/thank-you-note-threejs/ . [Experiments,
   Frontend].

## Content rules (non-negotiable)

- Use only facts from `resume/`, local project docs/source, and the public
  GitHub profile. Do not invent metrics, employers, responsibilities, or
  project details.
- Never copy the resume PDF, phone number, proprietary code, internal
  screenshots, or confidential employer material into the site or repo.
- Resume PDF stays gitignored. Phone number is not published.
- Professional case studies are grounded in resume statements; mark
  `needsReview: true` with a visible, subtle review notice until the owner
  approves.
- Local-only projects have no public repo link; show honest availability text
  instead of fake links.
- Illustrative previews are labelled "Illustrative preview"; real screenshots
  are labelled as screenshots.

## Milestones & acceptance criteria

### M1 — Scaffold, content layer, docs ✅ (2026-12-30, commit 5f9c5c6)

- SvelteKit + TS + adapter-static scaffold, design tokens, fonts, favicon,
  base-path helper, 404, SEO component.
- Typed content (`content/profile.ts`, 8 projects, 4 experience roles + 4 case
  studies), content loader, markdown renderer.
- README.md, CONTENT_GUIDE.md, DEPLOYMENT.md, MISSING_INFO.md + workflow.
- Acceptance: `npm run dev`, `npm run check`, `npm run test`, `npm run lint`,
  `npm run build` work; `BASE_PATH=/portfolio npm run build` emits all routes.

### M2 — Pages & components ✅ (2026-12-30)

- Layout/header/footer, home, project gallery + filters, project details,
  experience + case studies, about/skills, contact, 404.
- Components: hero signal canvas, reveal, project card, gallery/lightbox,
  architecture diagram, data-flow list, tags, icon set, skill groups,
  timeline, copy-email, theme tokens.
- Acceptance: all routes render; navigation works; filters/lightbox keyboard
  accessible; content matches brief.

### M3 — Assets & visual polish ✅ (2026-12-30)

- Real screenshots (headless Chrome) for deployed projects; original abstract
  SVG illustrations for local AI projects; OG image; favicon; image `srcset`
  for screenshots where produced.
- Responsive checks at 390 / 768 / 1280 / 1440; reduced-motion; focus states.
- Acceptance: screenshots/illustrations labelled correctly; zero horizontal
  overflow; no console errors; AA contrast.

### M4 — Verification & docs ✅ (2026-12-30, review + 2 remediation cycles; see PROGRESS.md)

- Vitest content tests; svelte-check; lint; production build with and without
  `BASE_PATH`; local static serve of `build/` under `/portfolio/` verifying
  direct URLs and 404 fallback; visual screenshots of final site (desktop +
  mobile); verify no resume PDF or private data in `build/`; update all docs
  and git commits (local only, no push/deploy).
- Acceptance: all checks green, evidence recorded in `PROGRESS.md`, review
  remediation complete. ✅ Independent review (1 High, 2 Medium, Lows) fixed
  in remediation cycles 1–2; focused re-review clean; orchestrator final
  verification accepted 2026-12-30 (check 0/0, 16 tests, lint 0, both builds,
  link crawl 0 broken, CDP probes pass). Only owner actions remain (push +
  Pages, case-study review).

## Risks

- Headless Chrome screenshots of live sites may fail/timeout → fall back to
  clean original illustrations, labelled illustrative.
- Prerender + base path + 404 on GitHub Pages needs explicit verification →
  test locally under `/portfolio/` subpath.
- Current-employer/NDA sensitivity → keep case studies resume-grounded,
  flagged `needsReview`, no confidential details.
- Scope/time → prioritise complete working portfolio over extra polish; max 2
  remediation cycles per milestone.

## Commands

```bash
npm install
npm run dev        # local preview
npm run check      # svelte-check / TypeScript
npm run test       # Vitest
npm run lint       # ESLint
npm run build      # production build (BASE_PATH=/portfolio for GH Pages)
npm run preview    # preview build
```

## Pastel Journey redesign (branch `feat/pastel-journey-redesign`, 2026-12-31)

Owner brief: new branch, day-default pastel palette with an optional night
toggle, a top-down low-poly 3D journey scene (country road → forest → beach,
sunrise → day → sunset → night) on the right of the home page (centred on
mobile), text on the left overlapping the scene slightly (~70% centred on
mobile), one-at-a-time experience stack (02), two project cards at a time
scrolling vertically (03), then 04, 05 and footer. No copy changes unless
necessary; all links/buttons stay. Experience, About, Contact and other inner
pages keep their behaviour and only adopt the palette. A more tasteful pointer
replaces the cyan ring. Mobile must be acceptable, a11y basics only.

- **Stack additions:** `three` (dynamically imported scene chunk only) and
  `@fontsource-variable/fraunces` (display serif; self-hosted). Space Grotesk
  is retired.
- **Design direction — "Pastel Journey":** warm cream paper (`#FBF5EC`) with
  terracotta accent, iris secondary, pastel peach/rose/butter/mint/sky/lilac
  surfaces; Fraunces Variable display + Inter Variable body + JetBrains Mono
  labels. Night theme via `data-theme="night"` on `<html>` (localStorage,
  day default) swapping the same semantic tokens.
- **M1 — Design foundation** ✅ (`b1912ac`, 2026-12-31): day/night token sets, fonts, theme toggle in the
  shell, cursor, header/footer, shared components (cards, buttons, badges,
  lightbox, diagrams, chips) and all inner pages restyled through tokens only.
  Acceptance: check/test/lint/build green; day + night screenshots of
  `/experience/`, `/about/`, `/contact/`, `/projects/`, project + case study,
  404; no hardcoded old-palette hex/rgba outside tokens; theme persists across
  navigation; no overflow at 390/1440.
- **M2 — 3D journey scene** ✅ (`388575f`, `dfec8a0`): procedural low-poly Three.js world (terrain,
  winding road ribbon, car, trees, fields, hills, beach, sea, sun/moon,
  clouds, stars) driven by home scroll progress; sunrise → day → sunset →
  night; sky/lighting keys; static SVG poster for no-JS, reduced motion,
  loading and WebGL failure. Acceptance: scene renders on home at 1440 and
  390; sampled scroll positions show car travel + time-of-day change; no
  console errors; frame loop pauses when hidden/offscreen; reduced-motion and
  no-JS show the poster; dynamic chunk split in build.
- **M3 — Home journey layout** ✅ (`cbabc5a`): hero 01 with scroll cue, 02 single-card
  experience stack, 03 two-up featured project grid (4 projects, 2 rows),
  04 AI list, 05 contact band + footer; fixed scene right on desktop / top on
  mobile; copy preserved. Remove now-unused SignalField/AutoGallery/Parallax.
  Acceptance: every original home link/text still present; one experience
  visible at a time; 2 cards per row; scene progress spans page; 390 mobile
  composed (no overlap collisions, no horizontal overflow); reduced motion
  and no-JS keep all content visible.
- **M4 — Polish, QA, docs** ✅ (final commits on the branch, 2026-12-31): illustration/SVG palette consistency where
  cheap, favicon, docs (DESIGN, PLAN, PROGRESS, TESTING, KNOWLEDGE,
  MODEL_HANDOFF, README if needed), full regression (check, 17 tests, lint,
  build, BASE_PATH build + crawl, CDP sweep of routes × viewports, day/night,
  no-JS, reduced motion), self-review + one remediation pass.

### Scope decisions (recorded during delivery)

- Home 03 is a 2-column grid (2 cards per row, 2 rows); its lead changed from
  "scroll the gallery, or let it drift" to "scroll for the full set" because
  the horizontal gallery + auto-scroll controls no longer exist. A scroll cue
  ("Scroll — the journey begins") and `01 / 04` XP indices are the only added
  copy. Everything else is verbatim.
- The home footer is confined to the left column on desktop (transparent on
  mobile) so the night beach scene remains visible to the bottom edge.
- Mobile scene: fixed full-viewport behind copy; hero/XP copy 70vw centred,
  section plates 84vw frosted, project cards 86vw single column.
- Reduced motion keeps the scroll-scrubbed scene (no ambient animation) and
  falls back to a plain visible XP list; no-JS and WebGL failure use the SVG
  poster.
- `og-image.png` remains the previous Signal City art (owner follow-up);
  everything in the site UI and the SVG previews/favicon is Pastel Journey.

### Commands

`npm run check`, `npm run test`, `npm run lint`, `npm run build`,
`BASE_PATH=/portfolio npm run build`, headless Chrome CDP probes.

## Pastel Journey — second pass (owner review of first draft, 2026-12-31)

Owner notes (1–8) + an inspiration reference image ("Olivia Studio": butter
cream page, deep plum type/buttons, rounded geometric sans, pastel 3D scene
with coral car, white-dashed grey road, turquoise sea on the right, flower
beds — keep the layout and unboxed scene, adopt colours/fonts/scene tones).

- **N1 — Coastal finale, zoomed-out camera, Scene tuner** ✅ (`e189cb2`):
  route ends on a coastal leg with beach + sea on the right; camera further
  up/zoomed out (`height 88, back 28, look −6, fov 36, shift 7`); live
  "Tune scene" panel (5 sliders, Reset, localStorage).
- **N2 — Home stacks** ✅ (`1814365`): 03 becomes two pinned two-card rows
  like 02; shared `installSettleSnap` makes both stacks settle on a fully
  visible step instead of resting half-faded; XP numbering descends
  `04 / 04 → 01 / 04`; trail under each XP card (dots + "Next ↓ company" /
  "End of the road"); glide time constant 200→120ms with a per-gesture travel
  cap (~0.85 viewport).
- **N3 — Inner-page consistency** ✅ (`a44bef3`): Work + Experience intros
  and cards get the same stagger cascade as About/Contact; every chapter on
  the four tab pages is a `<Reveal stagger snap>` that fades in/out with
  scroll and resolves ghosts at rest via the smallest move (`SettleSnap`).
- **N4 — Scroll feel** ✅ (`a44bef3`): verified single tick lands exactly;
  bursts capped to about one viewport; snap/glide coordination via
  `scrollBus`.
- **N5 — Butter & Plum palette + Outfit + scene colour refresh** ✅
  (`07e3bde`): butter-cream ground, plum ink/buttons, teal + coral accents,
  Outfit Variable display (Fraunces + Space Grotesk retired), aubergine night
  theme, refreshed turquoise sea / grey road / white dashes / wildflower
  borders / coral car, violet night grade, recoloured poster/SVG
  previews/favicon, icon-only mobile tuner.
- **N6 — Final QA + docs** ✅ (final commit): snap/glide regression fix
  (`lastSetY` resync after a snap), full checks, BASE_PATH crawl, 18-combo
  sweep, fallbacks, docs.

### Third pass — GitHub history + video slot (2026-12-31)

- **G1 — GitHub activity panel** ✅: build-time snapshot script
  (`scripts/fetch-github-activity.mjs` → `src/lib/github-activity.ts`),
  `GitHubActivity.svelte` rendered on home between 03 and 04 (contribution
  heatmap, stats, "Created N commits in M repositories" bars, recent activity,
  snapshot date), workflow refresh step + daily `schedule` cron.
- **G2 — Video preview slot** ✅: commented `TODO(video previews)` `<video>`
  block in `ProjectCard.svelte`, `static/videos/projects/` drop-in directory
  with README + `.gitkeep`, `.preview :global(video)` CSS ready.
- **G3 — Hosting answer + docs** ✅: `DEPLOYMENT.md` updated (static-only
  fit, Pages limits, LFS caveat, schedule caveat), README/KNOWLEDGE/TESTING/
  PROGRESS/MODEL_HANDOFF updated, full QA re-run.

### Second-pass scope decisions

- Sea sits to the right of the **coastal leg** (the finale); the earlier
  country/forest/hills sections keep the original world. Camera drift
  (`shift`) keeps road left / beach middle / sea right without boxing the
  scene.
- The tuner is visitor-visible (owner asked for UI controls); its defaults
  are the approved framing and "Reset to defaults" restores them.
- Section 03 stays two-up on phones with compact card styles so a row fits
  one viewport; no horizontal scroller.
- `static/og-image.png` is still the old-world card (owner follow-up).

## Fourth pass — simplify scrolling + default pointer (2026-12-31)

Owner: pointer looks buggy → restore the default OS pointer (selection colour
untouched); scrolling is finicky/hit-or-miss with trackpad (keyboard is fine)
→ simplify, consistent and snappy, check touch too.

- Removed the custom cursor (`CursorRing.svelte` + `--cursor-*` tokens).
- Removed the inertial wheel glide (`SmoothScroll.svelte`) — scrolling is
  100% native for wheel/trackpad (including diagonal gestures and momentum),
  touch, keyboard, scrollbar and zoom; nothing calls `preventDefault()` on
  wheel/touch or drives `scrollTo` on the user's behalf.
- Removed the idle settle-snap system (`snap.ts`, `bus.ts`, `SettleSnap.svelte`,
  Reveal `snap` prop, `installSettleSnap` usage on home and the four tab
  pages). Scroll-linked visuals stay passive: scene progress, stack
  `--stack-o` cross-fade (now a ~±0.025 viewport hand-over that reads as a
  crisp snap-in-place), and Reveal fades tuned to the outer ~140px.
- Docs updated; native wheel/diagonal/touch/keyboard scroll and no-snap-rest
  verified via CDP; full regression re-run.

## Fifth pass — sticky tab sub-headers + consistent scroll fades (2026-12-31)

Owner test notes: (1) GitHub widget should fade like the other cards; (2–6)
Projects / Experience / About (and Contact for consistency) get a compact
sticky sub-header under the main header — heading + filters, description hidden
when stuck — plus smooth, perceptible scroll fade-in for cards from both
bottom and top; (7) case-study body fades per paragraph/block.

- `src/lib/reveal/fade.ts` extracted as the shared fade engine; `Reveal.svelte`
  now wraps it; fade band widened to `clamp(160px, 30vh, 280px)` (≈270px at
  900px tall) for a clearly perceptible fade.
- `RevealProse.svelte` fades each Markdown block individually; used for the
  case-study body.
- `Subhead.svelte`: in-flow header scrolls away naturally; a slim fixed
  overlay bar (heading + compact filter chips on Work, ~53px desktop /
  ~49–51px mobile, no description) fades in beneath the site header once the
  header is scrolled past. Overlay (not a shrinking sticky block) so content
  never jumps; accessible state switching (`aria-hidden`/`inert`), focus
  handed back to the in-flow chip if filtering hides the bar; no sticky bar
  without JS.
- Home GitHub activity panel wrapped in `<Reveal stagger>`.
- Verified: sticky bars on all four tabs (desktop + mobile), bar filter click
  - focus fallback, fade in/out from bottom/top on cards and prose, GH fade,
    reduced-motion/no-JS fallbacks, 18/18 sweep, BASE_PATH crawl, builds/tests.

## Skills tab — "The Skill Trail" (branch `feat/skills-trail`, from `feat/pastel-journey-redesign`, 2026-12-31)

Owner brief: add a new **Skills** tab inspired by the interactive-resume
side-scroller (rleonardi.com/interactive-resume) — not a copy — personalised
for a weekend cycling enthusiast, PS5 gamer and Kobo reader, in the existing
Butter & Plum pastel theme. Tell a 5–8 slide story built only from the resume
PDF (`resume/Harshdeep Bilaiya_FrontEnd_10_YoE_Resume_Feb_2026.pdf`), with the
resume's skills as a gamified chart / skill tree in one middle slide. No
hallucinated facts.

### Content (source of truth: resume PDF, Feb 2026; personal tags from the owner)

Seven stops in reading order (each a full slide):

0. **Start line** — hero (h1, positioning lead, CTAs, player card with
   "Off the clock: Weekend cyclist / PS5 gamer / Kobo reader").
1. **Level 01 — Cognizant Technology Solutions, Programmer Analyst**
   (Feb 2016 – May 2018, Pune): reusable components; WCAG interfaces tested
   with JAWS, NVDA, TalkBack and VoiceOver for 100,000+ users; shared
   component library across 5+ modules for US-based BFS clients.
2. **Level 02 — Globant India, Software Designer (Tech Lead)**
   (May 2018 – May 2022, Pune): React 17 team of 3 (~15% fewer post-release
   issues); AEM → micro-frontends, JSP + React (nearly 50% smaller bundles and
   faster loads); Three.js / react-three-fiber 360° car visualiser; Angular 8
   airline booking (~30% faster).
3. **Checkpoint — The skill tree**: all 12 resume skills in 4 branches, rank
   pips (Beginner 1 → Intermediate 2 → Proficient 3 → Advanced 4) + years
   bars, filterable by rank.
4. **Level 03 — Nagarro Enterprise, Staff Engineer** (Jun 2022 – Jul 2025,
   Pune, remote): Angular 13 → 18 (~10% smaller bundle); Node.js / Express
   mock server (~20% less related effort); 15+ engineers trained on Angular;
   ~10% fewer user-reported bugs.
5. **Level 04 — UBS Business Solutions, Associate Director (Tech Engineer)**
   (Aug 2025 – present, Pune): SvelteKit SSR upgrade Svelte 3 → 5; enterprise
   knowledge graph with SPARQL + SvelteFlow; AI-enablement tools for
   structured enterprise data.
6. **Finish line** — four resume strengths, route timeline (education + four
   roles), webinar / articles / talk line, CTAs and "Back to the start ↑".

Rules: story copy paraphrases only resume statements; every number on the
page comes from the resume; no invented employers, dates, metrics or hobbies
beyond the three owner-supplied tags; no phone number, no resume PDF.

### Experience & architecture

- Route `/skills/` (`src/routes/skills/+page.svelte`), prerendered; nav entry
  **Skills** between Experience and About (desktop + mobile), `aria-current`.
- **Default CSS = stacked vertical story** (mobile, no-JS, reduced motion):
  a static pastel scene banner (landscape + cyclist) then the 7 stops as
  paper cards. No JS is needed to read anything.
- **Ride mode** (JS + no reduced motion + `(min-width:1024px) and
(min-height:736px)`, or `(min-width:1200px) and (min-height:720px)` — the
  sizes where every stop is measured to fit):
  `.trail.is-ride` makes a `100svh` sticky stage; native vertical scroll
  (never intercepted) drives `--x` 0→6 through hold zones (panel centred and
  still) and linear transitions (track pans left, scene layers parallax,
  wheels turn, dusk → night overlays ramp). Timeline math lives in pure
  `src/lib/trail/ride.ts` (`buildTimeline`, `positionAt`, `holdCenter`) and is
  unit-tested.
- Content: `content/skills.ts` (typed chapters, skill branches/ranks, finish
  data). Tests: `tests/skills.test.ts`, `tests/ride.test.ts`.
- Components: `TrailScene.svelte` (scene layers, SVG tiles in
  `static/images/skills/`, cyclist, tint/star overlays; assets via
  `withBase`), `SkillTree.svelte` (gamified chart + rank filter chips +
  legend), `TrailIcon.svelte` (inline line icons).
- HUD: `NN / 07 · stop title` + 7 dot buttons (`aria-current`), only shown in
  ride mode. Anchors (`#skill-tree`, `#start`) jump via the ride timeline in
  ride mode (moving focus to the target heading / h1), native otherwise;
  focusing any element in an off-screen slide pans that slide in.
- Scroll internals are passive: one rAF-throttled scroll/resize listener on
  the page; `window.scrollTo` only from explicit user actions (HUD dots, skip
  link, back-to-start) and keyboard focus rescue. Listeners, rAF and inline
  styles cleaned up on unmount.
- Scene colours are its own pastel palette (SVG tiles + component CSS); UI
  colour stays on `src/app.css` tokens (day / night). `prefers-reduced-motion`
  removes all pinning, panning and loops.

### Acceptance criteria

- **A1** `/skills/` prerenders; "Skills" in desktop + mobile nav with
  `aria-current="page"`; BASE_PATH build prefixes every URL; existing routes
  and checks do not regress.
- **A2** Exactly one `h1`; 7 stops with h2 headings in DOM order (start,
  cognizant, globant, skill-tree, nagarro, ubs, finish); all copy present in
  the prerendered HTML.
- **A3** Ride mode: at every hold centre the matching panel is fully in view
  and `--x === index`; transitions are linear in scroll; frames sampled at 0,
  each hold and each mid-transition show a complete, legible composition
  (screenshots reviewed); wheels, parallax and dusk/night move with `--x`.
- **A4** HUD shows the current stop + 7 dots (`aria-current`); dots scroll to
  the hold; "Skip to the skill tree" lands on the skill-tree slide; "Back to
  the start ↑" brings the h1 back into view.
- **A5** Skill tree: 12 skills / 4 branches; rank counts 5/3/3/1; every skill
  shows rank + pips + resume years; filter chips (All, Advanced, Proficient,
  Intermediate, Beginner) filter, update `aria-pressed`, keep focus, and a
  live status announces the visible count.
- **A6** 1440×900, 1280×720 and 390×844: no horizontal overflow, no console
  errors/warnings, no failed requests; day and night themes legible.
- **A7** Keyboard: Tab reaches every link/button with visible focus; focusing
  an off-screen slide brings it into view; filter chips and HUD dots operable.
- **A8** Reduced motion: stacked layout, no pin/pan/JS scroll writing, static
  scene, all content visible.
- **A9** No-JS: stacked layout, all content + links + tree visible, HUD
  hidden, anchors work natively.
- **A10** `npm run check` 0/0, `npm run test` all pass (existing + new),
  `npm run lint` 0, `npm run build` and `BASE_PATH=/portfolio npm run build`
  green; BASE_PATH crawl clean.
- **A11** One self-review pass, at most one remediation cycle, docs updated,
  one Conventional Commit on `feat/skills-trail` (nothing pushed/deployed).

### Risks

- Sticky wrapper + dynamic height + resize/breakpoint toggling can desync the
  mapping → recompute height/docTop on resize; timeline is pure and tested.
- Off-screen slides in the horizontal track + keyboard focus → focusin rescue
  pans the slide in; verify full Tab traversal.
- Content fit at 720px-tall viewports → compact card copy, tune in browser.
- Pastel scene vs card legibility at dusk/night → paper cards stay on tokens;
  verify from screenshots.
- `src/lib/github-activity.ts` can be refreshed by `predev` → do not commit
  unrelated timestamp-only changes.

### Commands

`npm run check`, `npm run test`, `npm run lint`, `npm run build`,
`BASE_PATH=/portfolio npm run build`, headless Chrome CDP probes.

### Delivered (2026-12-31, commit on `feat/skills-trail`)

- All of the above delivered on `feat/skills-trail`: `/skills/` route + nav
  entry, `content/skills.ts` (resume-only content), `src/lib/trail/ride.ts` +
  tests, `SkillTree.svelte` / `TrailIcon.svelte` / `TrailScene.svelte`, hill
  tiles in `static/images/skills/`, `+page.svelte` (stacked default + ride
  mode, HUD, anchors/focus rescue), tests, docs.
- Scope decisions during delivery: ride thresholds are the measured fit
  envelope (1024×736 / 1200×720); the finish and route cards compact with
  `vh`-based clamps; the night-theme hero gets a dark plate over the scene;
  rank labels keep the resume's own capitalisation; skill-tree filters are
  client-side buttons (`aria-pressed` + `aria-live`); mobile/reduced/no-JS use
  the stacked story; mobile/a11y polish kept proportional (owner: desktop
  first). Evidence: `TESTING.md` K1–K16; self-review findings F1–F8 there too.

## Sixth pass — fix fades/sticky after client-side navigation (2026-12-31)

Owner report: "scrolling is off again", the GitHub widget doesn't fade like the
experience cards, and no tab shows cards fading in on scroll. Root cause found
by testing **client-side** navigation (earlier probes only did full reloads):
SvelteKit mounts the destination page before/around resetting the scroll, so
mount-time positions were taken from the old, scrolled page; the fade engine's
one-time "entered" flag then marked everything as already seen and permanent
opaque (no fades anywhere, GitHub panel included). `html { scroll-behavior:
smooth }` compounded it by animating SvelteKit's scroll-to-top over hundreds
of ms, leaving the new tab parked at the old offset (the "scrolling is off"
feeling).

- `src/lib/reveal/fade.ts` is now stateless: opacity/translateY are recomputed
  from the current rect each frame (no decided/entered sets, no restore-check),
  plus a 90ms re-measure after registration for the scroll reset.
- Removed `scroll-behavior: smooth` (and the reduced-motion override) from
  `html` in `app.css`; nav clicks, Back/Forward and scroll restores are instant.
- Verified via client-side nav flows: home bottom → nav Work → y=0, ops
  [1,1,0,0,0,0,0,0]; wheel to 980 → [0.98,0.98,1,1,0,0,0,0], sticky bar on
  (53px); open project → Back → y=980 restored with same fades; scrolled tab →
  home → GH wrapper 0 at top, 0.74 entering, 1 in view with panel rise; work →
  Experience → y=0, wheel → [0.08 (leaving), 1, 0.66 (entering), 0].
- Ignored the new Skills tab (`feat/skills-trail`); no files belonging to it
  were modified. Regression: 18/18 route×viewport sweep ok (incl. /skills/),
  crawl clean, check 0/0, lint 0, 32 tests (incl. skills'), builds green,
  reduced-motion/no-JS/WebGL-off fallbacks pass.

## Seventh pass — release: docs audit, merge to main, push & Pages (2026-12-31)

Owner: review history + all docs, update what is stale, make sure the branch
has everything from every session, merge to `main` (archive the old `main`),
push and let it deploy.

- Docs audit: README structure block repaired (scene/trail/route entries had
  landed under `scripts/` after the Skills commit) and linked to
  `EDITING_GUIDE.md`; `MODEL_HANDOFF.md` rewritten for the released state;
  `DEPLOYMENT.md` updated with the real remote/branch/Pages-enablement flow;
  release verification logged in `TESTING.md` / `PROGRESS.md`.
- `.github/workflows/deploy.yml`: `actions/configure-pages@v5` now runs with
  `enablement: true` so the first run can enable Pages (Source: GitHub
  Actions) on its own.
- Branch plan: archive old `main` (`9425bfe`) as `archive/main-signal-city`;
  fast-forward `main` to the tip of `feat/skills-trail` (main was an ancestor,
  so no merge commit needed); switch to `main`, delete the merged feature
  branches, add `origin`, push `main`.
- Verification before merge: check 0/0, 32 tests, lint 0, both builds green,
  BASE_PATH crawl clean, 18/18 route×viewport sweep (incl. `/skills/`), no
  PDF/resume/private files in `build/`, `npm ci --dry-run` clean.

## Eighth pass — portfolio dedupe + humanise copy (2026-12-31, uncommitted)

Owner instruction: solo work, **no commits, no push**; every change stays in
the working tree for owner review/discard. Goal: each career/project fact is
stated in full exactly once on its detail page, with plain copy and no new
facts. Tabs kept: Home, About, Skills, Projects (+detail), Experience
(+detail), Contact.

- **M1 content model:** `Profile` keeps only name, role, positioning, summary,
  location, email, github, linkedin, siteUrl, writing, talks, education
  (removed `headline`, `strengths`, `aiFocus`, `highlights`, `skillGroups`/
  `SkillGroup`); `Project.contribution` removed. `TrailChapter` is one `line`
  per role; `trailFinish` is a short close + About link. Resume skillBranches
  (12 skills, ranks/years) unchanged.
- **M2 templates:** Home derives §02 from `caseStudies` and §04 from
  non-featured AI Agents/RAG projects, duplicate experience button removed;
  About uses the canonical summary lead, trimmed intro and a Skills pointer;
  Contact location card is location + Experience link only, bottom note gone.
- **M3 detail templates:** Experience list renders `summary` with no draft
  chips and a one-line About teaser. Experience detail renders
  Responsibilities (`bullets`), body without Responsibilities/Outcomes,
  Outcomes (`outcomes[]`), then "Architecture", with the single Draft badge.
  Project detail renders links/`linksNote` once in the sidebar, with no
  contribution section and no sidebar status/timeframe repeats.
- **M4 Skills:** 7-stop ride structure/ids kept; compact chapter slides and a
  slim finish slide (off-clock only in the hero player card).
- **M5 copy:** duplicated body sections and enumeration/limitation repeats
  removed across the 8 projects and 4 case studies; `linksNote` and preview
  captions shortened to one line; em dashes and hedging filler removed from
  user-visible copy everywhere except verbatim external article/talk titles.
  Hard rule: no new facts; `needsReview: true` retained on all case studies.
- **M6 tests/docs:** content/skills tests rewritten for the slimmed model;
  `TESTING.md` D1–D6 records baseline, checks, BASE_PATH crawl, grep proofs
  and browser checks; `PROGRESS.md`, `KNOWLEDGE.md` and `MODEL_HANDOFF.md`
  record the uncommitted state.
- Acceptance: `npm run check && npm run test && npm run lint && npm run build`
  plus `BASE_PATH=/portfolio npm run build` green, no broken internal links,
  no em dashes in user-visible copy (verbatim titles excepted), each fact in
  full exactly once per detail page. Status: implemented and verified,
  **uncommitted pending owner review; no commit/push made**.
- **Follow-up (2027-01-01, owner request):** Engineering Strengths restored
  once on About (plus the summary’s “translating complex requirements…”
  sentence), completing full resume coverage. Structure follows current
  portfolio guidance: proof-first Home/Experience/Projects, Skills as
  evidence, About as credibility (strengths, writing/talks, education),
  Contact as the next step. Evidence: `TESTING.md` S1–S4. Still uncommitted.

## Ninth pass — sticky detail breadcrumbs (2027-01-01, owner request, uncommitted)

- **Goal:** breadcrumbs stay reachable from anywhere on the page. Present
  only on project detail (`/projects/<slug>/`) and experience detail
  (`/experience/<slug>/`); both become a pinned bar directly under the fixed
  site header for the whole page.
- **Approach:** new shared `src/lib/components/Breadcrumbs.svelte`, rendered
  inside `<main>` (outside `.wrap`) on both detail pages as an in-flow spacer
  plus a `position: fixed; top: var(--header-h); z-index: 40` bar (height
  token `--crumb-h: 2.8125rem` in `app.css`), with the same translucent
  header background, blur and bottom border as the site header / Subhead
  bar; the inner `<nav class="wrap">` keeps page alignment. Fixed (not
  sticky) so the bar stays pinned to the bottom of the page even on short
  viewports; the spacer keeps layout height unchanged. No-JS mobile falls
  back to sticky at `top: 0` because the site header flows in-page there.
  Pure CSS (`<nav aria-label="Breadcrumb">`, `aria-current="page"`, 44px
  link target, inset focus ring, current crumb ellipsizes on narrow
  screens): no JS, no duplicate DOM, no layout shift. Both detail-page
  `.sidebar` sticky offsets include `--crumb-h` so the sidebar clears the
  bar.
- Also fixed an accidental duplicated CSS block inside the
  `@media (max-width: 900px)` rule of the experience detail page (introduced
  by the uncommitted dedupe pass); it now only sets `.sidebar { position: static }`.
- **Acceptance criteria:** breadcrumb bar sits flush under the header and
  stays in view at all scroll positions, including page bottom, at 1440×900,
  390×844 and short landscape (844×390); back link clickable and navigates
  to the index page; sticky sidebar cards clear the bar on desktop; no
  horizontal overflow; keyboard focus ring fully visible; correct in night
  theme, reduced motion, client-side navigation, and no-JS mobile;
  check/test/lint/build green. No other breadcrumbs exist to convert.
  Status: implemented, first self-critic review raised 2 medium + 2 low
  findings (sidebar clipped, sticky release at short viewports, stale doc
  range, focus ring clipped), all remediated and re-verified (TESTING R1–R8,
  full evidence B1–R8). Uncommitted pending owner review, no commit/push.
