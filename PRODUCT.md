# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The owner confirmed that **all four intended audiences are in scope together** — not narrowed to one primary group:

- **Engineering managers and recruiters** — assessing seniority, scope, ownership, outcomes, and fit for senior/staff frontend (and frontend + applied AI) roles; they need fast credibility and easy contact.
- **Staff / principal engineers** — evaluating technical depth, architecture judgment, trade-offs, and code craft.
- **Product and design leaders** — judging visual craft, collaboration, accessibility, and product sense.
- **Teams building AI products** — looking for practical, applied AI evidence (local models, RAG, voice/vision, agents) without an AI-researcher framing.

Situation: a visitor arrives from the owner's resume, LinkedIn, GitHub, or a direct referral on desktop or mobile, with limited time.

## Product Purpose

Personal portfolio for Harshdeep Bilaiya, a senior frontend engineer (10+ years) who also builds practical local-first AI systems. It exists to make his experience, engineering judgment, visual craftsmanship, and applied AI work immediately apparent. Success means a visitor understands what he does within about 10 seconds, finds compelling evidence within a minute, and can contact him easily — while the owner can add or update projects and case studies by editing typed content files without touching UI components.

## Positioning

**Frontend-first, AI applied.** A senior frontend engineer with 10+ years delivering performant, accessible enterprise and banking interfaces (Angular, React, Svelte/SvelteKit; migrations, micro-frontends, design systems, WCAG), who also builds working local-first AI systems (local LLM companions, hybrid RAG, voice/vision assistants, agent routing).

The differentiator is the combination of enterprise frontend delivery depth and first-hand applied AI projects — not AI research. Present him as an experienced engineer, never as a beginner or an AI researcher.

## Operating Context

- Visitors browse on desktop and mobile, typically shortlisting candidates or evaluating peer work; the main path is home → selected projects → project detail or case study → contact.
- Public deployment target: GitHub Pages project site at `https://codeabider.github.io/portfolio/` (base path `/portfolio`), built statically through GitHub Actions.
- Owner workflow: edit typed content in `content/` and assets in `static/`, run check/test/lint/build, then push or deploy only when the owner explicitly chooses.
- Evidence sources available to the owner: the resume PDF in gitignored `resume/`, local project folders under `/Users/harshdeep/Documents/webdev`, and the public GitHub profile `codeabider`.

## Capabilities and Constraints

- Static, prerendered site (existing codebase: SvelteKit 2 + Svelte 5 + TypeScript + adapter-static); no backend, no runtime API keys, no runtime GitHub API calls.
- Routes: Home, Projects gallery with category filters, Project detail pages with gallery/lightbox and architecture/data-flow sections, Experience timeline, Case study pages, About/Skills, Contact, and a 404 experience. All routes are prerendered with correct deep links and a 404 under the `/portfolio` base path.
- 8 curated projects (5 local-first AI projects/tutorials plus workout-tracker, birthday-card, and thank-you-note-threejs); 4 professional roles and 4 case studies.
- Typed content layer: `content/profile.ts`, one file per project in `content/projects/`, one file per case study in `content/experience/`; Markdown bodies rendered to HTML; adding a project should need only one content file plus images.
- AI projects are visualised with architecture diagrams and numbered data-flow steps; project previews use real screenshots where representative, otherwise original illustrations clearly labelled as illustrative previews.
- **Binding content constraints (confirmed by the owner):**
  - Evidence-backed content only: no invented metrics, achievements, employers, responsibilities, or project details; estimates keep a `~` prefix.
  - Never publish the resume PDF, phone number, proprietary code, internal screenshots, or confidential employer material.
  - Local-only projects have no public repo or demo: say so honestly; never fabricate links.
  - Professional case studies stay grounded in resume statements and flagged `needsReview: true` (visible draft notice) until the owner approves each one.
  - Public contact details are email, location (Pune, India), GitHub, and LinkedIn only.
  - Nothing is pushed or deployed externally without the owner's explicit instruction.
