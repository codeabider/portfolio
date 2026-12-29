<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import ArchitectureDiagram from '$lib/components/ArchitectureDiagram.svelte';
  import { renderMarkdown } from '$lib/markdown';
  import { withBase } from '$lib/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const study = $derived(data.study);
  const bodyHtml = $derived(renderMarkdown(study.body));
</script>

<Seo
  title={`${study.role} at ${study.company} — Case study`}
  description={study.summary}
  path={`/experience/${study.slug}/`}
/>

<div class="wrap">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href={withBase('/experience/')}>← Experience</a>
    <span aria-hidden="true"> / </span>
    <span aria-current="page">{study.company}</span>
  </nav>

  <header class="header">
    <p class="eyebrow">Case study</p>
    <h1>{study.role}</h1>
    <p class="company">{study.company}</p>
    {#if study.companyNote}<p class="company-note">{study.companyNote}</p>{/if}
    <p class="meta">{study.timeframe} · {study.location}</p>
    {#if study.needsReview}
      <p class="review-notice" role="note">
        <span class="badge badge-copper">Draft · review</span>
        Draft case study — pending owner review before publication.
      </p>
    {/if}
    <p class="lead">{study.summary}</p>
  </header>

  <div class="content">
    <div class="main-col">
      <Reveal>
        <div class="prose">{@html bodyHtml}</div>
      </Reveal>

      {#if study.architecture}
        <Reveal>
          <section aria-labelledby="arch-h">
            <h2 id="arch-h">Architecture (high level, original diagram)</h2>
            <ArchitectureDiagram layers={study.architecture.layers} />
          </section>
        </Reveal>
      {/if}

      {#if study.outcomes}
        <Reveal>
          <section aria-labelledby="outcomes-h">
            <h2 id="outcomes-h">Outcomes</h2>
            <ul class="feature-list">
              {#each study.outcomes as outcome}<li>{outcome}</li>{/each}
            </ul>
          </section>
        </Reveal>
      {/if}
    </div>

    <aside class="sidebar" aria-label="Role details">
      <div class="card side-card">
        <h2>At a glance</h2>
        <dl>
          <dt>Role</dt>
          <dd>{study.role}</dd>
          <dt>Timeframe</dt>
          <dd>{study.timeframe}</dd>
          <dt>Location</dt>
          <dd>{study.location}</dd>
        </dl>
      </div>
      <div class="card side-card">
        <h2>Technologies</h2>
        <div class="tags">
          {#each study.technologies as tech}<span class="tag">{tech}</span>{/each}
        </div>
      </div>
      <div class="card side-card">
        <h2>Highlights</h2>
        <ul class="highlights">
          {#each study.bullets as bullet}<li>{bullet}</li>{/each}
        </ul>
      </div>
    </aside>
  </div>
</div>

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
  .company {
    font-family: var(--font-display);
    font-size: 1.5rem;
    color: var(--ink);
    margin-bottom: 0.4rem;
  }
  .company-note {
    color: var(--sage);
    font-size: 0.95rem;
  }
  .meta {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--sage);
  }
  .review-notice {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    border: 1px dashed rgba(224, 138, 90, 0.6);
    border-radius: var(--radius-sm);
    padding: 0.7rem 1rem;
    color: var(--ink-2);
    font-size: 0.92rem;
  }
  .content {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 300px;
    gap: 2.5rem;
    padding: 2.5rem 0;
    align-items: start;
  }
  @media (max-width: 900px) {
    .content {
      grid-template-columns: 1fr;
    }
  }
  .feature-list {
    padding-left: 1.3rem;
    color: var(--ink-2);
  }
  .feature-list li {
    margin-bottom: 0.6rem;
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
  }
  dl {
    margin: 0;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.4rem 1rem;
    font-size: 0.95rem;
  }
  dt {
    color: var(--sage);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding-top: 0.2rem;
  }
  dd {
    margin: 0;
    color: var(--ink);
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .highlights {
    padding-left: 1.2rem;
    margin: 0;
    color: var(--ink-2);
    font-size: 0.95rem;
  }
  .highlights li {
    margin-bottom: 0.6rem;
  }
</style>
