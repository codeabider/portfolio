<script lang="ts">
  import type { Project } from '$lib/types';
  import { withBase } from '$lib/paths';

  let { project, level = 3 }: { project: Project; level?: 2 | 3 } = $props();
  const preview = $derived(project.gallery[0]);
  const visibleTags = $derived(project.tags.slice(0, 3));
  const extra = $derived(project.tags.length - visibleTags.length);
  const hasPublicLink = $derived(Boolean(project.repoUrl || project.demoUrl));
  const href = $derived(withBase(`/projects/${project.slug}/`));
</script>

<article class="card project-card">
  <div class="preview">
    {#if preview}
      <img
        src={withBase(preview.src)}
        srcset={preview.srcSmall ? `${withBase(preview.srcSmall)} ${preview.srcSmallWidth ?? 720}w, ${withBase(preview.src)} ${preview.width}w` : undefined}
        sizes="(max-width: 720px) 100vw, 480px"
        width={preview.width}
        height={preview.height}
        alt={preview.alt}
        loading="lazy"
        decoding="async"
      />
    {/if}
  </div>
  <div class="body">
    <div class="meta-strip card-meta">
      <span>{project.categories.join(' · ')}</span>
      <span>{project.timeframe}</span>
    </div>
    {#if level === 2}
      <h2 class="card-title"><a class="title-link" href={href}>{project.title}</a></h2>
    {:else}
      <h3 class="card-title"><a class="title-link" href={href}>{project.title}</a></h3>
    {/if}
    <p class="desc">{project.description}</p>
    <div class="tags" aria-label="Technologies">
      {#each visibleTags as tag}<span class="tag">{tag}</span>{/each}
      {#if extra > 0}<span class="tag">+{extra}</span>{/if}
    </div>
    <div class="status-strip">
      <span class="status">{project.status}</span>
      {#if preview?.kind === 'screenshot'}<span class="badge badge-accent">Screenshot</span>{/if}
      {#if !hasPublicLink}<span class="badge">Local-only · no public repo</span>{/if}
    </div>
    <div class="links">
      <span class="affordance" aria-hidden="true">View project →</span>
      {#if project.demoUrl}
        <a class="text-link" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a>
      {/if}
      {#if project.repoUrl}
        <a class="text-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      {/if}
    </div>
  </div>
</article>

<style>
  .project-card {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  .preview {
    position: relative;
    display: block;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: var(--bg-2);
    flex: none;
  }
  .preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--dur-2) var(--ease-out);
  }
  .project-card:hover .preview img {
    transform: scale(1.03);
  }
  .project-card:hover .card-title a {
    color: var(--accent);
  }
  /* One stretched link to the project; demo/repo links stay above it. */
  .title-link::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
  .title-link:focus-visible {
    outline: none;
    box-shadow: none;
  }
  /* The card clips its children, so draw the ring on the card itself. */
  .project-card:has(.title-link:focus-visible) {
    border-color: var(--accent);
    box-shadow:
      0 0 0 3px rgba(47, 230, 255, 0.32),
      var(--shadow);
  }
  .body {
    padding: 1.25rem 1.35rem 1.4rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .card-meta {
    font-size: 0.8125rem;
    margin-bottom: 0.75rem;
  }
  .card-title {
    font-size: 1.35rem;
    line-height: 1.15;
    letter-spacing: -0.02em;
    margin-bottom: 0.5rem;
  }
  .card-title a {
    text-decoration: none;
  }
  .desc {
    font-size: 0.98rem;
    margin-bottom: 1rem;
    max-width: var(--measure);
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 1rem;
  }
  .status-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.6rem;
    margin-bottom: 1rem;
    font-size: 0.9rem;
    color: var(--ink-2);
  }
  .status {
    font-weight: 500;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.1rem;
    border-top: 1px solid var(--border);
    padding-top: 0.9rem;
    margin-top: auto;
    position: relative;
    z-index: 2;
    /* Let clicks on the affordance fall through to the stretched title link. */
    pointer-events: none;
  }
  .links a {
    pointer-events: auto;
  }
  .affordance {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--accent);
  }
  .text-link {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--ink);
    text-decoration: none;
  }
  .text-link:hover {
    color: var(--accent);
  }
</style>
