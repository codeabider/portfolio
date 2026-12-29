<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import { caseStudies } from '$lib/content';
  import { withBase } from '$lib/paths';
</script>

<Seo
  title="Experience — Harshdeep Bilaiya"
  description="Ten years of frontend engineering in BFS and enterprise: UBS, Nagarro, Globant and Cognizant — with case studies on migrations, micro-frontends, accessibility and knowledge-graph tooling."
  path="/experience/"
/>

<section class="block first">
  <div class="wrap">
    <Reveal>
      <p class="eyebrow">01 — Experience</p>
      <h1>Professional experience</h1>
      <p class="lead">
        10+ years across banking &amp; financial services and enterprise software. Case studies below are grounded
        in resume statements and marked as drafts pending review — no proprietary code or internal material.
      </p>
    </Reveal>

    <ol class="timeline">
      {#each caseStudies as study}
        <li>
          <Reveal>
            <article class="role-card">
              <div class="role-head">
                <div>
                  <p class="t-company">{study.company}</p>
                  {#if study.companyNote}<p class="company-note">{study.companyNote}</p>{/if}
                  <h2>{study.role}</h2>
                  <p class="meta">{study.timeframe} · {study.location}</p>
                </div>
                {#if study.needsReview}<span class="badge badge-copper">Draft · review</span>{/if}
              </div>
              <p>{study.summary}</p>
              <ul class="bullets">
                {#each study.bullets as bullet}<li>{bullet}</li>{/each}
              </ul>
              <div class="tags">
                {#each study.technologies as tech}<span class="tag">{tech}</span>{/each}
              </div>
              <a class="case-link" href={withBase(`/experience/${study.slug}/`)}>Read case study →</a>
            </article>
          </Reveal>
        </li>
      {/each}
    </ol>

    <Reveal>
      <div class="teaser card">
        <h2>Writing &amp; talks</h2>
        <p>
          Five technical articles (titles on the About page) and a UINXT 2021 India Edition bonus talk on Svelte.
          <a href={withBase('/about/')}>See writing, talks &amp; education →</a>
        </p>
      </div>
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
  .timeline li {
    border-left: 2px solid var(--border-strong);
    padding: 0 0 2rem 1.5rem;
    position: relative;
  }
  .timeline li::before {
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
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .t-company {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0 0 0.3rem;
  }
  .company-note {
    font-size: 0.85rem;
    color: var(--sage);
    margin: 0 0 0.3rem;
  }
  h2 {
    font-size: 1.6rem;
    margin-bottom: 0.3rem;
  }
  .meta {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    color: var(--sage);
  }
  .bullets {
    padding-left: 1.3rem;
    color: var(--ink-2);
  }
  .bullets li {
    margin-bottom: 0.5rem;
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
  .teaser {
    padding: 1.6rem;
  }
  .teaser a {
    color: var(--accent);
  }
</style>
