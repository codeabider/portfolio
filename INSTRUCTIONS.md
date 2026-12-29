Build me a complete, polished personal portfolio website deployable to GitHub Pages.

## 1. My positioning

I am a frontend engineer with 10+ years of experience, increasingly building AI-powered applications, local AI agents, RAG systems, model integrations, and coding-agent workflows.

The portfolio should communicate that I am an experienced frontend engineer who can also build and integrate AI systems.

Target audience

- Engineering managers and recruiters
- Staff/principal engineers
- Product and design leaders
- Teams building AI products

Make my experience, engineering judgment, visual craftsmanship, and practical AI work immediately apparent. Avoid making me look like a beginner or presenting me as an AI researcher.

## 2. Discover my work

I will provide my resume in `resume/`. I may also provide local project directories and GitHub repositories.

- Inspect the resume and available project folders (`/Documents/webdev`). Keep only good quality, relevant work in the portfolio.
- Discover relevant personal projects from their README files, documentation, dependencies, and implementation.
- Identify GitHub repositories where accessible and appropriate - https://github.com/codeabider?tab=repositories.
- Look for existing screenshots, videos, logos, diagrams, and live demos.
- Extract actual technologies, features, architecture, and interesting engineering decisions.
- Include projects such as my local AI companion, RAG applications, and agent experiments where the evidence supports them.
- Do not invent metrics, achievements, employers, responsibilities, or project details.
- Keep private material out of the published website unless I explicitly select it.
- Create an editable content layer so I can add or update projects without changing UI components.

If information is missing, use clearly marked draft content and document what I need to supply.

## 3. Professional experience and IP

I have professional experience where I do not own the underlying code or product IP.

Create a dedicated **Professional Experience / Case Studies** section.

Each case study should support

- Company or anonymized company description
- Role and timeframe
- Product context
- My responsibilities and ownership
- Technical challenges
- Architecture or implementation approach at a high level
- Collaboration and leadership
- Outcomes, using verified information only
- Technologies used
- Lessons learned

Allow anonymized case studies without screenshots or source code.

Do not copy proprietary code, internal screenshots, confidential business information, or private company documents into the public site. Use original diagrams and abstract visualizations where appropriate. Mark any content needing my review before publication.

## 4. Design direction

Make the website feel like a premium, modern engineering portfolio.

Prioritize exceptional visual design and effortless UX.

Visual direction

- Sophisticated dark theme with carefully chosen accent colors
- Strong typography and generous spacing
- Editorial layouts, polished cards, subtle depth
- A distinctive hero section with my name, role, and concise positioning
- An understated AI-inspired visual element
- Beautiful responsive layouts for desktop, tablet, and mobile
- Consistent spacing, color, typography, and interaction patterns
- Optional light theme only if it can be equally polished

Use tasteful motion

- Smooth section transitions
- Scroll-triggered reveals
- Subtle particles or a generative network visualization
- Refined hover effects
- Smooth navigation
- Interactive project previews where useful

Motion must support the experience. Keep it lightweight, respect reduced-motion preferences, and avoid scroll hijacking or distracting effects.

Avoid generic template aesthetics, excessive glowing gradients, giant walls of text, and decorative elements that obscure the content.

## 5. Information architecture

Build the following experiences.

### Home

- Clear professional headline
- Short introduction
- Primary CTA to explore projects
- Secondary CTA to view experience or resume
- Selected projects
- Engineering strengths
- AI interests and practical work
- Professional highlights
- Contact links

### Project gallery

Design compelling project cards with

- Screenshot or custom visual preview
- Project title and short description
- Technology tags
- Project category
- GitHub and live demo links when available
- Clear indication of personal project or experiment

Allow filtering by categories such as Frontend, AI Agents, RAG, Full Stack, and Experiments when useful.

Do not rely solely on GitHub repository cards. Make each project feel like a designed product showcase.

### Project detail pages

Each project should support

- Overview and motivation
- Screenshots or interactive preview
- Main features
- Architecture diagram
- Data flow
- My contribution
- Technical decisions and trade-offs
- Challenges and lessons learned
- Technologies
- Repository and demo links
- Related projects

For AI projects, optionally illustrate flows such as

User → Frontend → Backend → Retrieval → Local Model → Streaming Response

Use project-specific diagrams and visuals where possible.

### Experience

Present my professional career with a readable timeline and selected case studies. Highlight scope, ownership, technical depth, collaboration, and impact.

### About / Skills

Show skills grouped meaningfully

- Frontend engineering
- Architecture and design systems
- Performance and accessibility
- Backend integration
- AI engineering
- Developer tooling and workflows

Avoid arbitrary skill percentages. Connect skills to actual projects or experience.

### Contact

Include professional contact links from my supplied information. Prefer simple email and social links suitable for static hosting.

## 6. Screenshots and project visuals

Create a reusable asset structure for screenshots, diagrams, and project previews.

- Use actual project screenshots when available.
- Support multiple screenshots and an accessible enlarged viewer.
- If screenshots are missing, create attractive original abstract project illustrations based on the project architecture.
- Clearly distinguish illustrative previews from actual application screenshots.
- Do not use random stock imagery.
- Do not require GitHub API requests at runtime to render the portfolio.
- Cache or store public project metadata in local content files.
- Provide instructions for adding screenshots and updating repository links.

