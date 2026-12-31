<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import SettleSnap from '$lib/components/SettleSnap.svelte';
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
    <Reveal stagger snap>
      <p class="eyebrow">01 — About</p>
      <h1>Frontend depth, AI close by.</h1>
      <p class="lead">{profile.summary}</p>
      <div class="intro">
        <p>
          What I do best is take a frontend that has to work for real people in regulated,
          high-volume products and make it faster, more accessible and easier for a team to change —
          leading framework migrations (Angular 13 → 18, Svelte 3 → 5 in production), splitting a
          monolith into micro-frontends, and building shared component libraries that other teams
          adopt.
        </p>
        <p>
          I am as interested in the tooling and training that make teams faster as in the features
          themselves: a Node.js mock server that cut related frontend effort by ~20%, Angular
          training for 15+ engineers, and a Svelte &amp; SvelteKit webinar supporting internal
          adoption.
        </p>
      </div>
    </Reveal>

    <section class="about-section" aria-labelledby="skills-h">
      <Reveal stagger snap>
        <h2 id="skills-h">Skills</h2>
        <p class="lead">
          Grouped by what they are for — no percentages, just what I have actually shipped.
        </p>
      </Reveal>
      <div class="skills">
        {#each profile.skillGroups as group, i}
          <Reveal stagger snap delay={(i % 2) * 70}>
            <article class="card skill-card">
              <h3>{group.title}</h3>
              <ul>
                {#each group.items as item}<li>{item}</li>{/each}
              </ul>
              {#if group.evidence}
                <p class="evidence">
                  Evidence:
                  {#each group.evidence as link, j}
                    <a href={withBase(link.href)}>{link.label}</a>{j < group.evidence.length - 1
                      ? ' · '
                      : ''}
                  {/each}
                </p>
              {/if}
            </article>
          </Reveal>
        {/each}
      </div>
    </section>

    <div class="two-col">
      <Reveal stagger snap>
        <section aria-labelledby="writing-h">
          <h2 id="writing-h">Writing</h2>
          <ul class="plain">
            {#each profile.writing as item}
              <li>
                {#if item.href}
                  <a href={item.href} target="_blank" rel="noopener noreferrer"
                    >{item.title} <span aria-hidden="true">↗</span></a
                  >
                {:else}
                  {item.title}
                {/if}
              </li>
            {/each}
          </ul>
          {#if profile.writing.some((item) => !item.href)}
            <p class="small-note">Not linked here yet — ask me for a copy or a link.</p>
          {/if}
        </section>
      </Reveal>
      <Reveal stagger snap>
        <section aria-labelledby="talks-h">
          <h2 id="talks-h">Talks</h2>
          <ul class="plain">
            {#each profile.talks as talk}
              <li>
                {#if talk.href}
                  <a href={talk.href} target="_blank" rel="noopener noreferrer"
                    >{talk.title} <span aria-hidden="true">↗</span></a
                  >
                {:else}
                  {talk.title}
                {/if}
              </li>
            {/each}
          </ul>
          {#if profile.talks.some((talk) => !talk.href)}
            <p class="small-note">No recording or slides linked yet.</p>
          {/if}
        </section>
      </Reveal>
    </div>

    <section class="about-section education" aria-labelledby="education-h">
      <Reveal stagger snap>
        <h2 id="education-h">Education</h2>
      </Reveal>
      <div class="edu-list">
        {#each profile.education as edu, i}
          <Reveal stagger snap delay={i * 80}>
            <article class="card edu">
              <h3>{edu.degree}</h3>
              <p>{edu.school}</p>
              <p class="meta">{edu.timeframe}</p>
            </article>
          </Reveal>
        {/each}
      </div>
    </section>

    <Reveal stagger snap>
      <div class="next-step card">
        <div class="next-copy">
          <h2>See the work, or get in touch</h2>
          <p>Read the professional case studies, or send a note about a role or collaboration.</p>
        </div>
        <div class="ctas">
          <a class="btn btn-primary" href={withBase('/experience/')}>Read case studies</a>
          <a class="btn" href={withBase('/contact/')}>Contact</a>
        </div>
      </div>
    </Reveal>
  </div>
</section>

<SettleSnap />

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
  .skills {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    margin-top: 1.25rem;
  }
  .skills > :global(.reveal) {
    display: flex;
  }
  .skills > :global(.reveal) > :global(.skill-card) {
    flex: 1;
    height: 100%;
  }
  .skill-card {
    padding: 1.5rem;
  }
  .skill-card h3 {
    font-size: 1.25rem;
    letter-spacing: -0.02em;
  }
  .skill-card ul {
    padding-left: 1.2rem;
    margin: 0;
    color: var(--ink-2);
  }
  .skill-card li {
    margin-bottom: 0.4rem;
  }
  .skill-card li::marker {
    color: var(--accent);
  }
  .evidence {
    font-size: 0.9rem;
    margin: 1rem 0 0;
    color: var(--muted);
    max-width: var(--measure);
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
      gap: 2rem;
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
  .plain a {
    color: var(--accent);
    text-decoration: none;
  }
  .plain a:hover {
    text-decoration: underline;
  }
  .small-note {
    margin-top: 0.75rem;
    font-size: 0.9rem;
    color: var(--muted);
    max-width: var(--measure);
  }
  .education {
    margin-bottom: 3rem;
  }
  .edu-list > :global(.reveal) {
    max-width: 42rem;
    margin-top: 1rem;
  }
  .edu-list > :global(.reveal) > :global(.edu) {
    height: 100%;
  }
  .edu {
    padding: 1.5rem;
  }
  .edu h3 {
    color: var(--accent);
    font-size: 1.3rem;
  }
  .edu p {
    max-width: 60ch;
  }
  .edu .meta {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--muted);
    margin-bottom: 0;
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
