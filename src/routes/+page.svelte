<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import SignalField from '$lib/components/SignalField.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import { profile, projects } from '$lib/content';
  import { withBase } from '$lib/paths';

  const featured = projects.filter((p) => p.featured);
</script>

<Seo title={`${profile.name} — ${profile.role}`} description={profile.positioning} path="/" />

<section class="hero">
  <SignalField />
  <div class="wrap hero-inner">
    <p class="eyebrow">01 — {profile.location}</p>
    <h1>{profile.name}</h1>
    <p class="role">{profile.headline}</p>
    <p class="lead">{profile.positioning}</p>
    <div class="ctas">
      <a class="btn btn-primary" href={withBase('/projects/')}>View selected work →</a>
      <a class="btn" href={withBase('/experience/')}>Experience &amp; case studies</a>
    </div>
    <div class="meta-strip" aria-label="At a glance">
      <span>Pune, India</span>
      <span>10+ years</span>
      <span>Frontend + applied AI</span>
      <span>Angular · Svelte · React</span>
    </div>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">02 — Selected work</p>
      <h2>Featured projects</h2>
      <p class="lead">Four projects that show the range: local AI systems, a pose-based coach, and tools people actually use daily.</p>
    </Reveal>
    <div class="grid">
      {#each featured as project}
        <Reveal><ProjectCard {project} /></Reveal>
      {/each}
    </div>
    <p class="more"><a class="btn" href={withBase('/projects/')}>Browse all {projects.length} projects →</a></p>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">03 — Engineering strengths</p>
      <h2>What I bring to a team</h2>
    </Reveal>
    <div class="strength-grid">
      {#each profile.strengths as strength}
        <Reveal>
          <article class="strength card">
            <h3>{strength.title}</h3>
            <p>{strength.body}</p>
          </article>
        </Reveal>
      {/each}
    </div>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">04 — Practical AI work</p>
      <h2>Local-first AI, built and measured</h2>
      <p class="lead">
        Not a researcher — an engineer who ships AI features that run privately on the user's machine and can be evaluated honestly.
      </p>
    </Reveal>
    <div class="ai-list">
      {#each profile.aiFocus as item, i}
        <Reveal>
          <article class="ai-row">
            <span class="ai-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {#if item.href}<a href={withBase(item.href)}>Read the project →</a>{/if}
            </div>
          </article>
        </Reveal>
      {/each}
    </div>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">05 — Professional highlights</p>
      <h2>A decade in BFS &amp; enterprise</h2>
    </Reveal>
    <ol class="timeline">
      {#each profile.highlights as highlight}
        <li>
          <Reveal>
            <article>
              <p class="t-company">{highlight.company}</p>
              <h3>{highlight.title}</h3>
              <p>{highlight.body}</p>
              <a href={withBase(highlight.href)}>Case study →</a>
            </article>
          </Reveal>
        </li>
      {/each}
    </ol>
    <p class="more"><a class="btn" href={withBase('/experience/')}>Full experience timeline →</a></p>
  </div>
</section>

<section class="block contact-band">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">06 — Contact</p>
      <h2>Let's talk about frontend — or local AI.</h2>
      <p class="lead">Open to conversations with engineering managers, staff engineers and teams building AI products.</p>
      <div class="ctas">
        <a class="btn btn-primary" href={withBase('/contact/')}>Get in touch →</a>
        <a class="btn" href={`mailto:${profile.email}`}>Email directly</a>
      </div>
    </Reveal>
  </div>
</section>

<style>
  .hero {
    position: relative;
    overflow: hidden;
    padding: calc(var(--space-6) + 2rem) 0 var(--space-6);
    border-bottom: 1px solid var(--border);
  }
  .hero-inner {
    position: relative;
  }
  .role {
    font-family: var(--font-mono);
    font-size: clamp(1rem, 2.5vw, 1.35rem);
    color: var(--accent);
    letter-spacing: 0.04em;
    margin: -0.5rem 0 1.2rem;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin: 1.8rem 0 2.2rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    margin-top: 2rem;
  }
  .grid > :global(.reveal) {
    display: flex;
  }
  .grid > :global(.reveal) > :global(.project-card) {
    flex: 1;
  }
  @media (max-width: 820px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
  .more {
    margin-top: 2rem;
  }
  .strength-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    margin-top: 2rem;
  }
  .strength {
    padding: 1.5rem;
    height: 100%;
  }
  .strength h3 {
    color: var(--accent);
  }
  @media (max-width: 820px) {
    .strength-grid {
      grid-template-columns: 1fr;
    }
  }
  .ai-list {
    margin-top: 2rem;
    border-top: 1px solid var(--border);
  }
  .ai-row {
    display: grid;
    grid-template-columns: 4rem 1fr;
    gap: 1.25rem;
    padding: 1.4rem 0;
    border-bottom: 1px solid var(--border);
  }
  .ai-index {
    font-family: var(--font-mono);
    color: var(--copper);
    padding-top: 0.35rem;
  }
  .ai-row a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .timeline {
    list-style: none;
    margin: 2rem 0 0;
    padding: 0;
  }
  .timeline li {
    border-left: 2px solid var(--border-strong);
    padding: 0 0 2rem 1.5rem;
    position: relative;
  }
  .timeline li::before {
    content: '';
    position: absolute;
    left: -7px;
    top: 0.45rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--accent);
  }
  .t-company {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--sage);
    margin-bottom: 0.3rem;
  }
  .timeline a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .contact-band {
    background: linear-gradient(180deg, var(--bg-2), var(--bg));
  }
</style>
