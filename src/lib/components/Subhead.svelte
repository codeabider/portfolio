<script lang="ts">
  import { onMount, type Snippet } from 'svelte';

  // Tab sub-header. The full header (eyebrow, large h1, description, optional
  // extras such as the Work filters) sits at the top of the page and scrolls
  // away like ordinary content. Once it has scrolled up behind the fixed site
  // header, a slim condensed bar (heading + extras, no description) fades in
  // and stays pinned directly beneath the site header for the rest of the
  // page. Because the bar is a fixed overlay rather than a shrinking sticky
  // block, nothing below it ever jumps or reflows when it appears.
  //
  // `compact` is an optional snippet rendered inside the bar (the Work page
  // passes its filter chips). Only the visible copy is interactive: the bar
  // is `aria-hidden`/non-interactive while off, and the in-flow extras become
  // `inert` while the bar is showing, so assistive tech and Tab never see two
  // copies. Without JS the bar never appears and the header scrolls normally.
  let {
    eyebrow,
    title,
    lead,
    compact,
    children
  }: {
    eyebrow: string;
    title: string;
    lead?: string;
    compact?: Snippet;
    children?: Snippet;
  } = $props();

  let sentinel: HTMLDivElement | undefined = $state();
  let stuck = $state(false);
  let entered = $state(false);

  onMount(() => {
    const marker = sentinel;
    requestAnimationFrame(() => (entered = true));
    if (!marker) return;
    const headerH = document.querySelector('.site-header')?.getBoundingClientRect().height || 68;
    const observer = new IntersectionObserver(
      ([entry]) => {
        stuck = !entry.isIntersecting;
      },
      { rootMargin: `-${Math.round(headerH) + 1}px 0px 0px 0px`, threshold: 0 }
    );
    observer.observe(marker);
    return () => observer.disconnect();
  });
</script>

<header class="subhead {entered ? 'is-in' : ''}">
  <div class="subhead-heading">
    <p class="eyebrow">{eyebrow}</p>
    <h1>{title}</h1>
  </div>
  {#if lead}
    <p class="lead subhead-lead">{lead}</p>
  {/if}
  {#if children}
    <div class="subhead-extra" inert={stuck} aria-hidden={stuck}>{@render children()}</div>
  {/if}
</header>
<div class="subhead-sentinel" bind:this={sentinel} aria-hidden="true"></div>

<div class="subhead-bar {stuck ? 'is-on' : ''}" aria-hidden={!stuck}>
  <div class="subhead-bar-inner">
    <p class="subhead-bar-title">{title}</p>
    {#if compact}
      <div class="subhead-bar-extra">{@render compact()}</div>
    {/if}
  </div>
</div>

<style>
  .subhead-sentinel {
    height: 1px;
    margin-top: -1px;
  }
  .subhead {
    padding: 0.25rem 0 1rem;
  }
  .subhead-heading {
    min-width: 0;
  }
  .subhead .eyebrow {
    margin-bottom: 0.45rem;
  }
  .subhead h1 {
    font-size: clamp(2rem, 4.4vw, 3.4rem);
    margin: 0;
    letter-spacing: -0.03em;
  }
  .subhead-lead {
    margin: 0.9rem 0 0;
    max-width: 62ch;
    font-size: 1.1rem;
  }
  .subhead-extra {
    margin-top: 1.6rem;
  }

  /* Condensed bar pinned beneath the site header while the header is scrolled
     past. Fixed overlay: it never changes the page's layout height. */
  .subhead-bar {
    position: fixed;
    top: var(--header-h);
    left: 0;
    right: 0;
    z-index: 40;
    background: var(--header-bg);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
    box-shadow: 0 12px 24px -20px rgba(59, 30, 69, 0.45);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px);
    pointer-events: none;
    transition:
      opacity 0.2s var(--ease-out),
      transform 0.2s var(--ease-out),
      background-color var(--dur-2) var(--ease-out),
      visibility 0s linear 0.2s;
  }
  .subhead-bar.is-on {
    opacity: 1;
    visibility: visible;
    transform: none;
    pointer-events: auto;
    transition:
      opacity 0.22s var(--ease-out),
      transform 0.22s var(--ease-out),
      background-color var(--dur-2) var(--ease-out),
      visibility 0s linear 0s;
  }
  .subhead-bar-inner {
    width: min(var(--max), calc(100% - 2.5rem));
    margin-inline: auto;
    min-height: 3.25rem;
    padding: 0.5rem 0;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem 0.9rem;
  }
  .subhead-bar-title {
    margin: 0;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: clamp(1.1rem, 1.6vw, 1.35rem);
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: var(--ink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .subhead-bar-extra {
    margin-left: auto;
    min-width: 0;
  }

  /* One-time entrance cascade when the tab opens (JS only). */
  .subhead.is-in .subhead-heading > * {
    animation: subhead-in 0.6s var(--ease-out) backwards;
  }
  .subhead.is-in .subhead-heading > *:nth-child(2) {
    animation-delay: 70ms;
  }
  .subhead.is-in .subhead-lead {
    animation: subhead-in 0.6s var(--ease-out) 140ms backwards;
  }
  .subhead.is-in .subhead-extra {
    animation: subhead-in 0.6s var(--ease-out) 210ms backwards;
  }
  @keyframes subhead-in {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (max-width: 720px) {
    .subhead {
      padding: 0.1rem 0 0.9rem;
    }
    .subhead-lead {
      font-size: 1rem;
      margin-top: 0.7rem;
    }
    .subhead-extra {
      margin-top: 1.25rem;
    }
    .subhead-bar-inner {
      width: calc(100% - 2rem);
      min-height: 3rem;
      padding: 0.45rem 0;
      gap: 0.4rem 0.6rem;
    }
    .subhead-bar-title {
      font-size: 1.05rem;
    }
  }
</style>
