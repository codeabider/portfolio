<script lang="ts">
  import type { Project } from '$lib/types';
  import { withBase } from '$lib/paths';

  let { project }: { project: Project } = $props();
  const preview = $derived(project.gallery[0]);
  const visibleTags = $derived(project.tags.slice(0, 3));
  const extra = $derived(project.tags.length - visibleTags.length);
</script>

<article class="card project-card">
  <a class="preview" href={withBase(`/projects/${project.slug}/`)} aria-label={`View ${project.title}`}>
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
      <span class={preview.kind === "screenshot" ? "badge preview-badge badge-accent" : "badge preview-badge"}>
        {preview.kind === 'screenshot' ? 'Screenshot' : 'Illustrative preview'}
      </span>
    {/if}
    <span class="kind-badge badge">{project.kind}</span>
  </a>
  <div class="body">
    <p class="meta">
      <span>{project.categories.join(' · ')}</span><span class="dot">·</span><span>{project.timeframe}</span>
    </p>
    <h3><a href={withBase(`/projects/${project.slug}/`)}>{project.title}</a></h3>
    <p class="desc">{project.description}</p>
    <div class="tags" aria-label="Technologies">
      {#each visibleTags as tag}<span class="tag">{tag}</span>{/each}
      {#if extra > 0}<span class="tag">+{extra}</span>{/if}
    </div>
    <div class="links">
      <a class="text-link" href={withBase(`/projects/${project.slug}/`)}>View project →</a>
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
  .preview {
    position: relative;
    display: block;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: var(--bg-2);
  }
  .preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  .project-card:hover .preview img {
    transform: scale(1.03);
  }
  .preview-badge {
    position: absolute;
    left: 0.7rem;
    bottom: 0.7rem;
  }
  .kind-badge {
    position: absolute;
    top: 0.7rem;
    left: 0.7rem;
  }
  .body {
    padding: 1.25rem 1.35rem 1.4rem;
  }
  .meta {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--sage-dim);
    margin-bottom: 0.6rem;
  }
  .dot {
    margin: 0 0.4rem;
    color: var(--accent);
  }
  h3 {
    margin-bottom: 0.5rem;
  }
  h3 a {
    text-decoration: none;
  }
  h3 a:hover {
    color: var(--accent);
  }
  .desc {
    font-size: 0.98rem;
    margin-bottom: 1rem;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 1rem;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 1.1rem;
    border-top: 1px solid var(--border);
    padding-top: 0.9rem;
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
