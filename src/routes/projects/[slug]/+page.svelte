<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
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
  let prefersReducedMotion = $state(false);
  $effect(() => {
    if (typeof window !== 'undefined') {
      prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  });

  // Client-side navigation between slugs reuses this component; reset
  // transient UI state so a stale lightbox index never leaks across pages.
  $effect(() => {
    void project.slug;
    lightboxIndex = null;
  });
  const related = $derived(relatedProjects(project));
  const preview = $derived(project.gallery[0]);
  const bodyHtml = $derived(renderMarkdown(project.body));
</script>

<Seo title={`${project.title} | Harshdeep Bilaiya`} description={project.tagline} path={`/projects/${project.slug}/`} />

<Breadcrumbs backHref={withBase('/projects/')} backLabel="← All projects" current={project.title} />

<div class="wrap">
  <header class="header">
    <p class="eyebrow">{project.categories.join(' · ')} · {project.timeframe}</p>
    <h1>{project.title}</h1>
    <p class="lead">{project.tagline}</p>
    <div class="badges">
      <span class="badge">{project.kind}</span>
      {#if project.status.startsWith('Live')}
        <span class="badge badge-accent">{project.status}</span>
      {:else}
        <span class="badge">{project.status}</span>
      {/if}
      {#if project.role}<span class="badge">{project.role}</span>{/if}
    </div>
  </header>

  <section class="gallery" aria-label="Project previews">
    {#if preview}
      <figure class="preview-figure">
        <button
          type="button"
          class="main-preview"
          onclick={() => (lightboxIndex = 0)}
          aria-label={project.gallery.length > 1
            ? `Open preview gallery (image 1 of ${project.gallery.length})`
            : `Enlarge preview: ${preview.alt}`}
        >
          {#if project.previewVideo && !prefersReducedMotion}
            <video
              class="preview-video"
              autoplay
              muted
              loop
              playsinline
              preload="metadata"
              poster={withBase(preview.src)}
              width={preview.width}
              height={preview.height}
              aria-label={preview.alt}
            >
              <source src={withBase(`/videos/projects/${project.slug}.webm`)} type="video/webm" />
              <source src={withBase(`/videos/projects/${project.slug}.mp4`)} type="video/mp4" />
            </video>
          {:else}
            <img
              src={withBase(preview.src)}
              srcset={preview.srcSmall ? `${withBase(preview.srcSmall)} ${preview.srcSmallWidth ?? 720}w, ${withBase(preview.src)} ${preview.width}w` : undefined}
              sizes="(max-width: 720px) 100vw, 900px"
              width={preview.width}
              height={preview.height}
              alt={preview.alt}
              loading="lazy"
              decoding="async"
            />
          {/if}
          <span class="zoom" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
            Enlarge
          </span>
        </button>
        {#if project.gallery.length > 1}
          <div class="thumbs">
            {#each project.gallery as item, i}
              <button
                type="button"
                class="thumb"
                onclick={() => (lightboxIndex = i)}
                aria-label={`View preview ${i + 1} (${item.kind === 'screenshot' ? 'screenshot' : 'illustrative preview'})`}
              >
                <img src={withBase(item.src)} width={item.width} height={item.height} alt="" loading="lazy" />
              </button>
            {/each}
          </div>
        {/if}
        <figcaption class="caption">{preview.caption}</figcaption>
      </figure>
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

      {#if project.evaluation?.length}
        <Reveal>
          <section aria-labelledby="evaluation-h">
            <h2 id="evaluation-h">Evaluation &amp; results</h2>
            <dl class="eval-list">
              {#each project.evaluation as metric}
                <div class="eval-item">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}{#if metric.note} <span class="eval-note">({metric.note})</span>{/if}</dd>
                </div>
              {/each}
            </dl>
          </section>
        </Reveal>
      {/if}

      {#if project.runInstructions?.length}
        <Reveal>
          <section aria-labelledby="run-h">
            <h2 id="run-h">Run locally</h2>
            <pre class="run-block"><code>{project.runInstructions.join('\n')}</code></pre>
          </section>
        </Reveal>
      {/if}

      <Reveal>
        <section aria-labelledby="arch-h">
          <h2 id="arch-h">Architecture</h2>
          <ArchitectureDiagram layers={project.architecture.layers} />
          <h3 class="subhead">Data flow</h3>
          <ol class="flow">
            {#each project.dataFlow as step, i}<li><span class="flow-num" aria-hidden="true">{i + 1}</span><span>{step}</span></li>{/each}
          </ol>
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
          <h3 class="subhead">Lessons learned</h3>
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
      {#if project.disclaimer}
        <div class="card side-card">
          <h2>Scope note</h2>
          <p class="links-note">{project.disclaimer}</p>
        </div>
      {/if}
      <div class="card side-card">
        <h2>Links</h2>
        {#if project.demoUrl}
          <p><a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a></p>
        {/if}
        {#if project.repoUrl}
          <p><a href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a></p>
        {/if}
        {#if project.linksNote}<p class="links-note">{project.linksNote}</p>{/if}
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
  videoSrc={project.previewVideo && !prefersReducedMotion ? withBase(`/videos/projects/${project.slug}.mp4`) : null}
/>

<style>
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
  .links-note {
    margin: 1.1rem 0 0;
    color: var(--muted);
    font-size: 0.95rem;
    max-width: var(--measure);
  }
  .eval-list {
    display: grid;
    gap: 0.75rem;
    margin: 0;
  }
  .eval-item {
    display: grid;
    grid-template-columns: minmax(8rem, 1fr) 2fr;
    gap: 0.75rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--border);
  }
  .eval-item dt {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--accent);
  }
  .eval-item dd {
    margin: 0;
  }
  .eval-note {
    color: var(--muted);
    font-size: 0.9rem;
  }
  .run-block {
    background: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1rem 1.25rem;
    overflow-x: auto;
    font-family: var(--font-mono);
    font-size: 0.85rem;
  }
  .gallery {
    padding: 2rem 0 2.5rem;
  }
  .preview-figure {
    margin: 0;
  }
  .main-preview {
    position: relative;
    display: block;
    width: 100%;
    padding: 0;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    overflow: hidden;
    background: #000;
    cursor: zoom-in;
    transition:
      border-color var(--dur-2) var(--ease-out),
      box-shadow var(--dur-2) var(--ease-out);
  }
  .main-preview:hover {
    border-color: var(--accent);
    box-shadow: var(--shadow-lift);
  }
  .main-preview:focus-visible {
    border-radius: var(--radius);
  }
  .main-preview img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform var(--dur-3) var(--ease-out);
  }
  .main-preview .preview-video {
    display: block;
    width: 100%;
    height: auto;
    max-height: min(82vh, calc(100dvh - 10rem));
    object-fit: contain;
    background: #000;
  }
  .main-preview:hover img {
    transform: scale(1.015);
  }
  .zoom {
    position: absolute;
    right: 0.9rem;
    bottom: 0.9rem;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--overlay-ink);
    background: var(--overlay-bg);
    backdrop-filter: blur(8px);
    border: 1px solid var(--border-strong);
    padding: 0.4rem 0.7rem;
    border-radius: 999px;
    pointer-events: none;
  }
  .main-preview:hover .zoom {
    border-color: var(--overlay-ink);
    color: var(--overlay-ink);
  }
  .thumbs {
    display: flex;
    flex-wrap: wrap;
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
  .thumb:hover {
    border-color: var(--accent);
  }
  .thumb img {
    width: 100%;
    height: 75px;
    object-fit: cover;
  }
  .caption {
    margin: 0.9rem 0 0;
    font-size: 0.9rem;
    color: var(--ink-2);
    max-width: var(--measure);
    text-wrap: balance;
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
  .main-col section:last-child {
    border-bottom: none;
  }
  .main-col h2 {
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    letter-spacing: -0.025em;
    margin-bottom: 1.25rem;
  }
  .main-col h3 {
    font-size: 1.2rem;
    letter-spacing: -0.015em;
    margin: 1.75rem 0 0.6rem;
  }
  .main-col .subhead {
    margin-top: 1.75rem;
  }
  .feature-list {
    padding-left: 1.25rem;
    color: var(--ink-2);
    max-width: var(--measure);
  }
  .feature-list li {
    margin-bottom: 0.55rem;
  }
  .feature-list li::marker {
    color: var(--accent);
  }
  .flow {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    max-width: var(--measure);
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
    width: 1.8rem;
    height: 1.8rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8125rem;
  }
  .decision {
    margin-bottom: 1.6rem;
    max-width: var(--measure);
  }
  .decision h3 {
    margin-top: 1.4rem;
  }
  .decision p {
    margin-bottom: 0.6rem;
  }
  .tradeoff {
    color: var(--muted);
    font-size: 0.95rem;
  }
  .tradeoff strong {
    color: var(--ink);
  }
  .sidebar {
    position: sticky;
    /* Sit below both the site header and the fixed breadcrumb bar. */
    top: calc(var(--header-h) + var(--crumb-h) + 1rem);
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
    letter-spacing: -0.02em;
    margin-bottom: 1rem;
  }
  .side-card h3 {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin: 1rem 0 0.4rem;
  }
  .side-card ul {
    padding-left: 1.2rem;
    margin: 0;
    color: var(--ink-2);
    font-size: 0.95rem;
  }
  .side-card li::marker {
    color: var(--accent);
  }
  .side-card a {
    color: var(--accent);
  }
  .side-card .links-note {
    margin: 0 0 0.8rem;
    font-size: 0.9rem;
  }
  .related {
    padding: 3rem 0 1rem;
  }
  .related h2 {
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    letter-spacing: -0.025em;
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
