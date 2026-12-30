# Critique — portfolio (handoff target for a fresh session)

**Status:** Critique complete (2026-12-30) of the old "Ink & signal" build. **Update (2026-12-31):** the Signal City redesign fixed all 24 findings, a fresh dual-agent re-critique scored the redesigned site **32/40** (0 P0, 1 P1, 1 P2, 10 P3) and its findings were then fixed too — see "Re-critique after the Signal City redesign" at the bottom of this file. The original report below is kept as history.
**Scope:** the whole portfolio site — every route, shared component, and relevant content/styles — at 1440×900 and 390×844.
**Method:** two isolated passes: (1) an independent design review using source, live-browser screenshots and DOM/keyboard probes; (2) an independent detector/browser-evidence pass using `impeccable detect`, alignment/optical measurements, live feedback overlay, screenshots, and console/network capture. Findings were synthesized below.
**Score at review:** 28 / 40 — acceptable (one Fix-first hierarchy issue caps the band). Totals: 24 findings — 1 Fix first, 11 Worth fixing, 12 Polish.
**Local archive:** `.impeccable/critique/2026-12-30T14-05-26Z__src-routes.md` (gitignored runtime state); this file mirrors the delivered report and reference block so it travels with the repo.

## How a fresh session should proceed
1. Read `PRODUCT.md` first and preserve its binding constraints: evidence-backed content only; never publish phone, resume PDF, proprietary code, internal screenshots or confidential employer material; local-only projects stay honest about missing public links; case studies stay `needsReview: true` until the owner approves them; no push/deploy without explicit owner instruction.
2. Work in the report's order: **Fix first** (home information architecture that buries employer credibility), then **Worth fixing**, then **Polish**. Most fixes are UI/CSS/component changes; where copy is inaccurate (footer hosting claim, projects lead), correct it to match reality rather than inventing new claims.
3. Do not treat visual-world specifics as up for redesign — this is a refinement/critique of the incumbent "Ink & signal" identity, not a rebrand. Preserve honest labels, draft notices, and content file structure.
4. Re-verify after changes: `npm run check`, `npm run test`, `npm run lint`, `npm run build`, and `BASE_PATH=/portfolio npm run build`; re-check rendered pages at 390×844 and 1440×900; specifically re-test lightbox mobile enlargement, no-JS mobile navigation, heading outline, focus order, reduced motion, and mobile overflow.
5. Run `/impeccable critique` again after fixes to compare scores. Do not push or deploy.

## Summary from the two independent passes

### Design review pass
- **Verdict:** specific, authored design ("Ink & signal" holds across nine routes; honesty devices and evidence-linked skills are real strengths); specificity slips in the home page's information architecture, which puts AI personal projects and generic strengths ahead of a decade of enterprise credibility.
- **Strengths:** coherent identity/typography/canvas signature; honesty as design material; solid interaction plumbing (reduced motion, no-JS desktop reveals, lightbox focus/inert/Esc, filter URL state, skip link, no overflow 320–1440px).
- **What fails:** home order/credibility burial (the only Fix-first issue); craft defects on Experience (stretched draft badge, stray timeline dots in bullets) and cards (overlay badges over artwork/captions); inaccurate footer hosting claim and projects lead copy; duplicated case-study sidebar; long home page and long lines; mobile lightbox that does not enlarge; no-JS mobile navigation unusable; 10.88px functional micro-labels (added from detector evidence).
- **Heuristics:** 28/40 — visibility 3, real-world match 2, control/freedom 3, consistency 2, error prevention 4, recognition 3, flexibility 3, minimalist design 2, error recovery 3, help 3.
- **Cognitive load:** 5 of 8 checklist items fail at real decision points (minimal choices, single focus on home, hierarchy, consistency, recognition); component behaviors are mostly sound, but the home spine does not prune.
- **Persona red flags:** recruiters reach employer names around screen 5 desktop / 8 mobile; first-timers read the stretched draft badge as a rendering bug; screen-reader/keyboard users hit H1→H3 on Projects, duplicate Outcomes H2s, double copy-email announcements, 35px lightbox controls; mobile users get a modal with zero enlargement; fast scanners face long pages and 122–129 character lines.
- **Unverified in this pass:** real screen reader (VoiceOver/NVDA), axe/Lighthouse; some mobile slices generated but not individually viewed; menu tab order/scroll containment, post-keyboard filter focus, SVG lightbox, real clipboard success, Safari/Firefox/bfcache.

