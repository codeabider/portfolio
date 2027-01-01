<script lang="ts">
  import { page } from '$app/state';
  import Seo from '$lib/components/Seo.svelte';
  import { withBase } from '$lib/paths';
</script>

<Seo title="Page not found | Harshdeep Bilaiya" description="The page you were looking for does not exist." path="/404" />

<section class="not-found">
  <div class="wrap">
    <p class="eyebrow">404 · Signal lost</p>
    <h1>This page wandered off.</h1>
    <p class="lead">
      The address <code>{page.url.pathname}</code> does not exist on this site. It may have moved, or the link may
      be mistyped.
    </p>
    <div class="ctas">
      <a class="btn btn-primary" href={withBase('/')}>Back home →</a>
      <a class="btn" href={withBase('/projects/')}>Browse projects</a>
      <a class="btn" href={withBase('/experience/')}>Experience</a>
    </div>
  </div>
</section>

<style>
  .not-found {
    padding: var(--space-6) 0;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 2rem;
  }
  code {
    font-family: var(--font-mono);
    font-size: 0.9em;
    background: var(--surface-3);
    padding: 0.15rem 0.45rem;
    border-radius: 5px;
    color: var(--accent);
  }
</style>
