<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import { profile } from '$lib/content';
  import { withBase } from '$lib/paths';
</script>

<Seo
  title="About — Harshdeep Bilaiya"
  description="Senior frontend engineer with 10+ years in BFS and enterprise software — Angular/TypeScript depth, recent SvelteKit and React, and practical local-first AI systems."
  path="/about/"
/>

<section class="block first">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">01 — About</p>
      <h1>Frontend depth, with AI close by.</h1>
      <p class="lead">{profile.summary}</p>
      <p>
        My core strength is frontend engineering in regulated, high-volume environments: Angular and TypeScript over
        many years, React in production, and recent hands-on Svelte and SvelteKit — including a Svelte 3 → 5
        upgrade of a production SSR application and a Svelte &amp; SvelteKit webinar supporting internal adoption.
        Lately I have been building local AI systems in my own time: companions, RAG, voice and vision, and
        agent workflows — always local-first, always measured.
      </p>
      <p>
        I work comfortably with clients across the USA, UK and EU, and I am as interested in the tooling and
        training that make teams faster as in the features themselves.
      </p>
    </Reveal>

    <Reveal>
      <h2>Skills</h2>
      <p class="lead">Grouped by what they are for — no percentages, just what I have actually shipped.</p>
      <div class="skills">
        {#each profile.skillGroups as group}
          <article class="card skill-card">
            <h3>{group.title}</h3>
            <ul>
              {#each group.items as item}<li>{item}</li>{/each}
            </ul>
            {#if group.evidence}
              <p class="evidence">
                Evidence:
                {#each group.evidence as link, i}
                  <a href={withBase(link.href)}>{link.label}</a>{i < group.evidence.length - 1 ? ' · ' : ''}
                {/each}
              </p>
            {/if}
          </article>
        {/each}
      </div>
    </Reveal>

    <div class="two-col">
      <Reveal>
        <section aria-labelledby="writing-h">
          <h2 id="writing-h">Writing</h2>
          <ul class="plain">
            {#each profile.writing as item}<li>{item.title}</li>{/each}
          </ul>
        </section>
      </Reveal>
      <Reveal>
        <section aria-labelledby="talks-h">
          <h2 id="talks-h">Talks</h2>
          <ul class="plain">
            {#each profile.talks as talk}<li>{talk}</li>{/each}
          </ul>
        </section>
      </Reveal>
    </div>

    <Reveal>
      <section aria-labelledby="education-h">
        <h2 id="education-h">Education</h2>
        {#each profile.education as edu}
          <article class="card edu">
            <h3>{edu.degree}</h3>
            <p>{edu.school}</p>
            <p class="meta">{edu.timeframe}</p>
          </article>
        {/each}
      </section>
    </Reveal>
  </div>
</section>

<style>
  .first {
    border-top: none;
  }
  .skills {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    margin: 2rem 0 3rem;
  }
  .skill-card {
    padding: 1.5rem;
  }
  .skill-card ul {
    padding-left: 1.2rem;
    margin: 0;
    color: var(--ink-2);
  }
  .skill-card li {
    margin-bottom: 0.4rem;
  }
  .evidence {
    font-size: 0.9rem;
    margin-top: 1rem;
  }
  .evidence a {
    color: var(--accent);
  }
  @media (max-width: 820px) {
    .skills {
      grid-template-columns: 1fr;
    }
  }
  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
    margin-bottom: 3rem;
  }
  @media (max-width: 820px) {
    .two-col {
      grid-template-columns: 1fr;
    }
  }
  .plain {
    padding-left: 1.3rem;
    color: var(--ink-2);
  }
  .plain li {
    margin-bottom: 0.6rem;
  }
  .edu {
    padding: 1.5rem;
    max-width: 42rem;
  }
  .edu h3 {
    color: var(--accent);
  }
  .meta {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--sage);
  }
</style>