### Detector and browser evidence pass
- **Source scan:** 19 route/component files scanned (25 including `src`), 0 findings — but regex-only mode for `.svelte`/`.ts`, so parsed-page rules (tiny text, contrast, etc.) did not run; this is an undercount, not a clean bill.
- **Rendered URL scans:** 7 valid pages × 2 viewports = 14 scans; 167 raw findings (100 warning, 67 advisory, 0 error) across 10 rule IDs. `/does-not-exist/` scans were refused by the detector because it rejects HTTP 404; that page was covered by screenshots, align/optical and console checks.
- **Rule totals:** undersized-ui-text 58 (all 10.88px functional text), straggler 42, line-length 17 (1440px only), kicker-above-heading 16, numbered-section-labels 10, hero-eyebrow-chip 7, em-dash-overuse 6, unbalanced-heading 5, nested-cards 4, skipped-heading 2. Ruled intentional/false positive: eyebrow/kicker/numbered labels (33), em-dash overuse (6), nested diagram cards (4), wordmark alignment hit (42.4px = monogram+name lockup), wrapped filter chip 6.7px edge.
- **Real findings adopted from this pass:** micro-label size (new), line length on project/experience/case-study/About pages (extends existing finding), heading skip / stragglers / unbalanced headings (match design review).
- **Overlay:** live feedback overlay loaded via live-server + headless Chrome/CDP on 5 representative pages; `[impeccable]` messages and visible overlay observed; server stopped with `--keep-inject`; no CSP or scan failures. In-page counts are lower than URL-engine counts because injection scans at scroll-top without the scroll/reveal sweep.
- **Alignment/optical:** 16 align + 16 optical runs (8 pages × 2 viewports, including 404); 9 raw align hits, all false positives after viewing 1x crops; optical 0 hits; 0 confirmed candidates.
- **Rendered/browser sanity:** 16 screenshots inspected; 0 console errors/warnings, 0 exceptions, 0 failed requests, 0 bad responses across 7 valid pages × 2 viewports; 0 horizontal overflow across all 16 page/viewport combinations.
- **Skipped/failed:** only the 404 URL detector scans (HTTP 404 refusal by design). Dev server on :4173 left running during evidence collection and later stopped by the parent; repo untouched.

---

## Harshdeep Bilaiya — Portfolio: design critique

### The short version
The portfolio has a real authored identity — "Ink & signal" holds across every route, and its honesty devices (illustrative-preview labels, draft notices, evidence links, candid limitations) build trust that most portfolios never earn. The visual system and interaction plumbing are largely solid: lightbox focus handling, filter URL state, reduced-motion and no-JS reveals all work. What fails is the front door: the home page spends four to eight screens on personal projects and generic strengths before showing any employer, which contradicts the stated frontend-first positioning. Fix that hierarchy first, then repair a handful of craft defects — a stretched draft badge, timeline dots leaking into bullets, overlays stamping over illustrations, and 11px functional labels — that undercut the claim of senior craft. The automated detector and browser passes found no broken routes, no horizontal overflow, no console errors, and no confirmed alignment misses.

### Does it feel made for this portfolio?
Yes — it is specific, not a template. Olive-black surfaces, cream serif display type, mono section numerals (`01`–`06`), a single lime signal accent, copper reserved for caution, and the canvas SignalField hero read as one authored system across nine routes. The content is even more specific: measured RAG evaluation numbers with stated weak spots, "Illustrative preview — not a screenshot" labels, "Draft review" notices, evidence links under each skill card, honest "no public repo" notes, and a 404 with actual voice. Where specificity slips is information architecture: the home page order (AI personal projects → generic strengths → AI rows → employers last) is the structure any AI-curious developer's portfolio would have, and it contradicts the stated frontend-first positioning and the enterprise audiences in `PRODUCT.md`.

