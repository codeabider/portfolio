<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';

  let { children, range = 18 }: { children: Snippet; range?: number } = $props();
  let el: HTMLDivElement | undefined = $state();

  onMount(() => {
    const node = el;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      if (!visible) return;
      const rect = node.getBoundingClientRect();
      // Progress -0.5..0.5 as element crosses viewport centre.
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      node.style.setProperty('--drift-y', `${(-progress * 2 * range).toFixed(1)}px`);
    };
    const loop = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) loop();
      },
      { threshold: 0 }
    );
    observer.observe(node);
    window.addEventListener('scroll', loop, { passive: true });
    window.addEventListener('resize', loop);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', loop);
      window.removeEventListener('resize', loop);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<div bind:this={el} class="drift">{@render children()}</div>
