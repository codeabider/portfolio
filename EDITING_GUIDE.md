# Editing Guide — where copy lives and how to sync resume updates into the UI

This is the practical map for changing **words and facts** on the portfolio,
with extra detail for the **Skills tab ("The Skill Trail")**. It answers: "the
resume changed — which files do I touch so the UI matches?"

Companion docs: `CONTENT_GUIDE.md` (project & case-study schema),
`KNOWLEDGE.md` (architecture and gotchas), `DESIGN.md` (visual system).
All paths below are relative to the repo root (`portfolio/`).

The site has **no CMS and no backend**. Copy is typed TypeScript under
`content/`, plus a few hard-coded labels inside the route files. The resume
PDF in `resume/` (gitignored) is the source of truth; it is never published.
The only non-resume copy on the Skills tab is the three owner-supplied
off-the-clock tags. Never add a phone number or a resume file link.

---

## 1. The 60-second version

1. Change the copy in the content file (for the Skills tab that is
   `content/skills.ts`; see §2 for the other tabs).
2. If the change touches something the guardrail tests pin (skills table, role
   dates, stop count, percentages…), update the expectation in
   `tests/skills.test.ts` (or `tests/content.test.ts`) to the new truth — see §6.
3. If you **added or removed a role**, or **moved the skill-tree checkpoint**,
   also update the structural bits in `src/routes/skills/+page.svelte`
   (`HOLDS`, the two `slice(...)` lines, the `data-stop` numbers) — see §5.
4. Run `npm run check && npm run test && npm run lint && npm run build`, then
   look at `/skills/` in the browser at **1440×900** and **1280×720** (plus
   **390×844** for the stacked phone story). See §8.

`npm run dev` gives hot reload; `npm run build` + `npm run preview` checks the
production output.

---

## 2. Where copy lives — whole portfolio

| Area (route) | Copy source | Also hard-coded in | Guardrail tests |
| --- | --- | --- | --- |
| **Skills** (`/skills/`) | **`content/skills.ts`** (almost everything) | a few labels in `src/routes/skills/+page.svelte` and `src/lib/components/SkillTree.svelte` (§4) | `tests/skills.test.ts`, `tests/ride.test.ts` |
| Home (`/`) | `content/profile.ts` (name, role, headline, positioning, location, highlights, aiFocus) · featured projects from `content/projects/` · GitHub panel from `src/lib/github-activity.ts` (generated — do not hand-edit) | section headings/leads, positioning tag, CTA labels, contact panel copy, and the `featuredOrder` list — all in `src/routes/+page.svelte` | `tests/content.test.ts` |
| Work (`/projects/`) | `content/projects/<slug>.ts` | Subhead copy, filter labels in `src/routes/projects/+page.svelte` | `tests/content.test.ts` |
| Case study (`/experience/<slug>/`) | `content/experience/<slug>.ts` | draft notice lives in the experience route | `tests/content.test.ts` |
| Experience (`/experience/`) | `content/experience/*.ts` (cards, order) | Subhead lead and the "Writing & talks" teaser in `src/routes/experience/+page.svelte` | `tests/content.test.ts` |
| About (`/about/`) | `content/profile.ts` (summary, skillGroups, writing, talks, education) | Subhead title, intro paragraphs, next-step card in `src/routes/about/+page.svelte` | `tests/content.test.ts` |
| Contact (`/contact/`) | `content/profile.ts` (email, github, linkedin, location) | Subhead lead, card copy in `src/routes/contact/+page.svelte` | `tests/content.test.ts` |
| Header, nav, footer | — | `nav` array, footer links and footer line in `src/routes/+layout.svelte` | — |
| Page titles / meta | `<Seo title description path>` at the top of each route | `src/lib/components/Seo.svelte` | — |
| GitHub activity panel | generated snapshot `src/lib/github-activity.ts` (`npm run refresh:github`; never hand-edit) | — | — |

---

## 3. Resume-update playbook (Skills tab first, then the rest of the portal)