### What the automated scan found
The source scan of 19 route and component files returned no rule hits, but it ran in regex-only mode on `.svelte`/`.ts`, so parsed-page rules (tiny text, contrast) did not run — an undercount, not a clean bill. Rendered scans of all seven valid pages at 1440×900 and 390×844 produced 167 raw hits across 10 rules; the 404 page was refused by the URL scanner (it rejects HTTP 404), so its evidence comes from screenshots, alignment and optical measurements only. After merging duplicates with the design review, one rule family added a new issue — functional badges and labels at 10.88px across five pages (58 instances) — and the line-length rule extended the home-page finding to four more page types (17 instances). Heading skip, unbalanced headings, straggler line endings and line length matched the review; four advisory families were judged intentional and dropped: mono eyebrows/section numerals (33), em-dash use (6), and nested diagram cards (4). Alignment and optical checks produced no confirmed misalignment: nine raw alignment hits were all false positives (the wordmark lockup is the 42.4px monogram-plus-name pair; a wrapped filter chip's rounded edge sits 6.7px inside the card edge by design), and optical found zero hits across 16 runs. The in-page overlay loaded cleanly on five pages, and browser checks found zero console errors, failed requests or horizontal overflow across 16 page/viewport combinations.

### What's working
- **A real, coherent identity.** Typography, surface tones, mono numerals and the SignalField canvas carry one point of view across every route instead of relying on stock imagery.
- **Honesty as a design material.** Illustrative previews are labelled, known limitations are stated, no metrics are invented, and each About skill group links to its evidence — rare and credible.
- **Interaction plumbing done with care.** Reduced motion is respected, content stays visible without JavaScript, lightbox focus/inert/Esc handling works, filters keep `?category=` state with `aria-pressed`, the skip link comes first in tab order, and there is zero horizontal overflow from 320px to 1440px.

### Fix first (1)
**Home page order contradicts the stated positioning and buries employer credibility.**
The hero promises a senior frontend engineer for enterprise and banking products, then spends four sections on personal projects (three of four featured are AI), generic strengths, and four AI rows. The first employer name appears at about 4,365px on desktop (roughly 4.8 screens) and 6,737px on mobile (roughly 7.9 screens); every featured card carries the same "Personal project" badge. For hiring managers and recruiters, the professional evidence is invisible in the first scroll.
Fix: reorder to hero → compact employer/proof strip or the "A decade in BFS & enterprise" timeline as section 02 → featured work rebalanced to two frontend/enterprise-relevant pieces plus two AI builds → one "AI, applied" section → contact; add "Frontend-first, AI applied" to the hero sub-copy.
Where: `src/routes/+page.svelte` sections 02–06; measured at 1440×900 and 390×844.

### Worth fixing (11)
**The "Draft · review" badge stretches into a copper oval on desktop.**
On the Experience list at 1440px the flex row stretches each badge vertically: computed sizes are 125×95 to 125×122px ovals, while the same badge renders as a pill on mobile. It reads as a rendering bug on the page meant to prove craft.
Fix: add `align-items: flex-start` to `.role-head` and `align-self: flex-start; white-space: nowrap` to the badge.
Where: `src/routes/experience/+page.svelte:37`; `src/app.css:197-219`.

**Experience bullets inherit timeline dots and line fragments.**
The nested bullet list matches `.timeline li`, so every bullet shows a stray lime dot, a 12px offset gap and broken vertical line segments on desktop and mobile.
Fix: scope timeline selectors with child combinators (`.timeline > li`, `.timeline > li::before`) or reset border, padding and `::before` under `.bullets li`.
Where: `src/routes/experience/+page.svelte:74-88`.

**Card and preview badges cover the artwork and overprint the illustration's own caption.**
"Personal project" sits over the top-left of every preview and carries no discriminating information; the HTML "Illustrative preview" badge lands on the SVG's baked-in caption, producing doubled text, and the same overlay appears on detail pages.
Fix: remove the HTML overlay badges; put kind/status in a metadata strip above or below the image and keep one "Illustrative preview" label per image (the SVG's own or HTML, not both). Prefer status ("Live", "Local-only") over "Personal project".
Where: `src/lib/components/ProjectCard.svelte:24-28,69-78`; `src/routes/projects/[slug]/+page.svelte:246-250`.

**The footer claims the site is "hosted on GitHub Pages" before it is deployed.**
Every page, including the 404, states a hosting fact the project's own no-push state contradicts — a small but checkable honesty failure.
Fix: remove that clause or replace it with a true statement such as "Built with SvelteKit · static"; restore the hosting line only after deployment.
Where: `src/routes/+layout.svelte:90`; contradicts `PRODUCT.md`.

**The projects index lead misdescribes the projects and their preview labels.**
"Each one local-first" is untrue for several of the eight, and "the preview says so" refers to a no-public-repo note that exists only on detail pages, not on cards.
Fix: rewrite to "A mix of local-first tools, AI experiments and front-end plays…" and either add a "No public repo" note to cards for local-only projects or drop the second sentence.
Where: `src/routes/projects/+page.svelte:47-50`.

**Case-study sidebars repeat the article and add a second "Outcomes" heading.**
"At a glance" repeats header metadata and "Highlights" repeats the body's responsibilities verbatim; the sidebar's `<h2>` labels create duplicate Outcomes headings in the outline and inconsistent spacing.
Fix: keep the sidebar to non-duplicative facts (stack, timeframe, links, related case studies); if Highlights remain, use net-new outcomes only; demote sidebar labels to `<h3>` or bold labels.
Where: `src/routes/experience/[slug]/+page.svelte:69-93,155-206`.

**The home page is long and repeats itself.**
Six sections run 5,966px on desktop and 8,742px on mobile; the eyebrow repeats the meta strip, the four generic strengths restate the cards, and the four AI rows overlap the featured AI projects directly above.
Fix: collapse to hero → proof/experience → three featured projects → one "AI, applied" section linking only projects not already featured → contact; remove either the meta strip or eyebrow duplication and replace generic strengths with one concrete differentiator.
Where: `src/routes/+page.svelte` sections 01–06.

**Body copy runs too wide for reading on the home, project, experience, case-study and About pages.**
Home rows measure about 122–129 characters per line at 1440px; detector scans find 17 more long-line instances (91–135 characters) on the project detail, Experience list, case study and About pages. Comfortable reading is roughly 50–75 characters.
Fix: cap paragraph measure around 62–70ch (e.g. `max-width: 68ch`) inside `.ai-row`, `.timeline article`, `.prose`, `.bullets` and case-study/About copy; let columns, not viewport width, set line length.
Where: `src/routes/+page.svelte` (`.ai-row p`, `.timeline article p`), `src/routes/projects/[slug]/+page.svelte`, `src/routes/experience/+page.svelte`, `src/routes/experience/[slug]/+page.svelte`, `src/routes/about/+page.svelte`.

**The lightbox does not enlarge the image on mobile.**
At 390×844 the Birthday Card preview and the lightbox image are both 356×223px; tapping "Enlarge" dims the page and shows the same small image with a 35px close control and disabled arrows.
Fix: let the dialog image use the viewport on small screens (`width: 100%; max-height: calc(100dvh - 5rem); object-fit: contain`) or hide the Enlarge affordance below ~640px if it cannot grow.
Where: `src/lib/components/Lightbox.svelte`; `src/routes/projects/[slug]/+page.svelte`; tested on `/projects/birthday-card/`.

**Mobile visitors without JavaScript have no navigation.**
With scripting disabled at 390px, the desktop nav is hidden and the hamburger button cannot open `#mobile-nav` (not rendered), so Work, Experience, About and Contact are unreachable; the content itself reveals correctly.
Fix: render mobile nav links always and toggle them with CSS (`:focus-within`/`:target` or `<details>`), or add a `@media (scripting: none)` fallback that shows the link list and hides the button.
Where: `src/routes/+layout.svelte` header; `src/app.css` breakpoint rules; verified with Blink no-JS at 390px.

**Functional badges and labels render at 10.88px across the site.**
The rendered-page scans flagged 58 instances of functional text at 10.88px — badge and status labels, preview badges, "Draft · review" pills and related micro-labels on five pages — below comfortable legibility, especially on phones.
Fix: raise the smallest functional label size to at least 12px (ideally 13–14px on mobile) while keeping the mono/uppercase tracking; verify badges and tags on cards, detail pages and the Experience list.
Where: `src/app.css:197-229` (`.badge`, `.tag`); badge labels in `ProjectCard.svelte`, `experience/+page.svelte`, `projects/[slug]/+page.svelte`, `Lightbox.svelte`.

### Polish (12)
- **"Data flow" sub-heading touches the architecture diagram.** Computed gap is 0px; give `h3` after the diagram a top margin (~1.5rem). Where: `src/routes/projects/[slug]/+page.svelte:109`; `src/app.css` h3 rule.
- **Orphaned last words appear in headings and paragraphs.** The About h1 strands "by." on its own line, and the detector found 42 straggler line endings and 5 unbalanced headings across routes; use `text-wrap: balance` on display headings and `text-wrap: pretty` on paragraphs/list items, or shorten the About headline to "Frontend depth, AI close by." Where: `src/routes/about/+page.svelte:18`; `src/app.css:91-109`.
- **The About intro repeats the lead.** The lead already states the Svelte/SvelteKit and USA/UK/EU points; rewrite paragraph 2 to add something new (best work, for whom, with what outcomes). Where: `src/routes/about/+page.svelte:19-30`; `content/profile.ts:10`.
- **The About Writing list is plain text with no links or explanation.** Link published pieces, or label unpublished ones and add one honest line such as "Not published online yet — ask me for a copy." Where: `src/routes/about/+page.svelte:59-63`; `content/profile.ts:171-177`.
- **The About page ends with no next step.** After Education, add a compact band linking to case studies and contact. Where: `src/routes/about/+page.svelte` end.
- **Every lightbox shows dead gallery chrome.** Each of the 8 projects has a single gallery item, so the dialog always shows "1 / 1" plus two disabled arrows; render counter and arrows only when `items.length > 1`. Where: `src/lib/components/Lightbox.svelte`; `content/projects/*.ts`.
- **Lightbox controls are 35×35px, below the 44px touch target.** Give `.nav-btn` a ≥44×44px hit area on coarse pointers while keeping the glyph size. Where: `src/lib/components/Lightbox.svelte:179-188`.
- **The projects index skips a heading level (H1 → H3).** Make card titles `<h2>` on the index or add a visually hidden "All projects" `<h2>`. Where: `src/routes/projects/+page.svelte`; also flagged by the detector on both viewports.
- **Each project card exposes the same destination across multiple tab stops.** The preview, title and "View project" are separate links; use one anchor per card (a stretched title link with the focus ring on the card) and make "View project →" a non-focusable affordance. Where: `src/lib/components/ProjectCard.svelte`.
- **The filter row offers six overlapping choices whose counts do not add up.** Eight projects produce counts summing to 24, and nothing says a project can sit in multiple categories; reduce to 3–4 essential categories or use a `<select>` on mobile, replace per-chip counts with "Showing X of 8", and note that categories overlap. Keep URL state, `aria-pressed`, keyboard activation and invalid-category fallback. Where: `src/routes/projects/+page.svelte:53-65`.
- **The copy-email failure message misdiagnoses the cause and can double-announce.** Any rejection says "Clipboard unavailable", and the changing button label plus the live status region speak twice; use cause-neutral wording ("Couldn't copy automatically — the address is selected, press Ctrl/Cmd + C") and one live region. Where: `src/lib/components/CopyEmail.svelte:12-22,35-42`.
- **The copy-email button wraps below the field at desktop width.** The input grows to 307×45px on its own row at 1440×900; reduce its basis (`flex: 1 1 12rem; min-width: 0`) so the row fits, or stack deliberately with a full-width button. Where: `src/lib/components/CopyEmail.svelte:45-52`.

### How different visitors fare
- **A hiring manager or recruiter** — employer names, scope and outcomes first appear around screen five on desktop and eight on mobile; the footer hosting claim is checkable and false.
- **A staff or principal engineer** — the lightbox offers dead gallery controls, and cards promise a public-repo note the previews never show.
- **A product or design leader** — the stretched draft oval and stray lime dots on Experience are the loudest craft signal on the page meant to prove craft.
- **An AI-product team lead** — well served by measured RAG numbers and candid limitations, but still meets badge overlaps and dead gallery chrome.
- **A first-time visitor** — a giant copper draft oval reads as a rendering bug, filter counts do not add up, and stray dots look like broken CSS.
- **A screen-reader or keyboard user** — the projects index jumps from H1 to H3, case studies have two Outcomes H2s and duplicate bullets, copy-email can announce twice, lightbox arrows are 35px and the mobile lightbox does not enlarge.
- **Someone scanning quickly** — the page says frontend-first, then shows 4.8 desktop or 7.9 mobile screens before any employer; long lines and very long pages slow scanning.
- **Someone on a phone with JavaScript off** — the hamburger is the only header control and opens nothing, leaving no route to Work, Experience, About or Contact.
- **A keyboard power user** — skip link, filters and lightbox focus handling work; repeated card tab stops and disabled arrows waste keystrokes.

### Design health: 28 of 40, acceptable
| | Score | What would raise it |
|---|---|---|
| You can tell what's happening | 3 | Lightbox image visibly enlarges on mobile (or the Enlarge affordance is removed); announce route changes. |
| Speaks the visitor's language | 2 | Home order reflects frontend-first positioning; footer hosting claim is true; projects lead copy matches the projects and labels. |
| Easy to undo and get out | 3 | Mobile no-JS navigation is reachable; verify menu scroll containment. |
| Consistent | 2 | Draft badge keeps pill shape; timeline bullets reset; overlay badges stop covering labels; gallery chrome only for multi-image; projects H2; lightbox touch targets. |
| Prevents mistakes | 4 | — |
| Nothing to remember | 3 | Remove the duplicated case-study sidebar; fix filter counts and overlap. |
| Fast for people who come back | 3 | Home order; collapse repeated home sections; lightbox enlarges; About next step; one card anchor; simplify filters. |
| Nothing unnecessary | 2 | Badge overlays, repeated home sections, duplicate sidebar, long lines, dead gallery chrome, wrapping copy row. |
| Helps recover from errors | 3 | Footer accuracy, projects lead honesty, About writing links/explanation, copy-email wording. |
| Help when it's needed | 3 | Footer truth, projects lead copy, writing links/explanation. |

### Worth thinking about
- **Tonal mismatch:** the hero speaks as an enterprise frontend engineer for banking products, while the first four screens speak as an AI tinkerer with a magical wand and a birthday card. Whose "this is for me" should win the first scroll?
- Would the page be stronger if "A decade in BFS & enterprise" were section 02 and AI were section 04 — and if not, which audience is the site actually optimised for?
- Should the honesty rule that labels every draft and illustration also cover the footer's hosting claim and the index lead's "each one local-first"?
- Does a sidebar that repeats the article earn its place, and does "Draft · review" on every role tell a visitor anything except that everything is unfinished?

#### All Findings
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 1, 2, 7, 8 | `src/routes/+page.svelte` sections 02–06 | Home order shows personal/AI projects and generic strengths before any employer; credibility buried 4.8 desktop / 7.9 mobile screens down | Reorder hero → proof/experience timeline → rebalanced featured work → one AI section → contact; add frontend-first AI-applied line to hero |
| F2 | P2 | 4, 8 | `src/routes/experience/+page.svelte:37`; `src/app.css:197-219` | "Draft · review" badge stretched into 125×95–122px copper ovals on desktop | `align-items: flex-start` on `.role-head`; `align-self: flex-start; white-space: nowrap` on badge |
| F3 | P2 | 4, 8 | `src/routes/experience/+page.svelte:74-88` | Nested bullets inherit `.timeline li` dot, border, padding and line fragments | Child combinators or reset border/padding/`::before` under `.bullets li` |
| F4 | P2 | 4, 8 | `ProjectCard.svelte:24-28,69-78`; `projects/[slug]/+page.svelte:246-250` | Overlay badges cover artwork and overprint SVG captions; "Personal project" carries no information | Remove overlay badges; metadata strip; one illustrative label per image; use status instead of kind |
| F5 | P2 | 2, 9 | `src/routes/+layout.svelte:90` | Footer claims "hosted on GitHub Pages" though site is not deployed | Remove/replace clause until actually deployed |
| F6 | P2 | 2, 9 | `src/routes/projects/+page.svelte:47-50` | Lead says "each one local-first" and preview says "no public repo"; both false | Rewrite lead; add no-repo note to cards or drop sentence |
| F7 | P2 | 6, 8 | `src/routes/experience/[slug]/+page.svelte:69-93,155-206` | Sidebar repeats header metadata and body bullets; duplicate H2 "Outcomes" | Sidebar only non-duplicative facts; net-new highlights only; demote labels |
| F8 | P2 | 7, 8 | `src/routes/+page.svelte` sections 01–06 | Home runs 5,966px desktop / 8,742px mobile and repeats hero meta, strengths and AI projects | Collapse to hero → proof → 3 featured → one AI section → contact; remove duplication |
| F9 | P2 | 8 | `+page.svelte` (.ai-row p, .timeline article p); projects/[slug], experience/+page, experience/[slug], about | Body copy 91–135 chars/line at 1440px across five page types | Cap measure ~62–70ch (e.g. `max-width: 68ch`) in long-text blocks |
| F10 | P2 | 1, 4, 7 | `Lightbox.svelte`; `projects/[slug]/+page.svelte` | Lightbox image does not enlarge on mobile (356×223 before and after) | Viewport-sized image on small screens or hide Enlarge under ~640px |
| F11 | P2 | 3, 7 | `+layout.svelte` header; `app.css` breakpoint | No-JS mobile nav: desktop nav hidden, hamburger cannot open `#mobile-nav` | Render mobile links always with CSS toggle, or `@media (scripting: none)` fallback |
| F12 | P2 | 4, 8 | `app.css:197-229` (.badge, .tag); badge labels in ProjectCard, experience/+page, projects/[slug], Lightbox | 58 functional labels at 10.88px across five pages | Raise smallest functional label to ≥12px (13–14px mobile) |
| F13 | P3 | 8 | `projects/[slug]/+page.svelte:109`; `app.css` h3 | "Data flow" sub-heading touches architecture diagram (0px gap) | Top margin ~1.5rem on h3 after diagram |
| F14 | P3 | 8 | `about/+page.svelte:18`; `app.css:91-109` | About h1 orphans "by."; 42 straggler line endings and 5 unbalanced headings detected | `text-wrap: balance` headings, `pretty` paragraphs; shorten About h1 |
| F15 | P3 | 8 | `about/+page.svelte:19-30`; `content/profile.ts:10` | About intro paragraph repeats the lead | Rewrite paragraph 2 with new facts |
| F16 | P3 | 9, 10 | `about/+page.svelte:59-63`; `content/profile.ts:171-177` | Writing titles are unlinked plain text with no explanation | Link published pieces or label unpublished + add honest line |
| F17 | P3 | 7 | `about/+page.svelte` end | About ends at Education with no next step | Add compact next-step band to case studies and contact |
| F18 | P3 | 4, 8 | `Lightbox.svelte`; `content/projects/*.ts` | Single-image projects show "1 / 1" and two disabled arrows | Render counter/arrows only when `items.length > 1` |
| F19 | P3 | 4 | `Lightbox.svelte:179-188` | Lightbox controls are 35×35px (<44px touch target) | ≥44×44px hit areas on coarse pointers |
| F20 | P3 | 4 | `projects/+page.svelte` heading outline | Projects index skips H2 (H1 → H3) | Card titles `<h2>` on index or hidden "All projects" H2 |
| F21 | P3 | 7, 8 | `ProjectCard.svelte` | Preview, title and "View project" are three links to same destination | One stretched-link anchor per card; non-focusable affordance |
| F22 | P3 | 6, 7, 8 | `projects/+page.svelte:53-65` | Six overlapping filter chips; counts sum to 24 for 8 projects; no overlap note | Reduce to 3–4 categories or mobile select; "Showing X of 8"; note overlap |
| F23 | P3 | 9 | `CopyEmail.svelte:12-22,35-42` | Failure misdiagnoses any rejection as clipboard unavailable; double live announcement | Cause-neutral wording; single live region |
| F24 | P3 | 8 | `CopyEmail.svelte:45-52` | Copy button wraps below field at 1440px | `flex: 1 1 12rem; min-width: 0` or intentional full-width stack |

#### Heuristic Scores
1: 3, 2: 2, 3: 3, 4: 2, 5: 4, 6: 3, 7: 3, 8: 2, 9: 3, 10: 3

#### Run Details
Method: dual-agent (A: ses_d38d38080ffe5toIbSyzS33tlz · B: ses_d38d3807dffe6w6T2w5OcZtH17)
- CLI source scan: 19 files (src/routes, src/lib/components) and 25 with src; 0 findings; regex-only mode, so parsed-page rules (tiny-text, low-contrast, other element rules) did not run — undercount, not a clean bill.
- URL scans: 7 valid pages × 1440×900 and 390×844 = 14 scans, 167 raw findings (100 warning, 67 advisory, 0 error) across 10 rule ids; `/does-not-exist/` URL scans failed by design (detector refuses HTTP 404); align/optical/screenshots/console ran for it.
- Overlay: succeeded on 5 pages via live-server + CDP; `[impeccable]` console messages observed; live-server stopped with `--keep-inject`; no CSP violation, no scan failure.
- Alignment/optical: 16 align and 16 optical runs; 9 raw align hits all classified false positives after viewing 1x crops (wordmark lockup 42.4px on all 8 pages; wrapped filter chip 6.7px on /projects/ 390); optical 0 hits; 0 confirmed candidates.
- Browser checks: 16 screenshots inspected; 0 console errors/warnings, 0 exceptions, 0 failed requests/bad responses on all 7 valid pages at both viewports; 0 horizontal overflow across all 16 page/viewport combinations.
- Design-review caveats: no real screen reader (VoiceOver/NVDA) or axe/Lighthouse audit; some mobile slices generated but not individually viewed; mobile menu tab order/scroll containment, post-keyboard filter focus, SVG lightbox, real clipboard success, Safari/Firefox and bfcache not verified; `--sage-dim` on `--surface-3` measures 4.45:1 (token-level risk, live usage not enumerated).

---

## Re-critique after the Signal City redesign (2026-12-31)

**Method:** dual independent passes against the redesigned build (prior score 28/40): an
independent design review (rubric, source, live pages at 1440×900 and 390×844, interaction
traces) and an independent detector/browser-evidence pass (`impeccable detect` source + 20 URL
scans, 16 align + 16 optical runs, console/network/overflow/heading checks, overlay injection on
5 pages, menu/no-JS/lightbox/filter probes). Both ran as isolated sub-agents
(`opencode-go/deepseek-v4.1-flash`). Findings were fixed afterwards and re-verified; the table
records each finding and its resolution.

**Score at re-critique: 32 / 40 — good** (was 28/40). Heuristics: visibility 3, real-world match
3, control/freedom 3, consistency 3, error prevention 4, recognition 3, flexibility 3,
minimalist design 3, error recovery 4, help 3. 0 P0, 1 P1, 1 P2, 10 P3. Cognitive load: 8/8
checklist items pass.

**Design-specificity verdict:** yes — "Signal City" lands on every route and the content devices
(proof timeline directly under the hero, card anatomy, honest Screenshot/Illustrative labels,
evidence links, authored architecture diagrams, "Not linked here yet" notes) belong to this
product. Generic residue noted: drifting card carousel, lagging cursor ring, full-screen
lightbox. All 24 prior findings were verified fixed in rendering, except lightbox enlargement
which was only partial at review time (F3 below).

### Findings and resolution

| # | P | Finding | Resolution |
|---|---|---|---|
| F1 | P1 | No-JS mobile: fixed 347px header (always-open nav) painted over the hero/H1 | **Fixed** — `@media (scripting: none) and (max-width: 720px)` makes the header static and drops `main` padding-top; H1 now starts at 418px, below the 347px header, on `/` and `/about/`; reveals still opacity 1; nav links visible |
| F2 | P2 | Home gallery auto-advanced while reading on touch; pause control undisclosed; "Pause auto-scroll, pressed" contradictory | **Fixed** — auto-scroll starts only on fine pointers + wide screens (touch/narrow starts still); any manual scroll/drag/pointerdown turns it off permanently; constant visible "Auto-scroll" pill with `aria-pressed`; hint names the button. Verified: desktop scrollLeft 0 → 540 in 4.3s, stops after toggle or pointerdown; mobile stays at 0 until Play is pressed (then 348 after 4.3s) |
| F3 | P3 | Mobile lightbox grew the image 32px inside a full-height dialog with ~430px of dead bands | **Fixed further** — phone dialog now hugs its content (390×413, painted image 390×243 vs inline 356×223, no letterbox bands; landscape shrinks inside the box); desktop dialog widened to 1400px → painted 1181×738 vs inline 1118×699 at 1440×900. Inherent limit recorded: at 1280×800 and landscape phones the inline preview already fills the viewport, so a viewport-fitting lightbox cannot exceed it |
| F4 | P3 | Wordmark 36px, footer links 42px, desktop nav 39px (<44px) | **Fixed** — wordmark 44×44, desktop nav links 44px tall, footer links 44px tall |
| F5 | P3 | DESIGN.md claimed uppercase tags/metadata strips while CSS renders mixed case | **Fixed in docs** — DESIGN.md now says labels/badges/eyebrows uppercase; tags and metadata strips mono, mixed case |
| F6 | P3 | No-JS filters looked live but did nothing | **Fixed** — toolbar hidden under `scripting: none` with static note "All 8 projects are listed below; category filtering needs JavaScript."; all 8 cards visible |
| F7 | P3 | Cyan accent fill diluted by `Screenshot` / project-kind badges | **Fixed** — `Screenshot` badge neutral on cards; detail header kind neutral, accent only on status starting "Live" (birthday-card and workout-tracker accent; magical-companion none); DESIGN.md updated |
| F8 | P3 | Experience cards restated the summary as bullets | **Fixed** — summary paragraph removed from list cards (kept as the case-study lead) |
| F9 | P3 | Four amber "Draft · review" pills made the proof page read as provisional | **Fixed** — list cards show a quiet muted mono "Draft · pending review" note; amber notice stays on case-study pages; page lead still discloses |
| F10 | P3 | Contact email card stated address/action three times (link, readonly input, full-width button) | **Fixed** — email link + compact "Copy" button on one line; readonly input only revealed after a failed copy (focused + selected); status line below; single live region |
| F11 | P3 | Scrollbars hidden globally (document + gallery) | **Accepted trade-off** — deliberate "no visual scrollbars anywhere" decision in PLAN redesign M1 / DESIGN.md; wheel, touch and keyboard scrolling unaffected; gallery has arrows + labelled Auto-scroll toggle + hint |
| F12 | P3 | RAG/BM25/SPARQL unglossed for non-AI evaluators | **Fixed** — "RAG = retrieval-augmented generation — answers grounded in your own documents." under the projects filters; home AI row opens "Retrieval-augmented generation (RAG): …" |
| B1 | — | Detector pass: lightbox smaller than inline preview on desktop | **Fixed** (same as F3) |
| B2 | — | Invalid `?category=Bogus` stayed in the URL | **Fixed** — unknown category normalises the URL to `/projects/` via `replaceState`; `?category=RAG` deep link unchanged |
| B3 | — | 52 DESIGN.md conformance advisories in source (50 font-size literals off the documented ramp, 1 5px radius, 1 shadow rgba) | **Recorded, not user-facing** — docs drift between the DESIGN.md ramp and layout-specific sizes; behaviour, contrast and targets unaffected |

### Evidence after the fixes (2026-12-31)

- Automated: `npm run check` 0/0, 16 tests passed, lint exit 0, `npm run build` and
  `BASE_PATH=/portfolio npm run build` green; BASE_PATH crawl: 8 routes 200, unknown → 404,
  34 internal assets OK, 0 unprefixed URLs.
- Site-wide CDP sweep (10 routes × 2 viewports): 0 console errors on real routes, 0 failed
  requests, 0 overflow, 0 functional text <13px, 0 heading skips, one H1, alt on all images.
- Detector: source 52 findings, all advisory; 20 URL scans → 52 raw findings (26 warning +
  26 advisory, 0 error): intentional eyebrow system (kicker-above-heading 16 + hero-eyebrow-chip
  10) and intentional advisories (em-dash 8, nested-cards 8, numbered-section-labels 8,
  grid-background 2). 0 undersized-text, 0 line-length, 0 stragglers, 0 heading findings.
- Measure: 16 align + 16 optical runs → 8 raw align hits, all the intentional wordmark lockup
  (46.4px monogram+name vs h1) on desktop; 0 optical.
- Not verified: real screen reader (VoiceOver/NVDA), axe/Lighthouse, Safari/Firefox, real
  clipboard success in headless (mocked), pinch zoom, bfcache after deployment.
