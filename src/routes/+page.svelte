<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import JourneyScene from '$lib/components/JourneyScene.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import AutoGallery from '$lib/components/AutoGallery.svelte';
  import Parallax from '$lib/components/Parallax.svelte';
  import { profile, projects } from '$lib/content';
  import { withBase } from '$lib/paths';

  // Frontend-forward first, then applied AI — the positioning, in order.
  const featuredOrder = ['workout-tracker', 'birthday-card', 'magical-companion', 'local-ai-observer'];
  const featured = featuredOrder
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p && p.featured));
  const featuredSlugs = new Set(featured.map((p) => p.slug));
  // AI section links only to work that is not already featured above.
  const aiFocus = profile.aiFocus.filter((item) => {
    if (!item.href) return true;
    const slug = item.href.replace(/^\/projects\//, '').replace(/\/$/, '');
    return !featuredSlugs.has(slug);
  });
</script>

<Seo title={`${profile.name} — ${profile.role}`} description={profile.positioning} path="/" />

<section class="hero grid-bg">
  <JourneyScene />
  <Parallax range={10}>
    <div class="glow hero-glow" aria-hidden="true"></div>
  </Parallax>
  <div class="wrap hero-inner">
    <p class="eyebrow">01 — {profile.location}</p>
    <h1>{profile.name}</h1>
    <p class="role">{profile.headline}</p>
    <p class="positioning-tag"><span class="tag-dot" aria-hidden="true"></span>Frontend-first, AI applied</p>
    <p class="lead">{profile.positioning}</p>
    <div class="ctas">
      <a class="btn btn-primary" href={withBase('/projects/')}>View selected work</a>
      <a class="btn" href={withBase('/experience/')}>Experience &amp; case studies</a>
    </div>
  </div>
</section>

<section class="block proof" aria-labelledby="proof-h">
  <div class="wrap proof-grid">
    <div class="proof-sticky">
      <Reveal stagger>
        <p class="eyebrow">02 — Professional highlights</p>
        <h2 id="proof-h">A decade in BFS &amp; enterprise</h2>
        <p class="lead">Enterprise frontend first — banking platforms, migrations, micro-frontends and accessibility work, then AI applied on top.</p>
        <p class="more"><a class="btn" href={withBase('/experience/')}>Full experience timeline</a></p>
      </Reveal>
      <Parallax range={14}>
        <div class="glow proof-glow" aria-hidden="true"></div>
      </Parallax>
    </div>
    <ol class="timeline">
      {#each profile.highlights as highlight}
        <li>
          <Reveal>
            <article>
              <p class="t-company">{highlight.company}</p>
              <h3>{highlight.title}</h3>
              <p>{highlight.body}</p>
              <a href={withBase(highlight.href)}>Case study</a>
            </article>
          </Reveal>
        </li>
      {/each}
    </ol>
  </div>
</section>

<section class="block" aria-labelledby="featured-h">
  <div class="wrap-wide">
    <Reveal stagger>
      <p class="eyebrow">03 — Selected work</p>
      <h2 id="featured-h">Featured projects</h2>
      <p class="lead">Two frontend-forward builds and two applied-AI systems — scroll the gallery, or let it drift.</p>
    </Reveal>
    <Reveal stagger>
      <AutoGallery label="Featured projects gallery">
        {#each featured as project}
          <div class="gallery-item"><ProjectCard {project} /></div>
        {/each}
      </AutoGallery>
      <p class="more wrap"><a class="btn" href={withBase('/projects/')}>Browse all {projects.length} projects</a></p>
    </Reveal>
  </div>
</section>

<section class="block" aria-labelledby="ai-h">
  <div class="wrap">
    <Reveal stagger>
      <p class="eyebrow">04 — AI, applied</p>
      <h2 id="ai-h">Local-first AI, built and measured</h2>
      <p class="lead">Not a researcher — an engineer who ships AI features that run privately on the user's machine and can be evaluated honestly. The builds not featured above:</p>
    </Reveal>
    <div class="ai-list">
      {#each aiFocus as item, i}
        <Reveal>
          <article class="ai-row">
            <span class="ai-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {#if item.href}<a href={withBase(item.href)}>Read the project</a>{/if}
            </div>
          </article>
        </Reveal>
      {/each}
    </div>
  </div>
</section>

<section class="block contact-band grid-bg" aria-labelledby="contact-h">
  <Parallax range={12}>
    <div class="glow band-glow" aria-hidden="true"></div>
  </Parallax>
  <div class="wrap">
    <Reveal stagger>
      <p class="eyebrow">05 — Contact</p>
      <h2 id="contact-h">Let's talk about frontend — or local AI.</h2>
      <p class="lead">Open to conversations with engineering managers, staff engineers and teams building AI products.</p>
      <div class="ctas">
        <a class="btn btn-primary" href={withBase('/contact/')}>Get in touch</a>
        <a class="btn" href={`mailto:${profile.email}`}>Email directly</a>
      </div>
    </Reveal>
  </div>
</section>

<style>
  .hero {
    position: relative;
    overflow: hidden;
    padding: calc(var(--space-4) + 1rem) 0 var(--space-5);
    border-bottom: 1px solid var(--border);
  }
  .hero-inner {
    position: relative;
  }
  .hero-glow {
    position: absolute;
    top: -140px;
    right: 6%;
    width: 380px;
    height: 380px;
    background: radial-gradient(circle, rgba(47, 230, 255, 0.5), transparent 65%);
    z-index: 0;
  }
  .role {
    font-family: var(--font-mono);
    font-size: clamp(1rem, 2.5vw, 1.35rem);
    color: var(--accent);
    letter-spacing: 0.04em;
    margin: -0.5rem 0 0.9rem;
  }
  .positioning-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-family: var(--font-mono);
    font-size: 0.875rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink);
    margin: 0 0 1.2rem;
  }
  .tag-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--accent-2);
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 1.8rem;
  }
  .proof-grid {
    display: grid;
    grid-template-columns: 380px minmax(0, 1fr);
    gap: 3.5rem;
    align-items: start;
  }
  .proof-sticky {
    position: sticky;
    top: calc(var(--header-h) + 2rem);
  }
  .proof-sticky .more {
    margin-top: 1.5rem;
  }
  .proof-glow {
    position: absolute;
    top: 60%;
    left: -120px;
    width: 320px;
    height: 320px;
    background: radial-gradient(circle, rgba(255, 79, 216, 0.4), transparent 65%);
    z-index: -1;
  }
  .timeline {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .timeline > li {
    border-left: 2px solid var(--border-strong);
    padding: 0 0 2rem 1.5rem;
    position: relative;
  }
  .timeline > li:last-child {
    padding-bottom: 0;
  }
  .timeline > li::before {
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
    font-size: 0.8125rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 0.3rem;
  }
  .timeline p {
    max-width: 64ch;
  }
  .timeline a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .timeline a:hover {
    text-decoration: underline;
  }
  .gallery-item {
    flex: 0 0 min(520px, 84vw);
    display: flex;
  }
  .gallery-item :global(.project-card) {
    flex: 1;
  }
  .more {
    margin-top: 2rem;
  }
  .ai-list {
    margin-top: 2rem;
    border-top: 1px solid var(--border);
  }
  .ai-row {
    display: grid;
    grid-template-columns: 4rem minmax(0, 1fr);
    gap: 1.25rem;
    padding: 1.4rem 0;
    border-bottom: 1px solid var(--border);
  }
  .ai-row p {
    max-width: 64ch;
  }
  .ai-index {
    font-family: var(--font-mono);
    color: var(--accent-2);
    padding-top: 0.35rem;
  }
  .ai-row a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .ai-row a:hover {
    text-decoration: underline;
  }
  .contact-band {
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, var(--bg-2), var(--bg));
  }
  .band-glow {
    position: absolute;
    bottom: -160px;
    right: 10%;
    width: 420px;
    height: 420px;
    background: radial-gradient(circle, rgba(47, 230, 255, 0.4), transparent 65%);
    z-index: 0;
  }
  @media (max-width: 900px) {
    .proof-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
    .proof-sticky {
      position: static;
    }
  }
  @media (max-width: 720px) {
    .hero {
      padding-top: calc(var(--space-3) + 0.5rem);
    }
    .ai-row {
      grid-template-columns: 2.5rem minmax(0, 1fr);
    }
  }
</style>
