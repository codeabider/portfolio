<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import Subhead from '$lib/components/Subhead.svelte';
    import { profile } from '$lib/content';
  import { withBase } from '$lib/paths';
</script>

<Seo
  title="About | Harshdeep Bilaiya"
  description="Senior frontend engineer with 10+ years in BFS and enterprise software. Angular and TypeScript depth, recent SvelteKit and React, and practical local-first AI systems."
  path="/about/"
/>

<section class="block first">
  <div class="wrap">
    <Subhead eyebrow="01 · About" title="Frontend-first, AI applied." lead={profile.summary} />

    <Reveal stagger>
      <div class="intro">
        <p>
          I take a frontend that has to work for real people in regulated, high-volume products
          and make it faster, more accessible and easier for a team to change. I also work on the
          tooling and training that help teams ship faster. I delivered a Svelte &amp; SvelteKit
          webinar supporting internal adoption of modern frontend tooling.
        </p>
      </div>
    </Reveal>

    {#if profile.now?.length}
      <section class="about-section" aria-labelledby="now-h">
        <Reveal stagger>
          <h2 id="now-h">Now</h2>
        </Reveal>
        <Reveal stagger>
          <ul class="plain">
            {#each profile.now as item}
              <li>{item}</li>
            {/each}
          </ul>
        </Reveal>
      </section>
    {/if}

    {#if profile.learning?.length}
      <section class="about-section" aria-labelledby="learning-h">
        <Reveal stagger>
          <h2 id="learning-h">Currently learning</h2>
        </Reveal>
        <Reveal stagger>
          <ul class="plain">
            {#each profile.learning as item}
              <li>{item}</li>
            {/each}
          </ul>
        </Reveal>
        <Reveal stagger>
          <p class="lead">
            I am always learning and ready to pivot as the tech landscape grows, without claiming
            depth I have not yet earned.
          </p>
        </Reveal>
      </section>
    {/if}

    <section class="about-section" aria-labelledby="strengths-h">
      <Reveal stagger>
        <h2 id="strengths-h">Engineering strengths</h2>
      </Reveal>
      <div class="strengths-grid">
        {#each profile.strengths as strength, i}
          <Reveal stagger delay={(i % 2) * 70}>
            <article class="card strength-card">
              <h3>{strength.title}</h3>
              <p>{strength.body}</p>
            </article>
          </Reveal>
        {/each}
      </div>
    </section>

    <section class="about-section" aria-labelledby="skills-h">
      <Reveal stagger>
        <h2 id="skills-h">Skills</h2>
        <p class="lead">
          My resume skills are charted on the Skills page, with ranks and years. Project stacks are
          listed on each project page.
          <a href={withBase('/skills/')}>See the skill trail →</a>
        </p>
      </Reveal>
    </section>

    <section class="about-section" aria-labelledby="more-h">
      <Reveal stagger>
        <h2 id="more-h">Elsewhere on the site</h2>
        <p class="lead">
          Writing and talks, skills, and the full CV live in their own sections.
        </p>
        <p>
          <a href={withBase('/writing/')}>Writing &amp; talks →</a>
          · <a href={withBase('/skills/')}>Skills →</a>
          · <a href={withBase('/resume/')}>Resume →</a>
        </p>
      </Reveal>
    </section>

    <Reveal stagger>
      <div class="next-step card">
        <div class="next-copy">
          <h2>See the work, or get in touch</h2>
          <p>Read the professional case studies, or send a note about a role or collaboration.</p>
        </div>
        <div class="ctas">
          <a class="btn btn-primary" href={withBase('/experience/')}>Read case studies</a>
          {#if profile.resumeUrl}
            <a class="btn" href={withBase(profile.resumeUrl)} download>Download resume (PDF)</a>
          {/if}
          <a class="btn" href={withBase('/contact/')}>Contact</a>
        </div>
      </div>
    </Reveal>
  </div>
</section>

<style>
  .first {
    border-top: none;
  }
  .wrap h2 {
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    letter-spacing: -0.025em;
  }
  .intro p {
    max-width: var(--measure);
  }
  .about-section {
    margin-bottom: 3rem;
  }
  .strengths-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    margin-top: 1.25rem;
  }
  .strengths-grid > :global(.reveal) {
    display: flex;
  }
  .strengths-grid > :global(.reveal) > :global(.strength-card) {
    flex: 1;
    height: 100%;
  }
  .strength-card {
    padding: 1.5rem;
  }
  .strength-card h3 {
    font-size: 1.25rem;
    letter-spacing: -0.02em;
    margin-bottom: 0.5rem;
  }
  .strength-card p {
    margin: 0;
    color: var(--ink-2);
    max-width: var(--measure);
  }
  @media (max-width: 820px) {
    .strengths-grid {
      grid-template-columns: 1fr;
    }
  }
  .plain {
    padding-left: 1.25rem;
    color: var(--ink-2);
    max-width: var(--measure);
  }
  .plain li {
    margin-bottom: 0.6rem;
    text-wrap: balance;
  }
  .plain li::marker {
    color: var(--accent);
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
  .next-step p {
    margin: 0;
    max-width: 56ch;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
  }
  @media (max-width: 720px) {
    .next-step {
      padding: 1.4rem;
    }
  }
</style>
