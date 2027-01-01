<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';
  import { registerFade } from '$lib/reveal/fade';

  let {
    children,
    delay = 0,
    stagger = false
  }: { children: Snippet; delay?: number; stagger?: boolean } = $props();
  let el: HTMLElement | undefined = $state();

  // Two-way scroll fade comes from the shared engine (reveal/fade.ts): the
  // wrapper brightens entering from below, dims leaving above, and does the
  // reverse when scrolling back up: computed purely from its current viewport
  // position, so it stays correct across route changes and scroll restores.
  // `stagger` additionally fires the one-shot child cascade on first visibility.
  // Content is visible by default in CSS, so no-JS/reduced-motion never hide it.
  onMount(() => {
    const node = el;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-visible');
      return;
    }
    const stopFade = registerFade(node);
    if (!stagger) return stopFade;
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
    const fallback = window.setTimeout(() => {
      if (node.getBoundingClientRect().top < window.innerHeight) node.classList.add('is-visible');
    }, 1200);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      stopFade();
    };
  });
</script>

<div
  bind:this={el}
  class={stagger ? 'reveal stagger' : 'reveal'}
  style={`--reveal-delay: ${delay}ms`}
>
  {@render children()}
</div>