"Skills tab" column = `content/skills.ts` unless stated. "Also" = other files
to update so the whole portal agrees. "Tests" = expectations to update in
`tests/skills.test.ts` / `tests/content.test.ts`.

| Resume change | Skills tab | Also update | Tests |
| --- | --- | --- | --- |
| **New bullet / metric in an existing role** | `trailChapters[i].story` (paragraph strings); optionally `loot` chips and `achievement.value` / `caption` | `content/experience/<slug>.ts` → `bullets` / `outcomes`; `content/profile.ts` → `highlights[i]` if it is a headline | If you introduce a **new `%` figure**, add it to the allow-list in `tests/skills.test.ts` ("only uses the resume figures") |
| **New job (newest role, or replacing "Present")** | new entry in `trailChapters` + new stop in `trailStops` + route line in `trailFinish.route` + structural bits in `+page.svelte` (§5) | new `content/experience/<slug>.ts` if you link a case study (or point `caseStudy.href` at an existing one); `content/profile.ts` → `highlights`; change the old "Present" `timeframe` on the role that is no longer current | stop ids/length; chapter ids/timeframes/roles/companies; route years; any new `%` |
| **Promotion / title change** | `trailChapters[i].role`, `trailFinish.route[i].title` | `content/experience/<slug>.ts` → `role`; `content/profile.ts` → `highlights[i].title` | role list; route is checked only by years |
| **Date change at an existing role** | `trailChapters[i].timeframe`, `trailFinish.route[i].years` | `content/experience/<slug>.ts` → `timeframe` and `startSort` (drives newest-first order); `profile.highlights[i].body` if it mentions years | timeframes list; route years list |
| **Company name change** | `company` (card h2), `short` (achievement foot + `Level 0N · …`), `trailFinish.route[i].org`, `trailStops[i].label` (HUD) | `content/experience/<slug>.ts` → `company`; `profile.highlights[i].company` | companies list |
| **New skill, or rank / years change** | `skillBranches` → the branch's `skills[]` entry `{ name, rank, years, yearsValue }` | — (counts, chip numbers, pips and bars are computed from the data) | `RESUME_SKILLS` table; rank counts (`5/3/3/1`); leaf count if it is no longer 12 |
| **New skill branch** | new entry in `skillBranches` (`id`, `title`, `icon`, `skills`) | new `icon` path in `src/lib/components/TrailIcon.svelte` if no existing icon fits | `skillBranches` length (currently `4`) |
| **Education change** | `trailFinish.route[0]` | `content/profile.ts` → `education` | route years; the test checks `route[0].title` / `.org` contains the school and city |
| **Summary / positioning change** | `trailHero.lead` (and `trailHero.title` if the years change), `trailFinish.lead` | `content/profile.ts` → `summary`, `positioning` (Home/About/Contact read these); the `<Seo description>` for `/skills/` is hard-coded in `src/routes/skills/+page.svelte` | hero `title` must contain `10+ years`; `player.level` must stay `LV 10+` until you change the test |
| **"10+ years" / seniority count changes** | `trailHero.title`, `trailHero.player.level` / `levelNote`, `trailHero.lead`, `trailFinish.title` ("Ten years in…") / `lead`, `skillTreeCopy.rootLevel` | Home section heading "A decade in BFS & enterprise" and Experience/Contact leads (hard-coded), `content/profile.ts` → `headline` / `positioning` | `title` contains `10+ years`; `level` equals `LV 10+` |
| **Writing / talks / webinar** | `trailFinish.also` (one sentence; update the counts in it) | `content/profile.ts` → `writing`, `talks` (titles + links; About page renders them) | `writing` length ≥ 5; every writing/talk `href` starts with `https://`; `trailFinish.also` must still mention the webinar and UINXT 2021 |
| **Contact details / location** | `trailHero.player.location`, `trailChapters[i].location` if a role moved | `content/profile.ts` → `location`, `email`, `github`, `linkedin` (header/footer/contact read these) | profile link formats; phone-number guard |
| **Off-the-clock tags** (the only non-resume copy) | `trailHero.player.offClock` → `[{ label, icon }]`; `icon` must be one of the names in `TrailIcon.svelte` | — (the same array is reused in the finish route card, so edit once) | labels must equal `['Weekend cyclist', 'PS5 gamer', 'Kobo reader']` (update the test if you change them) |
| **Remove a role or skill** | reverse of adding | remove/mark the case study, highlight, etc. | stop ids/length, chapter lists, counts, `RESUME_SKILLS` |