## 7. Technical implementation

Choose a straightforward static-friendly stack. Prefer Svelte + TypeScript + Vite, or another suitable static framework if there is a clear reason.

Requirements

- GitHub Pages compatible production build
- Correct base path handling for repository deployments
- Working direct links and refresh behavior for project pages on GitHub Pages
- No required backend or runtime API keys
- Reusable components and design tokens
- Typed project and experience content
- Markdown or similarly easy-to-edit case study content
- Responsive images and lazy loading
- Good page performance
- Semantic HTML and keyboard navigation
- Visible focus states
- Accessible contrast and reduced-motion support
- Page titles, descriptions, social sharing metadata, and favicon
- Useful empty states and a not-found experience

Keep dependencies and architecture proportionate to the project.

## 8. Suggested content organization

Create a simple structure along these lines, adapting it if needed.

```text
portfolio/
  resume/
  content/
    profile.*
    projects/
    experience/
  public/
    images/
      projects/
      experience/
  src/
    components/
    pages/
    styles/
    types/
  README.md
  CONTENT_GUIDE.md
  DEPLOYMENT.md
```

Make editing content simple enough that I can add a project by editing one content file and adding images.

## 9. GitHub Pages deployment

Prepare the project for deployment through GitHub Actions - https://github.com/codeabider/portfolio.git.

Include

- Production build configuration
- GitHub Pages workflow
- Correct repository base path
- Instructions for enabling Pages
- Instructions for custom domains if desired
- Local preview instructions
- A checklist for checking public content before publishing

Prepare everything locally. Do not publish, push commits, or deploy anything externally without my explicit instruction.

## 10. Quality verification

Check the finished website thoroughly.

- Verify the production build.
- Verify navigation and project details.
- Check mobile and desktop layouts.
- Check keyboard navigation and accessibility.
- Check reduced-motion behavior.
- Verify images and links.
- Verify GitHub Pages base paths.
- Check that content is accurate against available sources.
- Check that private resume details and confidential project material are excluded.
- Review the design visually and refine weak areas.

If browser preview tools are available, inspect the actual rendered site at multiple screen sizes. Fix issues found during review.

## 11. Deliverables

Create the complete implementation autonomously, not just a proposal.

Provide

1. Working portfolio source
2. Polished responsive UI
3. Real project content derived from available material
4. Professional case study support
5. Editable content and asset system
6. GitHub Pages deployment workflow
7. README with setup and preview commands
8. Content guide explaining how to add projects and experience
9. Deployment guide
10. A short list of missing information or assets I should supply

If you cannot run commands in this environment, document the exact commands for me and clearly state which checks remain unverified.

## 12. Work style

First inspect the available files and propose a brief design direction. Then implement the site.

Make sensible design decisions independently. Prioritize visual quality, readability, accessibility, and authentic professional positioning.

The finished portfolio should feel like the work of a highly experienced frontend engineer who understands AI product integration and enjoys building sophisticated interfaces.

A visitor should understand what I do within 10 seconds, find compelling evidence within a minute, and easily contact me.

## 13. Execution efficiency and review boundaries

Work autonomously and keep implementation proportional to the task. Do not sacrifice delivery speed through unnecessary perfectionism.

### Review priorities

Classify findings into:

- **Critical:** Security vulnerabilities, data loss, broken application, or severe functional failures.
- **High:** Broken core functionality, significant accessibility barriers, major responsive defects, or failure of important acceptance criteria.
- **Medium:** Non-blocking usability, maintainability, or implementation issues.
- **Low:** Naming preferences, minor styling inconsistencies, formatting, subjective design preferences, and optional refinements.

### Remediation rules

- Fix all critical and high-severity findings.
- Fix medium findings when they materially affect the requested outcome and can be addressed without disproportionate changes.
- Record low-severity findings without blocking completion.
- Do not treat subjective preferences, alternative implementation choices, or stylistic suggestions as defects.
- Do not repeatedly revisit already resolved findings.
- Do not introduce unrelated refactoring or new requirements during review.
- Every review finding must identify a concrete problem, its impact, and a reproducible reason for requesting a change.

### Iteration limits

- Allow a maximum of TWO remediation cycles per implementation milestone.
- After each cycle, review only the outstanding findings and newly introduced regressions.
- Do not restart the entire review for minor changes.
- If critical or high-severity findings remain after two cycles, stop and report them with their impact and remaining work. Do not loop indefinitely.
- Never block delivery solely because the reviewer wants further subjective polish.

### Time and scope discipline

- Keep the implementation focused on the agreed acceptance criteria.
- Prioritize a complete, working portfolio over perfecting individual components.
- Avoid spending disproportionate time on minor naming, formatting, abstractions, or accessibility preferences that do not create actual barriers.
- Make reasonable decisions independently instead of repeatedly asking for approval.
- Preserve unfinished improvements as documented follow-up items.

### Completion

The task is complete when the agreed functionality is implemented, critical and high-severity defects are resolved, required verification has been performed, and project documentation reflects the actual state.

Report remaining non-blocking findings honestly. Do not claim that every possible improvement has been completed.
