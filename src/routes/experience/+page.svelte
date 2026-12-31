<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Reveal from '$lib/components/Reveal.svelte';
  import SettleSnap from '$lib/components/SettleSnap.svelte';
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
    <Reveal stagger snap>
      <p class="eyebrow">01 — Experience</p>
      <h1>Professional experience</h1>
      <p class="lead">
        10+ years across banking &amp; financial services and enterprise software. Case studies
        below are grounded in resume statements and marked as drafts pending review — no proprietary
        code or internal material.
      </p>
    </Reveal>

    <ol class="timeline">
      {#each caseStudies as study}
        <li>
          <Reveal stagger snap>
            <article class="role-card">
              <div class="role-head">
                <div class="role-title">
                  <p class="t-company">{study.company}</p>
                  {#if study.companyNote}<p class="company-note">{study.companyNote}</p>{/if}
                  <h2>{study.role}</h2>
                  <p class="meta">{study.timeframe} · {study.location}</p>
                </div>
                {#if study.needsReview}<span class="review-note">Draft · pending review</span>{/if}
              </div>
              <ul class="bullets">
                {#each study.bullets as bullet}<li>{bullet}</li>{/each}
              </ul>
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

    <Reveal stagger snap>
      <div class="teaser card">
        <h2>Writing &amp; talks</h2>
        <p>
          Five technical articles on Medium and a UINXT 2021 India Edition bonus talk on Svelte,
          recorded on YouTube — all linked from the About page.
          <a href={withBase('/about/')}>See writing, talks &amp; education →</a>
        </p>
      </div>
    </Reveal>
  </div>
</section>

<SettleSnap />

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
  /* Quiet per-role draft flag; the page lead carries the full disclosure and
     the case-study page shows the amber notice. */
  .review-note {
    flex: none;
    align-self: flex-start;
    padding-top: 0.15rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    white-space: nowrap;
  }
  .bullets {
    padding-left: 1.25rem;
    margin: 1.1rem 0 0;
    color: var(--ink-2);
    max-width: var(--measure);
  }
  .bullets li {
    margin-bottom: 0.5rem;
  }
  .bullets li::marker {
    color: var(--accent);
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
  .teaser {
    padding: 1.6rem;
  }
  .teaser h2 {
    font-size: clamp(1.5rem, 2.4vw, 2rem);
    letter-spacing: -0.025em;
  }
  .teaser p {
    margin: 0;
    max-width: var(--measure);
  }
  .teaser a {
    color: var(--accent);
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