---

## 4. Skills tab — field reference (`content/skills.ts`)

Search for the exported name; line numbers shift.

### `trailHero` — the Start-line slide

| Field | Shows up as |
| --- | --- |
| `eyebrow` | small line above the `h1` ("Skills — the scenic route") |
| `title` | the page `h1` (must keep the "10+ years" claim until tests change) |
| `lead` | paragraph under the `h1` |
| `cue`, `cueHint` | the "Scroll to ride — or press ↓" line |
| `skillsCta`, `experienceCta` | the two hero button labels ("Skip to the skill tree" → `#skill-tree`, "Full experience" → `/experience/`) |
| `player.label` / `name` / `role` / `location` | the "Player one" card |
| `player.level`, `player.levelNote` | the `LV 10+` badge and the note beside it |
| `player.offClockLabel`, `player.offClock[]` | "Off the clock" + the three tag rows (icon + label); reused in the finish card |

### `trailChapters[]` — one object per role slide (currently 4)

Rendered in array order through the chapter snippet in
`src/routes/skills/+page.svelte`:

| Field | Shows up as |
| --- | --- |
| `id` | the slide's HTML id / anchor (`#cognizant`), the heading id (`${id}-h`), and the look-up key for `trailStops` |
| `level` | "Level 01" in the kicker and the achievement footer |
| `company` | the card `h2` |
| `short` | the achievement footer ("Level 01 · Cognizant") |
| `role` | the mono role line under the company |
| `timeframe`, `location` | the kicker line ("Level 01 · Feb 2016 – May 2018 · Pune, India") |
| `story[]` | the paragraphs (plain strings, no Markdown). Currently 2 per role |
| `loot[]` | the pill chips under the dashed rule ("Picked up on this level") |
| `achievement.icon` | medallion icon (`TrailIcon` name: `shield`, `split`, `levelup`, `graph`, …) |
| `achievement.value` | the big number (`100,000+`, `~50%`, `13 → 18`, `Svelte 3 → 5`) |
| `achievement.caption` | the one-line explanation under the big number |
| `caseStudy.label`, `caseStudy.href` | the link at the bottom of the card ("Read the … case study" → `/experience/<slug>/`); the test requires that case study to exist |

### `skillBranches[]` — the skill tree (currently 4 branches, 12 skills)

`{ id, title, icon, skills: [{ name, rank, years, yearsValue }] }`

| Field | Notes |
| --- | --- |
| `title` | branch hub heading (Web core, Frameworks, State & testing, Tools & 3D) |
| `icon` | `web`, `framework`, `state`, `tools` (any name from `TrailIcon.svelte`) |
| `name` | skill label; keep the resume's wording (capitalisation normalised, e.g. `jQuery`, `Git`, `Node.js`) |
| `rank` | one of `SKILL_RANKS` = `Advanced`, `Proficient`, `Intermediate`, `Beginner`; fills pips via `RANK_LEVEL` (4 / 3 / 2 / 1 of 4) and colours the row |
| `years` | label exactly as on the resume (`9+ years`, `1 year`, `<1 year`) |
| `yearsValue` | number for the bar: `9`, `6`, `2`, `1`, `0.5` (for `<1 year`); bar width = `yearsValue / SKILL_YEARS_MAX` (min 6 %) |

- Filter chips (`All ranks`, `Advanced`, `Proficient`, `Intermediate`,
  `Beginner`) are built from `SKILL_RANKS`; the counts next to them and the
  `All ranks` total are computed from the data.
