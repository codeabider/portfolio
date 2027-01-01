<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import Subhead from '$lib/components/Subhead.svelte';
  import { profile } from '$lib/content';
  import { withBase } from '$lib/paths';
</script>

<Seo
  title="Writing | Harshdeep Bilaiya"
  description="Articles and talks by Harshdeep Bilaiya on frontend architecture, Svelte, React, AI and accessibility."
  path="/writing/"
/>

<section class="block first">
  <div class="wrap">
    <Subhead
      eyebrow="01 · Writing"
      title="Writing & talks"
      lead="Notes on frontend architecture, Svelte, React, accessibility and where AI meets the UI."
    />

    <section class="writing-section" aria-labelledby="articles-h">
      <Reveal stagger>
        <h2 id="articles-h">Articles</h2>
      </Reveal>
      <ul class="plain writing-list">
        {#each profile.writing as item, i}
          <Reveal stagger delay={i * 60}>
            <li class="writing-item">
              <h3>
                {#if item.href}
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title} <span aria-hidden="true">↗</span>
                  </a>
                {:else}
                  {item.title}
                {/if}
              </h3>
              {#if item.note}
                <p class="note">{item.note}</p>
              {/if}
            </li>
          </Reveal>
        {/each}
      </ul>
    </section>

    <section class="writing-section" aria-labelledby="talks-h">
      <Reveal stagger>
        <h2 id="talks-h">Talks</h2>
      </Reveal>
      <ul class="plain writing-list">
        {#each profile.talks as item, i}
          <Reveal stagger delay={i * 60}>
            <li class="writing-item">
              <h3>
                {#if item.href}
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title} <span aria-hidden="true">↗</span>
                  </a>
                {:else}
                  {item.title}
                {/if}
              </h3>
              {#if item.href}
                <p class="note">Recording linked above.</p>
              {/if}
            </li>
          </Reveal>
        {/each}
      </ul>
    </section>

    <Reveal stagger>
      <div class="next-step card">
        <div class="next-copy">
          <h2>See the work behind the words</h2>
          <p>Case studies and projects that put these ideas into production.</p>
        </div>
        <div class="ctas">
          <a class="btn btn-primary" href={withBase('/experience/')}>Read case studies</a>
          <a class="btn" href={withBase('/projects/')}>Browse projects</a>
        </div>
      </div>
    </Reveal>
  </div>
</section>

<style>
  .first {
    border-top: none;
  }
  .writing-section {
    margin: 2rem 0 2.5rem;
  }
  .writing-section h2 {
    font-size: 1.6rem;
    margin-bottom: 1rem;
  }
  .writing-list {
    padding-left: 0;
    list-style: none;
  }
  .writing-item {
    padding: 1rem 0;
    border-bottom: 1px solid var(--border);
  }
  .writing-item h3 {
    font-size: 1.2rem;
    margin-bottom: 0.35rem;
  }
  .writing-item a {
    color: var(--accent);
    text-decoration: none;
  }
  .writing-item a:hover {
    text-decoration: underline;
  }
  .note {
    color: var(--muted);
    font-size: 0.95rem;
    margin: 0;
  }
  .next-step {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem 2rem;
    padding: 1.75rem 2rem;
    background: linear-gradient(120deg, var(--surface-2), var(--surface));
  }
  .next-step:hover {
    transform: none;
    box-shadow: none;
  }
  .next-copy {
    flex: 1 1 22rem;
    min-width: 0;
  }
  .next-step h2 {
    font-size: clamp(1.4rem, 2.4vw, 1.85rem);
    letter-spacing: -0.02em;
    margin-bottom: 0.5rem;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
  }
</style>