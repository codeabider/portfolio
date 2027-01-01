<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import Subhead from '$lib/components/Subhead.svelte';
  import { caseStudies } from '$lib/content';
  import { withBase } from '$lib/paths';
</script>

<Seo
  title="Experience | Harshdeep Bilaiya"
  description="Ten years of frontend engineering in BFS and enterprise: UBS, Nagarro, Globant and Cognizant. Case studies cover migrations, micro-frontends, accessibility and knowledge-graph tooling."
  path="/experience/"
/>

<section class="block first">
  <div class="wrap">
    <Subhead
      eyebrow="01 · Experience"
      title="Professional experience"
      lead="10+ years across banking &amp; financial services and enterprise software."
    />

    <ol class="timeline">
      {#each caseStudies as study}
        <li>
          <Reveal stagger>
            <article class="role-card">
              <div class="role-head">
                <div class="role-title">
                  <p class="t-company">{study.company}</p>
                  {#if study.companyNote}<p class="company-note">{study.companyNote}</p>{/if}
                  <h2>{study.role}</h2>
                  <p class="meta">{study.timeframe} · {study.location}</p>
                </div>
              </div>
              <p class="summary">{study.summary}</p>
              <div class="tags">
                {#each study.technologies as tech}<span class="tag">{tech}</span>{/each}
              </div>
              <a class="case-link" href={withBase(`/experience/${study.slug}/`)}
                >Read case study →</a
              >
            </article>
          </Reveal>
        </li>
      {/each}
    </ol>

    <Reveal stagger>
      <p class="teaser-line">
        <a href={withBase('/writing/')}>Writing and talks →</a>
      </p>
    </Reveal>
  </div>
</section>

<style>
  .first {
    border-top: none;
  }
  .timeline {
    list-style: none;
    margin: 2.5rem 0;
    padding: 0;
  }
  /* Child combinators: nested bullets must not inherit the timeline rail or dots. */
  .timeline > li {
    border-left: 2px solid var(--border-strong);
    padding: 0 0 2rem 1.5rem;
    position: relative;
  }
  .timeline > li:last-child {
    padding-bottom: 0;
  }
  .timeline > li::before {
    content: '';
    position: absolute;
    left: -7px;
    top: 1.6rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--accent);
  }
  .role-card {
    background: linear-gradient(180deg, var(--surface-2), var(--surface));
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.6rem;
  }
  .role-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.75rem 1rem;
    flex-wrap: wrap;
  }
  .role-title {
    min-width: 0;
  }
  .t-company {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0 0 0.3rem;
  }
  .company-note {
    font-size: 0.9rem;
    color: var(--muted);
    margin: 0 0 0.3rem;
    max-width: var(--measure);
  }
  h2 {
    font-size: 1.6rem;
    margin-bottom: 0.3rem;
  }
  .meta {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--muted);
    margin: 0;
  }
  .summary {
    margin: 1.1rem 0 0;
    color: var(--ink-2);
    max-width: var(--measure);
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 1rem 0;
  }
  .case-link {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .case-link:hover {
    text-decoration: underline;
  }
  .teaser-line {
    margin: 0 0 2rem;
  }
  .teaser-line a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .teaser-line a:hover {
    text-decoration: underline;
  }
  @media (max-width: 720px) {
    .role-card {
      padding: 1.25rem;
    }
    .timeline > li {
      padding-left: 1.25rem;
    }
  }
</style>
