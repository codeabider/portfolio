<script lang="ts">
  import { page } from '$app/state';
  import { goto } from '$app/navigation';
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import Subhead from '$lib/components/Subhead.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import { projects, projectsByCategory } from '$lib/content';

  // Four essential filters. Categories overlap, so a project can match more
  // than one filter; every project matches at least one of these three.
  const filters = ['All', 'Frontend', 'AI Agents', 'RAG'] as const;
  type Filter = (typeof filters)[number];

  // URL is the single source of truth. Sync the active filter from the
  // SvelteKit page store in an effect (not a $derived) because reading
  // url.searchParams during prerendering throws. Effects run client-side
  // only, so Back/Forward and header navigation re-sync the filter.
  let active: Filter = $state('All');
  $effect(() => {
    const param = page.url.searchParams.get('category');
    const valid = param !== null && (filters as readonly string[]).includes(param);
    active = valid ? (param as Filter) : 'All';
    // Unknown category: show All and drop the stale parameter from the URL.
    if (param !== null && !valid) {
      const url = new URL(page.url);
      url.searchParams.delete('category');
      void goto(url, { replaceState: true, noScroll: true, keepFocus: true });
    }
  });

  async function applyFilter(next: Filter) {
    const url = new URL(page.url);
    if (next === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', next);
    // SvelteKit navigation (not native history.replaceState) so history
    // state stays intact; keep scroll position and focus while toggling.
    await goto(url, { replaceState: true, noScroll: true, keepFocus: true });
    // Filtering can shorten the page enough that the condensed bar hides; if
    // focus then fell back to <body>, hand it to the matching in-flow chip.
    window.setTimeout(() => {
      if (document.activeElement !== document.body) return;
      document
        .querySelector<HTMLButtonElement>(`.subhead .chip[data-filter="${next}"]`)
        ?.focus({ preventScroll: true });
    }, 350);
  }

  const visible = $derived(projectsByCategory(active));
  const showingText = $derived(
    `Showing ${visible.length} of ${projects.length} ${projects.length === 1 ? 'project' : 'projects'}${active === 'All' ? '' : ` in ${active}`}. Some projects appear under more than one category.`
  );
</script>

<Seo
  title="Projects — Harshdeep Bilaiya"
  description="Selected personal projects, experiments and learning builds: local-first AI companions, RAG systems, a pose-based workout coach, and live web experiences."
  path="/projects/"
/>

{#snippet filterChips()}
  <div class="filters" role="group" aria-label="Filter projects by category">
    {#each filters as filter}
      <button
        type="button"
        class="chip"
        data-filter={filter}
        aria-pressed={active === filter}
        onclick={() => applyFilter(filter)}
      >
        {filter}
      </button>
    {/each}
  </div>
{/snippet}

<section class="block first">
  <div class="wrap">
    <Subhead
      eyebrow="01 — Work"
      title="Projects"
      lead="A mix of local-first tools, applied AI and front-end builds — each documented honestly, including what is still pending. Local-only projects have no public repo, and their cards say so."
      compact={filterChips}
    >
      <div class="toolbar">
        {@render filterChips()}
        <p class="showing" role="status">{showingText}</p>
        <p class="gloss">
          RAG = retrieval-augmented generation — answers grounded in your own documents.
        </p>
      </div>
    </Subhead>
    <p class="nojs-note">
      All {projects.length} projects are listed below; category filtering needs JavaScript.
    </p>

    {#if visible.length > 0}
      <div class="grid">
        {#each visible as project, i (project.slug)}
          <Reveal stagger delay={(i % 2) * 90}><ProjectCard {project} level={2} /></Reveal>
        {/each}
      </div>
    {:else}
      <Reveal stagger>
        <div class="empty card">
          <h2>No projects in this category yet</h2>
          <p>Nothing matches “{active}” right now. Try another filter, or browse everything.</p>
          <button type="button" class="btn btn-primary" onclick={() => applyFilter('All')}
            >Show all projects</button
          >
        </div>
      </Reveal>
    {/if}
  </div>
</section>

<style>
  .first {
    border-top: none;
  }
  .toolbar {
    margin: 2rem 0 1.75rem;
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.75rem;
    padding: 0.55rem 1.2rem;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    background: var(--control-bg);
    color: var(--ink-2);
    font: inherit;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition:
      border-color var(--dur-2) var(--ease-out),
      color var(--dur-2) var(--ease-out),
      background var(--dur-2) var(--ease-out);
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
  .chip:focus-visible {
    border-radius: 999px;
  }
  .showing {
    margin: 0.9rem 0 0;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.02em;
    color: var(--muted);
    max-width: var(--measure);
  }
  .gloss {
    margin: 0.45rem 0 0;
    font-size: 0.875rem;
    color: var(--muted);
    max-width: var(--measure);
  }
  .nojs-note {
    display: none;
  }
  @media (scripting: none) {
    /* Without JS the filter chips cannot work: hide them and say so. */
    .toolbar {
      display: none;
    }
    .nojs-note {
      display: block;
      margin: 2rem 0 1.75rem;
      font-family: var(--font-mono);
      font-size: 0.8125rem;
      color: var(--muted);
    }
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
  /* Filter chips inside the condensed sticky bar. */
  :global(.subhead-bar) .filters {
    gap: 0.35rem;
  }
  :global(.subhead-bar) .chip {
    min-height: 2.25rem;
    padding: 0.3rem 0.9rem;
    font-size: 0.85rem;
  }
  @media (max-width: 720px) {
    :global(.subhead-bar) .chip {
      min-height: 2.2rem;
      padding: 0.25rem 0.7rem;
      font-size: 0.8rem;
    }
  }
</style>
