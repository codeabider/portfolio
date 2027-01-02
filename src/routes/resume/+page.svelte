<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import Subhead from '$lib/components/Subhead.svelte';
  import { profile } from '$lib/content';
  import { withBase } from '$lib/paths';
</script>

<Seo
  title="Resume | Harshdeep Bilaiya"
  description="Resume hub for Harshdeep Bilaiya, Senior Frontend Engineer: PDF download and links to experience, skills, writing and contact."
  path="/resume/"
/>

<section class="block first">
  <div class="wrap">
    <Subhead
      eyebrow="01 · Resume"
      title={profile.name}
      lead={`${profile.role} · ${profile.location}`}
    />

    <Reveal stagger>
      <div class="intro">
        <p>
          The full CV is available as a PDF. Details for each area live in their dedicated sections
          so nothing is duplicated here.
        </p>
        {#if profile.resumeUrl}
          <p>
            <a class="btn btn-primary" href={withBase(profile.resumeUrl)} download>Download PDF resume</a>
          </p>
        {/if}
      </div>
    </Reveal>

    <section class="resume-section" aria-labelledby="links-h">
      <Reveal stagger>
        <h2 id="links-h">Sections</h2>
      </Reveal>
      <ul class="plain">
        <li><a href={withBase('/projects/')}>Work, selected projects</a></li>
        <li><a href={withBase('/experience/')}>Experience, four roles and case studies</a></li>
        <li><a href={withBase('/skills/')}>Skills, resume skill tree</a></li>
        <li><a href={withBase('/writing/')}>Writing, articles and talks</a></li>
        <li><a href={withBase('/about/')}>About, summary, strengths and current focus</a></li>
        <li><a href={withBase('/contact/')}>Contact, email, GitHub, LinkedIn</a></li>
        {#if profile.toptal}
          <li><a href={profile.toptal} target="_blank" rel="noopener noreferrer">Toptal, verified talent profile ↗</a></li>
        {/if}
      </ul>
    </section>

    <section class="resume-section" aria-labelledby="education-h">
      <Reveal stagger>
        <h2 id="education-h">Education</h2>
      </Reveal>
      <ul class="plain">
        {#each profile.education as edu}
          <li>
            <strong>{edu.degree}</strong>, {edu.school} ({edu.timeframe})
          </li>
        {/each}
      </ul>
    </section>

    <Reveal stagger>
      <div class="next-step card">
        <div class="next-copy">
          <h2>Want the full story?</h2>
          <p>Read the case studies or send a note.</p>
        </div>
        <div class="ctas">
          <a class="btn btn-primary" href={withBase('/experience/')}>Read case studies</a>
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
  .intro {
    max-width: 60ch;
  }
  .resume-section {
    margin: 2.5rem 0;
  }
  .resume-section h2 {
    font-size: 1.6rem;
    margin-bottom: 1rem;
  }
  .resume-section ul {
    padding-left: 1.25rem;
  }
  .resume-section li {
    margin-bottom: 0.6rem;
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