- `SKILL_YEARS_MAX = 9.5` — raise it if a skill has more than ~9.5 years.
- `skillTreeCopy` — `kicker` ("Checkpoint · resume, Feb 2026"), `title` (the
  slide `h2`), `lead` (the one-liner that currently says "Twelve resume
  skills…" — update the word "Twelve" if the skill count changes),
  `rootName` / `rootMeta` / `rootLevel` (the root pill), `legend` and `source`
  (bottom line).

### `trailFinish` — the Finish-line slide

| Field | Shows up as |
| --- | --- |
| `kicker`, `title` (h2), `lead` | top of the finish card |
| `strengths[]` → `{ title, body }` | the 2×2 strength grid (currently 4 items) |
| `routeLabel`, `route[]` → `{ years, title, org }` | the "Route so far" card; `route[0]` is education, then one row per role, oldest → newest |
| `alsoLabel`, `also` | the "Also on the resume" sentence (webinar, articles, talk) |
| `backToStart` | the "Back to the start ↑" link label |

### `trailStops[]` — the seven stops in reading order

`{ id, label }`: `id` **must equal** a slide's HTML id (`start`, a chapter id,
`skill-tree`, `finish`); `label` is what the HUD prints ("Start line",
"Cognizant", "Skill tree"…). `stopNumber()` builds the `NN / 07` counter from
this array's length.

### Still hard-coded in markup (not in `content/skills.ts`)

- `src/routes/skills/+page.svelte`: the `<Seo title description>` for the
  page; CTA labels and hrefs on the finish card ("Read the full experience",
  "Selected work", "Get in touch"); "Achievement unlocked"; the
  `Level {level} · {short}` footer; `aria-label="Picked up on this level"`;
  the `HOLDS` timeline array and the slide/stop wiring (§5).
- `src/lib/components/SkillTree.svelte`: "All ranks" chip label,
  `aria-label="Filter skills by resume rank"`, the sr-only status sentence
  ("Showing … skills from the resume.").
- `src/lib/components/TrailIcon.svelte`: the icon set.

---

## 5. Structural edits (new role, moved checkpoint, extra branch)

The Skills page assumes a fixed layout in `src/routes/skills/+page.svelte`:

- `HOLDS` = one number per stop, in viewport heights (`[0.35, 0.42, 0.42, 0.9, 0.42, 0.42, 0.5]`);
  `TRANSITION = 0.8`. The skill-tree checkpoint has the longest hold.
- Slides are rendered in this order: `#start` (`data-stop="0"`) →
  `earlyChapters = trailChapters.slice(0, 2)` (stops `i + 1`) →
  `#skill-tree` (`data-stop="3"`) → `lateChapters = trailChapters.slice(2)`
  (stops `i + 4`) → `#finish` (`data-stop="6"`).
- `trailStops` order must match that slide order.
- `HOLDS.length` must equal `trailStops.length`.
- The finish `data-stop` must be `trailStops.length - 1`.
- `headingId()` is derived from the stop id (`start` → `skills-h`, otherwise
  `${id}-h`), so a new chapter only needs its `id` to match the slide id.
- The next/previous `goTo()` targeting, HUD dots and hash handling all read
  `trailStops`; nothing else needs a per-role edit.

### Recipe: add a newest role (after UBS, before Finish)

1. `content/skills.ts` → append a chapter to `trailChapters`:

   ```ts
   {
     id: 'acme',                 // unique, url-safe; becomes the slide id + anchor
     level: '05',
     company: 'Acme Corp',
     short: 'Acme',              // achievement footer + keep short for the HUD label
     role: 'Senior Frontend Engineer',
     timeframe: '2026 – Present',
     location: 'Pune, India',
     story: ['…', '…'],
     loot: ['…', '…'],
     achievement: { icon: 'flag', value: '…', caption: '…' },
     caseStudy: { label: 'Read the Acme case study', href: '/experience/acme-…/' }
   }
   ```

2. `trailFinish.route`: add the row after UBS and change the old "Present"
   entry (UBS) to its end date.
