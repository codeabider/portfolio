<script lang="ts">
  // Breadcrumb bar for detail pages. Rendered inside <main> (outside .wrap) as
  // an in-flow spacer plus a fixed bar. The spacer keeps the page's layout
  // height unchanged; the bar itself stays pinned directly beneath the fixed
  // site header for the entire document, including the bottom of the page on
  // short viewports (a sticky bar would be pushed out by the footer there).
  // Pure CSS: no JS, no duplicate DOM, no layout shift. The inner <nav> uses
  // .wrap to line up with page content.
  let {
    backHref,
    backLabel,
    current
  }: {
    backHref: string;
    backLabel: string;
    current: string;
  } = $props();
</script>

<div class="crumb-spacer" aria-hidden="true"></div>
<div class="crumb-bar">
  <nav class="wrap breadcrumb" aria-label="Breadcrumb">
    <a href={backHref}>{backLabel}</a>
    <span class="sep" aria-hidden="true">/</span>
    <span class="here" aria-current="page">{current}</span>
  </nav>
</div>

<style>
  .crumb-spacer {
    height: var(--crumb-h);
  }
  .crumb-bar {
    position: fixed;
    top: var(--header-h);
    left: 0;
    right: 0;
    height: var(--crumb-h);
    z-index: 40;
    background: var(--header-bg);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
    transition:
      background-color var(--dur-2) var(--ease-out),
      border-color var(--dur-2) var(--ease-out);
  }
  /* Without JS on mobile the site header flows in-page instead of staying
     fixed (see +layout.svelte), so a fixed bar would cover it at the top of
     the page. Fall back to a sticky bar that pins once the header scrolls by. */
  @media (scripting: none) and (max-width: 720px) {
    .crumb-spacer {
      display: none;
    }
    .crumb-bar {
      position: sticky;
      top: 0;
    }
  }
  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    height: 100%;
    font-size: 0.9rem;
    color: var(--muted);
  }
  .breadcrumb a {
    display: inline-flex;
    align-items: center;
    height: 100%;
    flex: none;
    white-space: nowrap;
    color: var(--accent);
    text-decoration: none;
  }
  .breadcrumb a:focus-visible {
    /* Keep the ring inside the link so the site header cannot clip it. */
    outline-offset: -3px;
    box-shadow: inset 0 0 0 3px var(--focus-ring);
  }
  .breadcrumb a:hover {
    text-decoration: underline;
  }
  .sep {
    flex: none;
  }
  .here {
    min-width: 0;
    flex: 0 1 auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
