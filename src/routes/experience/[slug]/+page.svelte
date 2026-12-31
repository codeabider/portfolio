<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import RevealProse from '$lib/components/RevealProse.svelte';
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
        <span class="badge badge-warn">Draft · review</span>
        <span>Draft case study — pending owner review before publication.</span>
      </p>
    {/if}
    <p class="lead">{study.summary}</p>
  </header>

  <div class="content">
    <div class="main-col">
      <RevealProse html={bodyHtml} />

      {#if study.architecture}
        <Reveal>
          <section class="architecture" aria-labelledby="arch-h">
            <h2 id="arch-h">Architecture (high level, original diagram)</h2>
            <ArchitectureDiagram layers={study.architecture.layers} />
          </section>
        </Reveal>
      {/if}
    </div>

    <aside class="sidebar" aria-label="Role details">
      <div class="card side-card">
        <h2>Technologies</h2>
        <div class="tags">
          {#each study.technologies as tech}<span class="tag">{tech}</span>{/each}
        </div>
      </div>
    </aside>
  </div>
</div>

<style>
  .breadcrumb {
    padding-top: 2rem;
    font-size: 0.9rem;
    color: var(--muted);
  }
  .breadcrumb a {
    color: var(--accent);
    text-decoration: none;
  }
  .breadcrumb a:hover {
    text-decoration: underline;
  }
  .header {
    padding: 1.5rem 0 2.5rem;
    border-bottom: 1px solid var(--border);
  }
  .company {
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: var(--ink);
    margin-bottom: 0.4rem;
  }
  .company-note {
    color: var(--muted);
    font-size: 0.95rem;
    margin-bottom: 0.4rem;
    max-width: var(--measure);
  }
  .meta {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--muted);
  }
  .review-notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.7rem;
    border: 1px dashed var(--warn-border);
    border-radius: var(--radius-sm);
    padding: 0.7rem 1rem;
    color: var(--ink-2);
    font-size: 0.92rem;
    max-width: var(--measure);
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
  .main-col {
    min-width: 0;
  }
  .architecture {
    margin-top: 2.5rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border);
  }
  .architecture h2 {
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    letter-spacing: -0.025em;
    margin-bottom: 1.25rem;
    max-width: 24ch;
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
    letter-spacing: -0.02em;
    margin-bottom: 1rem;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
</style>
