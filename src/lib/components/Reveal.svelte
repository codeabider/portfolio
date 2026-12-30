<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';

  let {
    children,
    delay = 0,
    stagger = false
  }: { children: Snippet; delay?: number; stagger?: boolean } = $props();
  let el: HTMLElement | undefined = $state();

  onMount(() => {
    const node = el;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    // Safety net: if this element is in view but the observer callback was
    // delayed (e.g. headless rendering) or unsupported, reveal it anyway.
    const fallback = window.setTimeout(() => {
      if (node.getBoundingClientRect().top < window.innerHeight) node.classList.add('is-visible');
    }, 900);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  });
</script>

<div bind:this={el} class={stagger ? 'reveal stagger' : 'reveal'} style={`--reveal-delay: ${delay}ms`}>
  {@render children()}
</div>