3. `trailStops`: insert `{ id: 'acme', label: 'Acme' }` **before** `finish`.
4. `src/routes/skills/+page.svelte`:
   - `HOLDS`: add one value before the last one
     (`[0.35, 0.42, 0.42, 0.9, 0.42, 0.42, 0.42, 0.5]`).
   - `#finish`: `data-stop="7"` (it was `6`).
   - `earlyChapters` / `lateChapters`: unchanged **if** the new chapter is
     appended at the end of `trailChapters` (it renders in `lateChapters` at
     stop `i + 4`), and the checkpoint stays after the first two chapters.
   - If your chapter count changes such that the checkpoint is no longer at
     stop 3, update the slices, the `#skill-tree` `data-stop`, the late-chapter
     offset and the finish `data-stop` together (see next recipe).
5. Case study: create `content/experience/<slug>.ts` (see `CONTENT_GUIDE.md`)
   or point `caseStudy.href` at an existing case study — the guardrail test
   checks that the target exists.
6. Tests (`tests/skills.test.ts`): stop ids + length, chapter ids / timeframes
   / roles / companies, route years, any new `%` figure.
7. Verify: 1440×900 and 1280×720 (does the new card fit?), 7 → 8 HUD dots,
   filter tree still fine.

### Recipe: move the skill-tree checkpoint (e.g. after three chapters)

For 4 chapters / 7 stops with the checkpoint after chapter 3:

- `earlyChapters = trailChapters.slice(0, 3)` and
  `lateChapters = trailChapters.slice(3)` in `+page.svelte`.
- `#skill-tree` gets `data-stop="4"`, `#finish` stays `data-stop="6"`.
- `trailStops` order: `start, ch1, ch2, ch3, skill-tree, ch4, finish`.
- `HOLDS`: keep 7 values but move the longest hold (`0.9`) to index 4.
- Tests: update the stop-order expectation.

### Recipe: add or remove a skill branch

- Add an entry to `skillBranches` (and an icon in `TrailIcon.svelte` if no
  existing one fits). The tree is a wrapping flex row, so 3–4 branches look
  best; a 5th may wrap at 1024px — check the tree at 1024×768 before shipping.
- Tests: `skillBranches` length (`4`), leaf counts and rank counts.

---

## 6. Guardrail tests — what fails and why

`tests/skills.test.ts` deliberately pins the resume facts so copy cannot drift
by accident. When the resume changes, change the *expectation* to the new
resume truth — never delete an assertion to get green.

| Test in `tests/skills.test.ts` | What it pins | Update when… |
| --- | --- | --- |
| "has seven stops in story order…" | `trailStops` id order and length, `stopNumber` format | stops are added/removed/reordered |
| "tells four roles, oldest first…" | chapter ids, `timeframe` list, `role` list, `company` list; each chapter has ≥2 story paragraphs, loot, non-empty achievement; each `caseStudy.href` resolves to a case study in `content/experience/` | roles/dates/titles/companies change or the chapter count changes |
| "only uses the resume figures…" | every `%` figure in the Skills content is one of `~15%`, `~30%`, `~10%`, `~20%`, `50%`, `~50%`; no `TODO` / `lorem` / `.pdf` / `99.9%` / `10x` | you add a new percentage (add it to the allow-list) |
| "carries the three owner-supplied personal tags" | off-the-clock labels, `trailHero.title` contains `10+ years`, `player.level` is `LV 10+` | tags or the years claim change |
| "maps all 12 resume skills…" | `skillBranches` length 4; 12 skills equal the `RESUME_SKILLS` table `(name, rank, years)` | any skill is added/removed/renamed/re-ranked/re-dated (edit the `RESUME_SKILLS` table) |
| "keeps rank counts and bar values consistent…" | counts `{ Advanced: 5, Proficient: 3, Intermediate: 3, Beginner: 1 }`; `yearsValue` in range; Node.js `0.5`; rank order and `RANK_LEVEL` | rank counts change (or the Node.js example is replaced) |
| "finish line reconciles education and every role…" | `strengths` length 4; `route` years list; `route[0]` is the B.E. / Rishiraj / Indore entry; `also` mentions the webinar and UINXT 2021; `backToStart` label | strengths or the route timeline change |
| "never publishes a phone number or resume file reference" | no phone-shaped digits, no personal email/phone string in the Skills content | never relax this one |

