<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';

  let {
    children,
    label,
    interval = 3600
  }: { children: Snippet; label: string; interval?: number } = $props();

  let track: HTMLDivElement | undefined = $state();
  let auto = $state(true);
  let paused = $state(false);
  let reduced = $state(false);
  let visible = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  let hovering = $state(false);
  let focused = $state(false);
  let pressing = $state(false);

  function shouldRun() {
    return auto && !paused && !reduced && visible && !hovering && !focused && !pressing && !document.hidden;
  }
  function startTimer() {
    stopTimer();
    if (!shouldRun()) return;
    timer = setInterval(() => {
      const node = track;
      if (!node) return;
      const first = node.firstElementChild as HTMLElement | null;
      const step = first ? first.offsetWidth + 20 : node.clientWidth * 0.8;
      const atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 8;
      node.scrollBy({ left: atEnd ? -node.scrollWidth : step, behavior: reduced ? 'auto' : 'smooth' });
    }, interval);
  }
  function stopTimer() {
    if (timer) clearInterval(timer);
    timer = undefined;
  }
  $effect(() => {
    if (shouldRun()) startTimer();
    else stopTimer();
  });

  onMount(() => {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Auto-scroll is a fine-pointer extra: touch and narrow screens start
    // still, so cards never slide away while someone is reading or tapping.
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const narrow = window.matchMedia('(max-width: 720px)').matches;
    if (reduced || coarse || narrow) auto = false;
    const observer = new IntersectionObserver((entries) => (visible = entries[0]?.isIntersecting ?? false), {
      threshold: 0.2
    });
    if (track) observer.observe(track);
    const onVisibility = () => startTimer();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      stopTimer();
    };
  });

  function stepBy(direction: 1 | -1) {
    const node = track;
    if (!node) return;
    const first = node.firstElementChild as HTMLElement | null;
    const width = first ? first.offsetWidth + 20 : node.clientWidth * 0.8;
    node.scrollBy({ left: direction * width, behavior: reduced ? 'auto' : 'smooth' });
  }
</script>

<div class="gallery-shell">
  <div class="gallery-controls">
    <button type="button" class="ctrl" aria-label="Previous projects" onclick={() => stepBy(-1)}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" /></svg>
    </button>
    <button
      type="button"
      class="ctrl play"
      aria-pressed={auto}
      onclick={() => (auto = !auto)}
    >
      {#if auto}
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2.5" width="3.4" height="11" rx="1" /><rect x="9.6" y="2.5" width="3.4" height="11" rx="1" /></svg>
      {:else}
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.5 2.8c0-.8.9-1.3 1.5-.9l7.3 4.7c.7.4.7 1.4 0 1.9L6 13.2c-.7.4-1.5-.1-1.5-.9V2.8Z" /></svg>
      {/if}
      <span>Auto-scroll</span>
    </button>
    <button type="button" class="ctrl" aria-label="Next projects" onclick={() => stepBy(1)}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 4l6 6-6 6" /></svg>
    </button>
  </div>
  <div
    bind:this={track}
    class="snap-gallery gallery-track"
    role="region"
    aria-label={label}
    onmouseenter={() => (hovering = true)}
    onmouseleave={() => (hovering = false)}
    onfocusin={() => (focused = true)}
    onfocusout={() => (focused = false)}
    onpointerdown={() => {
      pressing = true;
      auto = false;
    }}
    onpointerup={() => (pressing = false)}
    onpointercancel={() => (pressing = false)}
    onwheel={() => (auto = false)}
  >
    {@render children()}
  </div>
  <p class="gallery-hint">Scroll or use the arrows. Auto-scroll pauses on hover, focus or drag; press Auto-scroll to turn it off.</p>
</div>

<style>
  .gallery-shell {
    position: relative;
  }
  .gallery-controls {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
    margin-bottom: 0.75rem;
  }
  .ctrl {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    background: rgba(16, 26, 48, 0.7);
    color: var(--ink);
    cursor: pointer;
    transition:
      border-color var(--dur-1) var(--ease-out),
      color var(--dur-1) var(--ease-out);
  }
  .ctrl:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  /* Visible, constant label; aria-pressed carries the on/off state. */
  .ctrl.play {
    width: auto;
    min-width: 0;
    gap: 0.45rem;
    padding: 0 1rem;
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .ctrl.play[aria-pressed='true'] {
    border-color: var(--accent);
    color: var(--accent);
  }
  .ctrl.play:focus-visible {
    border-radius: 999px;
  }
  .gallery-track {
    outline-offset: 4px;
  }
  .gallery-hint {
    font-size: 0.875rem;
    color: var(--muted);
    margin: 0.25rem 1.25rem 0;
  }
  @media (max-width: 720px) {
    .gallery-hint {
      margin-inline: 1rem;
    }
  }
  @media (scripting: none) {
    .gallery-controls {
      display: none;
    }
  }
</style>
