<script lang="ts">
  import { page } from '$app/state';
  import { goto } from '$app/navigation';
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import { categoryCounts, projects, projectsByCategory } from '$lib/content';
  import type { Category } from '$lib/types';

  type Filter = Category | 'All';
  const counts = categoryCounts();
  const filters: Filter[] = ['All', ...counts.map((c) => c.category)];

  // URL is the single source of truth. Sync the active filter from the
  // SvelteKit page store in an effect (not a $derived) because reading
  // url.searchParams during prerendering throws. Effects run client-side
  // only, so Back/Forward and header navigation re-sync the filter.
  let active: Filter = $state('All');
  $effect(() => {
    const param = page.url.searchParams.get('category');
    active = param && filters.includes(param as Filter) ? (param as Filter) : 'All';
  });

  async function applyFilter(next: Filter) {
    const url = new URL(page.url);
    if (next === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', next);
    // SvelteKit navigation (not native history.replaceState) so history
    // state stays intact; keep scroll position and focus while toggling.
    await goto(url, { replaceState: true, noScroll: true, keepFocus: true });
  }

  const visible = $derived(projectsByCategory(active));
</script>

<Seo
  title="Projects — Harshdeep Bilaiya"
  description="Selected personal projects, experiments and learning builds: local-first AI companions, RAG systems, a pose-based workout coach, and live web experiences."
  path="/projects/"
/>

<section class="block first">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">01 — Work</p>
      <h1>Projects</h1>
      <p class="lead">
        Personal projects, experiments and a learning build — each one local-first, evidence-backed, and documented
        honestly (including what is still pending). Local-only projects have no public repo; the preview says so.
      </p>
    </Reveal>

    <div class="filters" role="group" aria-label="Filter projects by category">
      {#each filters as filter}
        <button
          type="button"
          class="chip"
          aria-pressed={active === filter}
          onclick={() => applyFilter(filter)}
        >
          {filter}
          <span class="count">{filter === 'All' ? projects.length : (counts.find((c) => c.category === filter)?.count ?? 0)}</span>
        </button>
      {/each}
    </div>

    {#if visible.length > 0}
      <div class="grid">
        {#each visible as project (project.slug)}
          <Reveal><ProjectCard {project} /></Reveal>
        {/each}
      </div>
    {:else}
      <div class="empty card">
        <h2>No projects in this category yet</h2>
        <p>Nothing matches “{active}” right now. Try another filter, or browse everything.</p>
        <button type="button" class="btn btn-primary" onclick={() => applyFilter('All')}>Show all projects</button>
      </div>
    {/if}
  </div>
</section>

<style>
  .first {
    border-top: none;
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin: 2rem 0;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.55rem 1.05rem;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    background: transparent;
    color: var(--ink-2);
    font: inherit;
    font-size: 0.9rem;
    cursor: pointer;
  }
  .chip:hover {
    border-color: var(--accent);
    color: var(--ink);
  }
  .chip[aria-pressed='true'] {
    background: var(--accent);
    color: var(--accent-ink);
    border-color: var(--accent);
    font-weight: 700;
  }
  .chip .count {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    opacity: 0.8;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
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
  .empty {
    padding: 2.5rem;
    text-align: center;
  }
</style>
