<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import JourneyScene from '$lib/components/JourneyScene.svelte';

  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import PortfolioAssistant from '$lib/components/PortfolioAssistant.svelte';

  import { caseStudies, profile, projects } from '$lib/content';
  import { withBase } from '$lib/paths';

  // Frontend-forward first, then applied AI: the positioning, in order.
  const featuredOrder = [
    'workout-tracker',
    'birthday-card',
    'magical-companion',
    'local-ai-observer'
  ];
  const featured = featuredOrder
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p && p.featured));
  // AI projects are browsed on /projects; keep the home section as a pointer.

  // Featured work renders as a normal grid; no scroll-driven pinning.
</script>

<Seo title={`${profile.name} | ${profile.role}`} description={profile.positioning} path="/" />

<JourneyScene />

<div class="journey">
  <!-- 01: Journey begins -->
  <section class="hero" aria-labelledby="hero-h">
    <div class="col">
      <p class="eyebrow">01 · {profile.location}</p>
      <h1 id="hero-h">{profile.name}</h1>
      <p class="role">{profile.role}</p>
      <p class="positioning-tag">
        <span class="tag-dot" aria-hidden="true"></span>Frontend-first, AI applied
      </p>
      <p class="lead">{profile.positioning}</p>
      {#if profile.proof?.length}
        <ul class="proof" aria-label="Key results">
          {#each profile.proof as item}
            <li>{item}</li>
          {/each}
        </ul>
      {/if}
      <div class="ctas">
        <a class="btn btn-primary" href={withBase('/projects/')}>View selected work</a>
        <a class="btn" href={withBase('/experience/')}>Experience &amp; case studies</a>
        {#if profile.resumeUrl}
          <a class="btn" href={withBase(profile.resumeUrl)} download>Download resume (PDF)</a>
        {/if}
      </div>
      <p class="cue" aria-hidden="true">
        <span class="cue-track"><span class="cue-dot"></span></span>
        <span>Scroll, the journey begins</span>
      </p>
    </div>
  </section>

  <!-- 02: Work -->
  <section class="work" aria-labelledby="featured-h">
    <div class="col">
      <div class="sec-head">
        <p class="eyebrow">02 · Work</p>
        <h2 id="featured-h">Selected work</h2>
        <p class="lead">
          Frontend-forward builds and applied-AI systems. Local-only projects say so honestly.
        </p>
      </div>
    </div>
    <div class="col">
      <div class="work-grid">
        {#each featured as project (project.slug)}
          <ProjectCard {project} />
        {/each}
      </div>
    </div>
    <div class="col">
      <p class="more work-more">
        <a class="btn" href={withBase('/projects/')}>Browse all {projects.length} projects</a>
        <a class="btn" href={withBase('/projects/?category=AI+Agents')}>AI Agents</a>
        <a class="btn" href={withBase('/projects/?category=RAG')}>RAG</a>
      </p>
    </div>
  </section>

  <!-- 03: Experience -->
  <section class="xp" aria-labelledby="proof-h">
    <div class="col sec-head">
      <p class="eyebrow">03 · Experience</p>
      <h2 id="proof-h">A decade in BFS &amp; enterprise</h2>
      <p class="lead">
        Four roles, from Cognizant to UBS: accessibility at scale, micro-frontends, Angular
        migrations, and knowledge-graph UIs.
      </p>
      <p>
        <a class="btn" href={withBase('/experience/')}>Read all {caseStudies.length} case studies →</a>
      </p>
    </div>
  </section>

  <!-- 04: Skills -->
  <section class="preview" aria-labelledby="skills-preview-h">
    <div class="col sec-head">
      <p class="eyebrow">04 · Skills</p>
      <h2 id="skills-preview-h">The skill trail</h2>
      <p class="lead">
        Twelve resume skills across four roles, charted with ranks and years.
      </p>
      <p>
        <a class="btn" href={withBase('/skills/')}>Open the skill trail →</a>
      </p>
    </div>
  </section>

  <!-- 05: Writing -->
  <section class="preview" aria-labelledby="writing-preview-h">
    <div class="col sec-head">
      <p class="eyebrow">05 · Writing</p>
      <h2 id="writing-preview-h">Writing &amp; talks</h2>
      <p class="lead">
        {profile.writing.length} articles and {profile.talks.length} talk on frontend architecture,
        Svelte, React and AI.
      </p>
      <ul class="preview-list">
        {#each profile.writing.slice(0, 3) as item}
          <li>
            {#if item.href}
              <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title} ↗</a>
            {:else}
              {item.title}
            {/if}
          </li>
        {/each}
      </ul>
      <p>
        <a class="btn" href={withBase('/writing/')}>All writing and talks →</a>
      </p>
    </div>
  </section>

  <!-- 06: About -->
  <section class="preview" aria-labelledby="about-preview-h">
    <div class="col sec-head">
      <p class="eyebrow">06 · About</p>
      <h2 id="about-preview-h">About</h2>
      <p class="lead">{profile.summary}</p>
      <p>
        <a class="btn" href={withBase('/about/')}>Read about me →</a>
      </p>
    </div>
  </section>

  <!-- 07: Resume -->
  <section class="preview" aria-labelledby="resume-preview-h">
    <div class="col sec-head">
      <p class="eyebrow">07 · Resume</p>
      <h2 id="resume-preview-h">Resume</h2>
      <p class="lead">
        PDF download and links to experience, skills, writing and contact.
      </p>
      <p>
        {#if profile.resumeUrl}
          <a class="btn btn-primary" href={withBase(profile.resumeUrl)} download>Download resume (PDF)</a>
        {/if}
        <a class="btn" href={withBase('/resume/')}>Open resume hub →</a>
      </p>
    </div>
  </section>

  <!-- 08: Contact -->
  <section class="contact-band" aria-labelledby="contact-h">
    <div class="col">
      <div class="contact-panel">
        <p class="eyebrow">08 · Contact</p>
        <h2 id="contact-h">Let's talk about frontend, or local AI.</h2>
        <p class="lead">
          Open to conversations with engineering managers, staff engineers and teams building AI
          products.
        </p>
        <div class="ctas">
          <a class="btn btn-primary" href={withBase('/contact/')}>Get in touch</a>
          <a class="btn" href={`mailto:${profile.email}`}>Email directly</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Utility: portfolio search -->
  <section class="assistant-band">
    <div class="col">
      <PortfolioAssistant />
    </div>
  </section>
</div>

<style>
  .journey {
    --home-gutter: max(1.25rem, calc((100vw - 1120px) / 2));
    --home-right: clamp(1.25rem, 4vw, 4rem);
    position: relative;
    z-index: 1;
  }
  /* Paper wash under the text column: keeps copy legible while the scene
     feathers in over the last third of the column ("overlapping a bit"). */
  .journey::before {
    content: '';
    position: fixed;
    inset: 0 auto 0 0;
    width: 66vw;
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      var(--bg) 0%,
      var(--bg) 56%,
      color-mix(in srgb, var(--bg) 70%, transparent) 78%,
      transparent 94%
    );
  }
  .col {
    width: min(66vw, 100%);
    padding-left: var(--home-gutter);
    padding-right: var(--home-right);
  }
  .sec-head {
    padding-bottom: clamp(1.5rem, 4vh, 2.4rem);
  }
  .sec-head .lead {
    max-width: 52ch;
  }
  .sec-head h2 {
    max-width: 16ch;
  }
  .more {
    margin: 1.7rem 0 0;
  }
  .preview {
    padding-top: clamp(2rem, 6vh, 4rem);
  }
  .preview-list {
    list-style: none;
    padding: 0;
    margin: 1rem 0 1.25rem;
    display: grid;
    gap: 0.5rem;
  }
  .preview-list a {
    color: var(--accent);
    text-decoration: none;
  }
  .preview-list a:hover {
    text-decoration: underline;
  }
  .assistant-band {
    padding: clamp(2rem, 6vh, 4rem) 0;
  }
  .proof {
    list-style: none;
    margin: 1.25rem 0 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .proof li {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.04em;
    color: var(--ink);
    background: color-mix(in srgb, var(--surface) 82%, transparent);
    border: 1px solid var(--border);
    border-radius: 999px;
    padding: 0.35rem 0.7rem;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 1.9rem;
  }

  /* 01: Hero */
  .hero {
    min-height: calc(100svh - var(--header-h));
    display: flex;
    align-items: center;
    padding: 2rem 0 4.5rem;
    position: relative;
  }
  .hero h1 {
    font-size: clamp(2.7rem, 5.2vw, 4.5rem);
    margin-bottom: 0.9rem;
  }
  .role {
    font-family: var(--font-mono);
    font-size: clamp(0.95rem, 1.5vw, 1.15rem);
    letter-spacing: 0.05em;
    color: var(--accent);
    margin: -0.1rem 0 1.1rem;
  }
  .positioning-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink);
    margin: 0 0 1.3rem;
  }
  .tag-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--coral-pop);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--coral-pop) 24%, transparent);
  }
  .hero .lead {
    max-width: 50ch;
  }
  .cue {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    margin: 2.4rem 0 0;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .cue-track {
    position: relative;
    width: 2px;
    height: 34px;
    border-radius: 2px;
    background: var(--border-strong);
    overflow: hidden;
    flex: none;
  }
  .cue-dot {
    position: absolute;
    left: 0;
    top: 0;
    width: 2px;
    height: 13px;
    border-radius: 2px;
    background: var(--coral-pop);
    animation: cue-fall 2.2s var(--ease-out) infinite;
  }
  @keyframes cue-fall {
    0% {
      transform: translateY(-14px);
      opacity: 0;
    }
    30% {
      opacity: 1;
    }
    100% {
      transform: translateY(36px);
      opacity: 0;
    }
  }

  /* 02: Experience stack */
  .xp {
    padding-top: clamp(2rem, 6vh, 4rem);
  }
  /* 03: Featured work */
  .work {
    padding-top: clamp(3.5rem, 9vh, 6rem);
  }
  .work-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;
    align-items: stretch;
  }
  .work-more {
    margin-top: 0.5rem;
  }
  .work-grid > :global(.project-card) {
    height: 100%;
  }
  .work-grid :global(.project-card .body) {
    padding: 1rem 1.1rem 1.2rem;
  }
  .work-grid :global(.project-card .card-title) {
    font-size: 1.25rem;
  }
  .work-grid :global(.project-card .desc) {
    font-size: 0.93rem;
  }

  /* 05: Contact */
  .contact-band {
    padding: clamp(3.5rem, 9vh, 6rem) 0 clamp(2rem, 5vh, 3rem);
  }
  .contact-panel {
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: clamp(1.6rem, 3vw, 2.8rem);
    background: var(--surface);
    background-image: linear-gradient(
      135deg,
      color-mix(in srgb, var(--pastel-peach) 34%, var(--surface)),
      color-mix(in srgb, var(--pastel-lilac) 30%, var(--surface))
    );
    box-shadow: var(--shadow);
  }
  .contact-panel h2 {
    font-size: clamp(1.9rem, 3.2vw, 2.8rem);
    max-width: 18ch;
  }
  .contact-panel .lead {
    max-width: 50ch;
  }
  .contact-panel .eyebrow {
    color: var(--ink);
  }

  @media (max-width: 900px) {
    .journey::before {
      display: none;
    }
    .col {
      width: 100%;
      padding-left: 15vw;
      padding-right: 15vw;
    }
    .work .col {
      padding-left: 7vw;
      padding-right: 7vw;
    }
    .hero {
      min-height: calc(100svh - var(--header-h));
      display: block;
      padding: 34svh 0 3rem;
    }
    /* Paper plates keep copy legible over the fixed scene on phones. */
    .xp > .sec-head.col {
      width: 84vw;
      margin-inline: 8vw;
      padding: 1.4rem 1.35rem 1.3rem;
      background: color-mix(in srgb, var(--bg) 90%, transparent);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
    }
    .work .sec-head {
      padding: 1.3rem 1.25rem 1.2rem;
      background: color-mix(in srgb, var(--bg) 90%, transparent);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      margin-bottom: 1.1rem;
    }
    .hero h1 {
      font-size: clamp(2.25rem, 10.5vw, 3.2rem);
    }
    .role {
      font-size: 0.875rem;
      letter-spacing: 0.04em;
    }
    .positioning-tag {
      font-size: 0.7rem;
      letter-spacing: 0.1em;
    }
    .hero .lead {
      font-size: 1rem;
      line-height: 1.58;
    }
    .ctas {
      gap: 0.6rem;
      margin-top: 1.5rem;
    }
    .ctas .btn {
      min-height: 2.75rem;
      padding: 0.55rem 1.1rem;
      font-size: 0.9rem;
    }
    .cue {
      margin-top: 1.8rem;
      font-size: 0.72rem;
      letter-spacing: 0.1em;
    }
    .sec-head h2 {
      max-width: none;
    }
    /* Two compact cards side by side so a whole row fits one phone viewport. */
    .work-grid {
      gap: 0.6rem;
    }
    .work-grid :global(.project-card .body) {
      padding: 0.7rem 0.65rem 0.8rem;
    }
    .work-grid :global(.project-card .card-meta) {
      font-size: 0.68rem;
      gap: 0.15rem 0.45rem;
      margin-bottom: 0.45rem;
    }
    .work-grid :global(.project-card .card-title) {
      font-size: 1.02rem;
      line-height: 1.12;
      margin-bottom: 0.4rem;
    }
    .work-grid :global(.project-card .desc) {
      font-size: 0.8rem;
      line-height: 1.45;
      margin-bottom: 0.6rem;
    }
    .work-grid :global(.project-card .tags) {
      gap: 0.25rem;
      margin-bottom: 0.55rem;
    }
    .work-grid :global(.project-card .tag) {
      font-size: 0.7rem;
      padding: 0.18rem 0.42rem;
    }
    .work-grid :global(.project-card .status-strip) {
      font-size: 0.72rem;
      gap: 0.3rem 0.4rem;
      margin-bottom: 0.55rem;
    }
    .work-grid :global(.project-card .badge) {
      font-size: 0.7rem;
      letter-spacing: 0.03em;
      line-height: 1.35;
      padding: 0.22rem 0.45rem;
      white-space: normal;
      max-width: 100%;
    }
    .work-grid :global(.project-card .links) {
      gap: 0.35rem 0.6rem;
      padding-top: 0.6rem;
    }
    .work-grid :global(.project-card .links a),
    .work-grid :global(.project-card .affordance) {
      font-size: 0.76rem;
    }
    .contact-panel {
      padding: 1.4rem 1.25rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cue-dot {
      animation: none;
    }
  }
</style>
