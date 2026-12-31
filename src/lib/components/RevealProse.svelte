<script lang="ts">
  import { onMount } from 'svelte';
  import { registerFade } from '$lib/reveal/fade';

  // Renders a Markdown body and fades each block (heading, paragraph, list,
  // quote, table…) in and out with scroll, using the same shared fade engine
  // as Reveal. Blocks already on screen at load stay opaque; blocks entering
  // from the bottom (or back in from the top when scrolling up) fade in.
  // No-JS and reduced motion leave the prose completely static.
  let { html }: { html: string } = $props();
  let root: HTMLDivElement | undefined = $state();

  onMount(() => {
    const el = root;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const blocks = Array.from(el.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.tagName !== 'HR'
    );
    const stops = blocks.map((block) => registerFade(block));
    return () => stops.forEach((stop) => stop());
  });
</script>

<div class="prose" bind:this={root}>{@html html}</div>
