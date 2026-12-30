<script lang="ts">
  import type { ArchitectureLayer } from '$lib/types';

  let { layers }: { layers: ArchitectureLayer[] } = $props();
</script>

<div class="diagram" role="img" aria-label="Architecture diagram: {layers.map((l) => l.title).join(', ')}">
  {#each layers as layer, i}
    <div class="layer">
      <p class="layer-title">{layer.title}</p>
      <div class="nodes">
        {#each layer.items as item}
          <div class={item.accent ? "node accent" : "node"}>
            <span class="node-label">{item.label}</span>
            {#if item.note}<span class="node-note">{item.note}</span>{/if}
          </div>
        {/each}
      </div>
    </div>
    {#if i < layers.length - 1}
      <div class="connector" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </div>
    {/if}
  {/each}
</div>

<style>
  .diagram {
    display: flex;
    flex-direction: column;
    gap: 0;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: linear-gradient(180deg, var(--surface), var(--bg-2));
    padding: 1.5rem;
  }
  .layer-title {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    margin: 0 0 0.8rem;
  }
  .nodes {
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
  }
  .node {
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
    background: var(--surface-2);
    padding: 0.65rem 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
  .node.accent {
    border-color: var(--accent);
    box-shadow: inset 0 0 0 1px rgba(47, 230, 255, 0.22);
  }
  .node-label {
    font-weight: 600;
    font-size: 0.95rem;
    color: var(--ink);
  }
  .node-note {
    font-size: 0.8125rem;
    color: var(--muted);
  }
  .connector {
    display: flex;
    justify-content: center;
    color: var(--accent);
    padding: 0.45rem 0;
  }
</style>