`tests/ride.test.ts` covers the timeline maths (holds/transitions) and only
needs touching if you change how `buildTimeline` / `positionAt` behave.

`tests/content.test.ts` pins the rest of the portal: ≥8 projects, featured
four, 4 case studies newest-first with required fields, profile links, 6 skill
groups, 5 writing items, no phone/placeholder, static assets, og-image size.
If a resume change adds a case study or skill group, update the matching
expectation there (e.g. the case-study slug list or `skillGroups` length).

---

## 7. Copy length and layout limits (Skills tab)

Plain edits inside the current counts need no layout work, but the ride mode
was tuned to fit a 1280×720 desktop:

- **Chapter cards**: two paragraphs per story plus three loot chips is about
  the current size; at 1280×720 the card has only ~13–15px of spare height
  (1440×900 has roughly 80–100px). A long extra paragraph can push the card
  past the bottom of the pinned stage at 720-height desktops. Either keep it
  tight or adjust the `vh`-clamped paddings/font sizes in the Skills page
  styles (`.paper`, `.story`, `.finish-card`, `.route li`).
- **Skill tree**: Frameworks with 4 leaves is the tallest branch; at
  1280×720 the tree has ~14px spare. A 5th leaf, or longer skill names that
  wrap onto extra lines, can overflow short desktops — move a skill to a
  branch with room or tighten `.leaves` / `.leaf` clamps in
  `SkillTree.svelte`.
- **HUD label**: `trailStops[].label` should stay a short company name.
- **Finish slide**: strengths is a 2×2 grid (4 items), route is 5 rows;
  adding rows is fine at 900px tall, tight at 720px.
- **Hero**: the lead is ~4 lines at 1440; longer copy still fits, but check
  720-height desktops.
- Stacked (phone / reduced motion / no-JS) and 1440×900 are roomy; quick
  check: open `/skills/` at 1280×720, scroll through each stop, and confirm no
  card touches the road or the cyclist and nothing is cut off.
- Ride mode turns on only at `(min-width: 1024px) and (min-height: 736px)` or
  `(min-width: 1200px) and (min-height: 720px)` (and with motion allowed);
  smaller viewports show the stacked story. That rule lives in `onMount` in
  `src/routes/skills/+page.svelte`.

---

## 8. Verify before you commit

```bash
npm run check        # svelte-check + TypeScript
npm run test         # Vitest: content, skills, ride timeline, markdown
npm run lint         # ESLint
npm run build        # production build → build/
```

Then, in the browser (`npm run dev` or `npm run preview`):

1. `/skills/` at **1440×900** — ride through all stops; HUD dot labels and
   `NN / 07`; "Skip to the skill tree"; "Back to the start ↑"; filter the skill
   tree by each rank; click a case-study link.
2. **1280×720** — every stop fits the stage (no clipped card, no card over the
   cyclist), skill tree legend visible inside its card.
3. **390×844** — stacked story: scene banner, cards in order, tree as a list.
4. Toggle the night theme (moon button) — text stays legible.
5. Check the other tabs you touched (Home / Experience / About / Contact) and
   run the same commands once more.
6. `git status` / `git diff --stat` — only the files you meant to change; no
   `resume/` or PDF files staged. The phone number and the PDF must never
   appear in `content/` or `build/`.

If a test fails, read its message — it names the exact list (skills, roles,
stops, counts) that no longer matches; update that expectation to the new
resume fact and re-run.

---

## 9. Related docs

- `CONTENT_GUIDE.md` — full schema for projects and case studies, publishing
  rules, screenshots, verification.
- `KNOWLEDGE.md` — architecture, the Skills-tab ride timeline, mode
  thresholds, gotchas.
- `DESIGN.md` — visual system; the "Skills tab — The Skill Trail" section.
- `PLAN.md`, `TESTING.md` — scope, acceptance criteria and recorded evidence.
