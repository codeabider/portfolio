<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import ArchitectureDiagram from '$lib/components/ArchitectureDiagram.svelte';
  import Lightbox from '$lib/components/Lightbox.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import { relatedProjects } from '$lib/content';
  import { renderMarkdown } from '$lib/markdown';
  import { withBase } from '$lib/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const project = $derived(data.project);
  let lightboxIndex: number | null = $state(null);

  // Client-side navigation between slugs reuses this component; reset
  // transient UI state so a stale lightbox index never leaks across pages.
  $effect(() => {
    void project.slug;
    lightboxIndex = null;
  });
  const related = $derived(relatedProjects(project));
  const bodyHtml = $derived(renderMarkdown(project.body));
</script>

<Seo title={`${project.title} — Harshdeep Bilaiya`} description={project.tagline} path={`/projects/${project.slug}/`} />

<div class="wrap">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href={withBase('/projects/')}>← All projects</a>
    <span aria-hidden="true"> / </span>
    <span aria-current="page">{project.title}</span>
  </nav>

  <header class="header">
    <p class="eyebrow">{project.categories.join(' · ')} · {project.timeframe}</p>
    <h1>{project.title}</h1>
    <p class="lead">{project.tagline}</p>
    <div class="badges">
      <span class="badge badge-accent">{project.kind}</span>
      <span class="badge">{project.status}</span>
      {#if project.role}<span class="badge">{project.role}</span>{/if}
    </div>
    <div class="actions">
      {#if project.demoUrl}
        <a class="btn btn-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a>
      {/if}
      {#if project.repoUrl}
        <a class="btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>
      {/if}
    </div>
    {#if !project.repoUrl && project.linksNote}
      <p class="links-note">{project.linksNote}</p>
    {/if}
  </header>

  <section class="gallery" aria-label="Project previews">
    {#if project.gallery.length}
      <button type="button" class="main-preview" onclick={() => (lightboxIndex = 0)} aria-label="Open preview gallery (image 1 of {project.gallery.length})">
        <img
          src={withBase(project.gallery[0].src)}
          srcset={project.gallery[0].srcSmall ? `${withBase(project.gallery[0].srcSmall)} ${project.gallery[0].srcSmallWidth ?? 720}w, ${withBase(project.gallery[0].src)} ${project.gallery[0].width}w` : undefined}
          sizes="(max-width: 720px) 100vw, 900px"
          width={project.gallery[0].width}
          height={project.gallery[0].height}
          alt={project.gallery[0].alt}
        />
        <span class={project.gallery[0].kind === "screenshot" ? "badge preview-badge badge-accent" : "badge preview-badge"}>
          {project.gallery[0].kind === 'screenshot' ? 'Screenshot' : 'Illustrative preview'}
        </span>
        <span class="zoom" aria-hidden="true">⤢ Enlarge</span>
      </button>
      {#if project.gallery.length > 1}
        <div class="thumbs">
          {#each project.gallery as item, i}
            <button type="button" class="thumb" onclick={() => (lightboxIndex = i)} aria-label={`View preview ${i + 1} (${item.kind})`}>

              <img src={withBase(item.src)} width={item.width} height={item.height} alt="" loading="lazy" />
            </button>
          {/each}
        </div>
      {/if}
      <p class="caption">{project.gallery[0].caption}</p>
    {/if}
  </section>

  <div class="content">
    <div class="main-col">
      <Reveal>
        <section aria-labelledby="overview-h">
          <h2 id="overview-h">Overview &amp; motivation</h2>
          <div class="prose">{@html bodyHtml}</div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="features-h">
          <h2 id="features-h">Main features</h2>
          <ul class="feature-list">
            {#each project.features as feature}<li>{feature}</li>{/each}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="arch-h">
          <h2 id="arch-h">Architecture</h2>
          <ArchitectureDiagram layers={project.architecture.layers} />
          <h3>Data flow</h3>
          <ol class="flow">
            {#each project.dataFlow as step, i}<li><span class="flow-num">{i + 1}</span><span>{step}</span></li>{/each}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="contribution-h">
          <h2 id="contribution-h">My contribution</h2>
          <ul class="feature-list">
            {#each project.contribution as item}<li>{item}</li>{/each}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="decisions-h">
          <h2 id="decisions-h">Technical decisions &amp; trade-offs</h2>
          {#each project.decisions as decision}
            <article class="decision">
              <h3>{decision.title}</h3>
              <p>{decision.body}</p>
              {#if decision.tradeoff}<p class="tradeoff"><strong>Trade-off:</strong> {decision.tradeoff}</p>{/if}
            </article>
          {/each}
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="challenges-h">
          <h2 id="challenges-h">Challenges &amp; lessons</h2>
          {#each project.challenges as challenge}
            <article class="decision">
              <h3>{challenge.title}</h3>
              <p>{challenge.body}</p>
            </article>
          {/each}
          <h3>Lessons learned</h3>
          <ul class="feature-list">
            {#each project.lessons as lesson}<li>{lesson}</li>{/each}
          </ul>
        </section>
      </Reveal>
    </div>

    <aside class="sidebar" aria-label="Project details">
      <div class="card side-card">
        <h2>Technologies</h2>
        {#each project.stack as group}
          <h3>{group.label}</h3>
          <ul>
            {#each group.items as item}<li>{item}</li>{/each}
          </ul>
        {/each}
      </div>
      <div class="card side-card">
        <h2>Links</h2>
        {#if project.demoUrl}
          <p><a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a></p>
        {/if}
        {#if project.repoUrl}
          <p><a href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a></p>
        {/if}
        {#if project.linksNote}<p class="links-note">{project.linksNote}</p>{/if}
        <p class="meta">Status: {project.status}</p>
        <p class="meta">Timeframe: {project.timeframe}</p>
      </div>
    </aside>
  </div>

  {#if related.length}
    <section class="related" aria-labelledby="related-h">
      <Reveal>
        <h2 id="related-h">Related projects</h2>
        <div class="grid">
          {#each related as rel}<ProjectCard project={rel} />{/each}
        </div>
      </Reveal>
    </section>
  {/if}
</div>

<Lightbox
  items={project.gallery}
  index={lightboxIndex}
  onClose={() => (lightboxIndex = null)}
  onNavigate={(i) => (lightboxIndex = i)}
/>

<style>
  .breadcrumb {
    padding-top: 2rem;
    font-size: 0.9rem;
    color: var(--sage);
  }
  .breadcrumb a {
    color: var(--accent);
    text-decoration: none;
  }
  .header {
    padding: 1.5rem 0 2.5rem;
    border-bottom: 1px solid var(--border);
  }
  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 1.2rem 0;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
  }
  .links-note {
    color: var(--copper);
    font-size: 0.95rem;
  }
  .gallery {
    padding: 2rem 0;
  }
  .main-preview {
    position: relative;
    display: block;
    width: 100%;
    padding: 0;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--bg-2);
    cursor: zoom-in;
  }
  .main-preview img {
    width: 100%;
    height: auto;
  }
  .preview-badge {
    position: absolute;
    left: 0.8rem;
    bottom: 0.8rem;
  }
  .zoom {
    position: absolute;
    right: 0.8rem;
    bottom: 0.8rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--ink);
    background: rgba(10, 14, 11, 0.7);
    border: 1px solid var(--border-strong);
    padding: 0.3rem 0.6rem;
    border-radius: 999px;
  }
  .thumbs {
    display: flex;
    gap: 0.7rem;
    margin-top: 0.8rem;
  }
  .thumb {
    padding: 0;
    border: 2px solid var(--border-strong);
    border-radius: var(--radius-sm);
    overflow: hidden;
    cursor: pointer;
    width: 120px;
    background: var(--bg-2);
  }
  .thumb img {
    width: 100%;
    height: 75px;
    object-fit: cover;
  }
  .caption {
    margin-top: 0.8rem;
    font-size: 0.9rem;
  }
  .content {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 300px;
    gap: 2.5rem;
    align-items: start;
  }
  @media (max-width: 900px) {
    .content {
      grid-template-columns: 1fr;
    }
  }
  .main-col section {
    padding-bottom: 2.5rem;
    margin-bottom: 2.5rem;
    border-bottom: 1px solid var(--border);
  }
  .feature-list {
    padding-left: 1.3rem;
    color: var(--ink-2);
  }
  .feature-list li {
    margin-bottom: 0.6rem;
  }
  .flow {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }
  .flow li {
    display: flex;
    gap: 0.9rem;
    align-items: baseline;
    color: var(--ink-2);
  }
  .flow-num {
    flex: none;
    font-family: var(--font-mono);
    color: var(--accent);
    border: 1px solid var(--border-strong);
    border-radius: 50%;
    width: 1.7rem;
    height: 1.7rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
  }
  .decision {
    margin-bottom: 1.4rem;
  }
  .tradeoff {
    color: var(--sage);
    font-size: 0.95rem;
  }
  .sidebar {
    position: sticky;
    top: calc(var(--header-h) + 1rem);
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }
  @media (max-width: 900px) {
    .sidebar {
      position: static;
    }
  }
  .side-card {
    padding: 1.4rem;
  }
  .side-card h2 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }
  .side-card h3 {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--sage);
    margin: 1rem 0 0.4rem;
  }
  .side-card ul {
    padding-left: 1.2rem;
    margin: 0;
    color: var(--ink-2);
    font-size: 0.95rem;
  }
  .side-card a {
    color: var(--accent);
  }
  .meta {
    font-size: 0.9rem;
    color: var(--sage);
  }
  .related {
    padding: 3rem 0 1rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    margin-top: 1.5rem;
  }
  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
