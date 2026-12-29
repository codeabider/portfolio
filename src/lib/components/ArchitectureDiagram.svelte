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
      <div class="connector" aria-hidden="true"><span>↓</span></div>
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
    background: var(--surface);
    padding: 1.5rem;
  }
  .layer-title {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--sage);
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
    box-shadow: inset 0 0 0 1px rgba(216, 243, 107, 0.25);
  }
  .node-label {
    font-weight: 600;
    font-size: 0.95rem;
  }
  .node-note {
    font-size: 0.8rem;
    color: var(--sage);
  }
  .connector {
    text-align: center;
    color: var(--accent);
    font-family: var(--font-mono);
    padding: 0.4rem 0;
  }
</style>