- **Open / undecided facts (do not fabricate):** owner approval of the four case studies; whether a resume PDF will be published and how; public repos or recorded demos for local-only projects; representative screenshots for sign-in/input-gated demos; push/deploy to GitHub Pages.

## Brand Commitments

- Name: Harshdeep Bilaiya. Role/headline: Senior Frontend Engineer. Public handles: GitHub `codeabider`, site URL `https://codeabider.github.io/portfolio/`, email `hbilaiya2@gmail.com`, location Pune, India, LinkedIn `harshdeep-bilaiya`.
- Voice: direct, professional, evidence-led; no hype, no beginner framing, no AI-researcher framing; honest about draft status and missing links.
- The owner's brief pins a premium, modern, relaxed and classy direction; the incumbent implementation is the **"Pastel Journey — Butter & Plum"** identity (2026-12-31 redesign on branch `feat/pastel-journey-redesign`, refreshed from the owner's inspiration image; it replaces the earlier "Signal City" build and adds an optional night theme, day is default). Visual-world details belong in DESIGN.md and the code; this file does not define or extend them.

## Evidence on Hand

- Resume: `resume/Harshdeep Bilaiya_FrontEnd_10_YoE_Resume_Feb_2026.pdf` (private; gitignored, and must never be published or copied into a build). Roles: UBS Business Solutions (Associate Director, Tech Engineer), Nagarro Enterprise (Staff Engineer), Globant India (Software Designer / Tech Lead), Cognizant (Programmer Analyst); B.E. Computer Science, Rishiraj Institute of Technology, 2011–2015.
- Profile content: `content/profile.ts` (positioning, summary, strengths, AI focus, highlights, skill groups with evidence links, writing titles with Medium URLs, talk with YouTube link, education, contact).
- Projects: `content/projects/{magical-companion,local-ai-observer,workout-buddy,magic-wand,ai-agent-tutorial,workout-tracker,birthday-card,thank-you-note-threejs}.ts`. Source material: local folders in `/Users/harshdeep/Documents/webdev` (READMEs, docs, dependencies) and public live demos for workout-tracker, birthday-card, and thank-you-note-threejs.
- Case studies: `content/experience/{ubs-knowledge-graph-tooling,nagarro-bfs-angular-platform,globant-react-micro-frontends,cognizant-accessibility-component-library}.ts` — all `needsReview: true`.
- Media: `static/images/projects/<slug>/` — 1 real screenshot set (birthday-card `?for=Alex` scene, full + 720px variant) and 7 original SVG illustrations labelled "Illustrative preview"; `static/og-image.png` (1200×630), `static/favicon.svg`, `static/robots.txt`.
- Public presence: GitHub `https://github.com/codeabider`, LinkedIn `https://www.linkedin.com/in/harshdeep-bilaiya`.
- Known absences (state them; do not fill by invention): public repos/demos for the five local-only projects, owner-approved case-study wording, published resume PDF.

## Product Principles

1. **Frontend craft first; AI as applied differentiator.** Lead with senior frontend depth and enterprise delivery; show AI as working, local-first systems, never as research claims.
2. **Evidence over invention.** Every claim traces to the resume, local project evidence, or public GitHub; drafts, illustrations, and missing links are labelled honestly.
3. **Privacy and confidentiality by default.** No phone, resume PDF, proprietary code, internal screenshots, or confidential employer material ever reaches the public site or build.
4. **Serve every evaluator in one pass.** Within a minute, hiring managers find scope and outcomes, engineers find technical depth, product/design leaders find craft and judgment, and AI teams find applied AI proof — with contact always easy.
5. **Owner-editable and static by design.** Content lives in typed files; no backend or runtime API; deployment is optional and owner-controlled; checks keep content integrity intact.

## Accessibility & Inclusion

Accessibility is part of the product promise: semantic HTML and landmarks, a skip link, keyboard-operable navigation/menu/filters/lightbox with visible focus, alt text for all media, an AA contrast target, and reduced-motion support with non-animated fallbacks (including content visible without JavaScript). Content should stay readable and functional from mobile through desktop widths.
