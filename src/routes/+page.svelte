<script lang="ts">
  import { onMount } from 'svelte';
  import Seo from '$lib/components/Seo.svelte';
  import JourneyScene from '$lib/components/JourneyScene.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import GitHubActivity from '$lib/components/GitHubActivity.svelte';
  import { profile, projects } from '$lib/content';
  import { withBase } from '$lib/paths';
  import { installSettleSnap } from '$lib/scroll/snap';

  // Frontend-forward first, then applied AI — the positioning, in order.
  const featuredOrder = [
    'workout-tracker',
    'birthday-card',
    'magical-companion',
    'local-ai-observer'
  ];
  const featured = featuredOrder
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p && p.featured));
  const featuredSlugs = new Set(featured.map((p) => p.slug));
  // AI section links only to work that is not already featured above.
  const aiFocus = profile.aiFocus.filter((item) => {
    if (!item.href) return true;
    const slug = item.href.replace(/^\/projects\//, '').replace(/\/$/, '');
    return !featuredSlugs.has(slug);
  });

  // 03 shows the four featured projects two at a time: row 1, then row 2.
  const workRows: (typeof featured)[] = [];
  for (let i = 0; i < featured.length; i += 2) workRows.push(featured.slice(i, i + 2));
  const highlightDots = profile.highlights.map((_, i) => i);
  const totalHighlights = profile.highlights.length;
  const totalHighlightsLabel = String(totalHighlights).padStart(2, '0');
  const highlights = profile.highlights.map((h, i) => ({
    ...h,
    num: String(totalHighlights - i).padStart(2, '0'),
    nextCompany: profile.highlights[i + 1]?.company ?? null
  }));

  // Sections 02 and 03 are "stacks": each step is one viewport tall, its card
  // (or row of cards) pins in the text column and cross-fades with the next.
  // When scrolling stops on a half-faded step, the page settles onto the
  // nearest fully-visible position. Without JS or with reduced motion both
  // stacks stay plain visible lists (no pinning, no fading, no snapping).
  let xpStack: HTMLOListElement | undefined = $state();
  let workStack: HTMLDivElement | undefined = $state();
  onMount(() => {
    const stacks: HTMLElement[] = [];
    if (xpStack) stacks.push(xpStack);
    if (workStack) stacks.push(workStack);
    if (!stacks.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const steps = stacks.flatMap((stack) =>
      Array.from(stack.querySelectorAll<HTMLElement>(':scope > .stack-step'))
    );
    if (!steps.length) return;
    for (const stack of stacks) stack.classList.add('is-live');
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const mid = vh / 2;
      const overlap = 0.02 * vh;
      const fade = 0.08 * vh;
      for (const step of steps) {
        const r = step.getBoundingClientRect();
        const rel = Math.abs(r.top + r.height / 2 - mid);
        const o = Math.min(1, Math.max(0, (vh / 2 - rel + overlap) / fade));
        step.style.setProperty('--stack-o', o.toFixed(3));
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const stopSnap = installSettleSnap(() => {
      const vh = window.innerHeight;
      const mid = vh / 2;
      let active: { step: HTMLElement; rel: number; rect: DOMRect } | null = null;
      for (const step of steps) {
        const rect = step.getBoundingClientRect();
        const rel = Math.abs(rect.top + rect.height / 2 - mid);
        if (rel > rect.height / 2) continue;
        if (!active || rel < active.rel) active = { step, rel, rect };
      }
      if (!active) return null;
      const fade = parseFloat(active.step.style.getPropertyValue('--stack-o') || '1');
      const target = active.rect.top + window.scrollY + active.rect.height / 2 - mid;
      return { fade, targets: [target] };
    });
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      stopSnap();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
      for (const stack of stacks) stack.classList.remove('is-live');
      for (const step of steps) step.style.removeProperty('--stack-o');
    };
  });
</script>

<Seo title={`${profile.name} — ${profile.role}`} description={profile.positioning} path="/" />

<JourneyScene />

<div class="journey">
  <!-- 01 — Journey begins -->
  <section class="hero" aria-labelledby="hero-h">
    <div class="col">
      <p class="eyebrow">01 — {profile.location}</p>
      <h1 id="hero-h">{profile.name}</h1>
      <p class="role">{profile.headline}</p>
      <p class="positioning-tag">
        <span class="tag-dot" aria-hidden="true"></span>Frontend-first, AI applied
      </p>
      <p class="lead">{profile.positioning}</p>
      <div class="ctas">
        <a class="btn btn-primary" href={withBase('/projects/')}>View selected work</a>
        <a class="btn" href={withBase('/experience/')}>Experience &amp; case studies</a>
      </div>
      <p class="cue" aria-hidden="true">
        <span class="cue-track"><span class="cue-dot"></span></span>
        <span>Scroll — the journey begins</span>
      </p>
    </div>
  </section>

  <!-- 02 — Professional highlights, one at a time -->
  <section class="xp" aria-labelledby="proof-h">
    <div class="col sec-head">
      <p class="eyebrow">02 — Professional highlights</p>
      <h2 id="proof-h">A decade in BFS &amp; enterprise</h2>
      <p class="lead">
        Enterprise frontend first — banking platforms, migrations, micro-frontends and accessibility
        work, then AI applied on top.
      </p>
      <p class="more">
        <a class="btn" href={withBase('/experience/')}>Full experience timeline</a>
      </p>
    </div>
    <ol class="xp-stack stack" bind:this={xpStack}>
      {#each highlights as highlight, i}
        <li class="xp-step stack-step">
          <div class="col xp-pin stack-pin">
            <article class="xp-card">
              <div class="xp-top">
                <span class="xp-num" aria-hidden="true"
                  >{highlight.num} / {totalHighlightsLabel}</span
                >
                <p class="t-company">{highlight.company}</p>
              </div>
              <h3>{highlight.title}</h3>
              <p>{highlight.body}</p>
              <a class="text-link" href={withBase(highlight.href)}>Case study</a>
            </article>
            <div class="xp-trail">
              <span class="trail-dots" aria-hidden="true">
                {#each highlightDots as j}
                  <span class="trail-dot {j === i ? 'is-now' : j < i ? 'is-past' : ''}"></span>
                {/each}
              </span>
              <span class="trail-line" aria-hidden="true"></span>
              {#if highlight.nextCompany}
                <span class="trail-next"
                  >Next <span class="trail-arrow" aria-hidden="true">↓</span>
                  {highlight.nextCompany}</span
                >
              {:else}
                <span class="trail-next">End of the road</span>
              {/if}
            </div>
          </div>
        </li>
      {/each}
    </ol>
  </section>

  <!-- 03 — Selected work, two cards at a time -->
  <section class="work" aria-labelledby="featured-h">
    <div class="col">
      <div class="sec-head">
        <p class="eyebrow">03 — Selected work</p>
        <h2 id="featured-h">Featured projects</h2>
        <p class="lead">
          Two frontend-forward builds and two applied-AI systems — scroll for the full set.
        </p>
      </div>
    </div>
    <div class="work-stack stack" bind:this={workStack}>
      {#each workRows as row, r (r)}
        <div class="work-step stack-step">
          <div class="col work-pin stack-pin">
            <div class="work-grid">
              {#each row as project (project.slug)}
                <ProjectCard {project} />
              {/each}
            </div>
          </div>
        </div>
      {/each}
    </div>
    <div class="col">
      <p class="more work-more">
        <a class="btn" href={withBase('/projects/')}>Browse all {projects.length} projects</a>
      </p>
    </div>
  </section>

  <!-- GitHub activity: build-time snapshot refreshed by the deploy workflow -->
  <section class="gh" aria-labelledby="gh-title">
    <div class="col">
      <GitHubActivity />
    </div>
  </section>

  <!-- 04 — AI, applied -->
  <section class="ai" aria-labelledby="ai-h">
    <div class="col">
      <div class="sec-head">
        <p class="eyebrow">04 — AI, applied</p>
        <h2 id="ai-h">Local-first AI, built and measured</h2>
        <p class="lead">
          Not a researcher — an engineer who ships AI features that run privately on the user's
          machine and can be evaluated honestly. The builds not featured above:
        </p>
      </div>
      <div class="ai-list">
        {#each aiFocus as item, i}
          <article class="ai-row">
            <span class="ai-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {#if item.href}<a href={withBase(item.href)}>Read the project</a>{/if}
            </div>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <!-- 05 — Contact -->
  <section class="contact-band" aria-labelledby="contact-h">
    <div class="col">
      <div class="contact-panel">
        <p class="eyebrow">05 — Contact</p>
        <h2 id="contact-h">Let's talk about frontend — or local AI.</h2>
        <p class="lead">
          Open to conversations with engineering managers, staff engineers and teams building AI
          products.
        </p>
        <div class="ctas">
          <a class="btn btn-primary" href={withBase('/contact/')}>Get in touch</a>
          <a class="btn" href={`mailto:${profile.email}`}>Email directly</a>
        </div>
      </div>
    </div>
  </section>
</div>

<style>
  .journey {
    --home-gutter: max(1.25rem, calc((100vw - 1120px) / 2));
    --home-right: clamp(1.25rem, 4vw, 4rem);
    position: relative;
    z-index: 1;
  }
  /* Paper wash under the text column: keeps copy legible while the scene
     feathers in over the last third of the column ("overlapping a bit"). */
  .journey::before {
    content: '';
    position: fixed;
    inset: 0 auto 0 0;
    width: 66vw;
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      var(--bg) 0%,
      var(--bg) 56%,
      color-mix(in srgb, var(--bg) 70%, transparent) 78%,
      transparent 94%
    );
  }
  .col {
    width: min(66vw, 100%);
    padding-left: var(--home-gutter);
    padding-right: var(--home-right);
  }
  .sec-head {
    padding-bottom: clamp(1.5rem, 4vh, 2.4rem);
  }
  .sec-head .lead {
    max-width: 52ch;
  }
  .sec-head h2 {
    max-width: 16ch;
  }
  .more {
    margin: 1.7rem 0 0;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 1.9rem;
  }

  /* 01 — Hero */
  .hero {
    min-height: calc(100svh - var(--header-h));
    display: flex;
    align-items: center;
    padding: 2rem 0 4.5rem;
    position: relative;
  }
  .hero h1 {
    font-size: clamp(2.7rem, 5.2vw, 4.5rem);
    margin-bottom: 0.9rem;
  }
  .role {
    font-family: var(--font-mono);
    font-size: clamp(0.95rem, 1.5vw, 1.15rem);
    letter-spacing: 0.05em;
    color: var(--accent);
    margin: -0.1rem 0 1.1rem;
  }
  .positioning-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink);
    margin: 0 0 1.3rem;
  }
  .tag-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--coral-pop);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--coral-pop) 24%, transparent);
  }
  .hero .lead {
    max-width: 50ch;
  }
  .cue {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    margin: 2.4rem 0 0;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .cue-track {
    position: relative;
    width: 2px;
    height: 34px;
    border-radius: 2px;
    background: var(--border-strong);
    overflow: hidden;
    flex: none;
  }
  .cue-dot {
    position: absolute;
    left: 0;
    top: 0;
    width: 2px;
    height: 13px;
    border-radius: 2px;
    background: var(--coral-pop);
    animation: cue-fall 2.2s var(--ease-out) infinite;
  }
  @keyframes cue-fall {
    0% {
      transform: translateY(-14px);
      opacity: 0;
    }
    30% {
      opacity: 1;
    }
    100% {
      transform: translateY(36px);
      opacity: 0;
    }
  }

  /* 02 — Experience stack */
  .xp {
    padding-top: clamp(2rem, 6vh, 4rem);
  }
  .xp-stack {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .xp-card {
    background: linear-gradient(160deg, var(--surface), var(--surface-2));
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: clamp(1.4rem, 2.4vw, 2.1rem);
    box-shadow: var(--shadow);
  }
  .xp-top {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.4rem 0.9rem;
    margin-bottom: 0.7rem;
  }
  .xp-num {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.1em;
    color: var(--accent-2);
  }
  .t-company {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0;
  }
  .xp-card h3 {
    font-size: clamp(1.5rem, 2.4vw, 2.05rem);
    margin-bottom: 0.6rem;
  }
  .xp-card p {
    max-width: 52ch;
  }
  .text-link {
    display: inline-flex;
    align-items: center;
    min-height: 2.5rem;
    font-weight: 600;
    color: var(--accent);
    text-decoration: none;
  }
  .text-link::after {
    content: '→';
    margin-left: 0.4rem;
    transition: transform var(--dur-2) var(--ease-out);
  }
  .text-link:hover::after {
    transform: translateX(4px);
  }
  .xp-trail {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.45rem 0.7rem;
    margin-top: 0.95rem;
    min-height: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .trail-dots {
    display: inline-flex;
    align-items: center;
    gap: 0.38rem;
  }
  .trail-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    border: 1.5px solid var(--border-strong);
  }
  .trail-dot.is-past {
    background: color-mix(in srgb, var(--accent-2) 55%, transparent);
    border-color: transparent;
  }
  .trail-dot.is-now {
    width: 9px;
    height: 9px;
    background: var(--coral-pop);
    border-color: var(--coral-pop);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--coral-pop) 22%, transparent);
  }
  .trail-line {
    flex: 0 1 30px;
    height: 0;
    border-top: 1.5px dashed var(--border-strong);
  }
  .trail-next {
    color: var(--ink-2);
  }
  .trail-arrow {
    display: inline-block;
    color: var(--coral-pop);
    animation: trail-bob 1.8s var(--ease-out) infinite;
  }
  @keyframes trail-bob {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(3px);
    }
  }
  /* JS + no reduced motion only: one pinned step per viewport, cross-fading. */
  .stack-step + .stack-step {
    margin-top: 1.25rem;
  }
  .stack:global(.is-live) .stack-step {
    height: 100svh;
  }
  .stack:global(.is-live) .stack-step + .stack-step {
    margin-top: 0;
  }
  .stack:global(.is-live) .stack-pin {
    position: sticky;
    opacity: var(--stack-o, 1);
    will-change: opacity;
  }
  .xp-stack:global(.is-live) .xp-pin {
    top: 24vh;
  }
  .work-stack:global(.is-live) .work-pin {
    top: 16vh;
  }

  /* 03 — Featured work */
  .work {
    padding-top: clamp(3.5rem, 9vh, 6rem);
  }
  .work-stack {
    margin: 0;
  }
  .work-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;
    align-items: stretch;
  }
  .work-more {
    margin-top: 0.5rem;
  }
  .work-grid > :global(.project-card) {
    height: 100%;
  }
  .work-grid :global(.project-card .body) {
    padding: 1rem 1.1rem 1.2rem;
  }
  .work-grid :global(.project-card .card-title) {
    font-size: 1.25rem;
  }
  .work-grid :global(.project-card .desc) {
    font-size: 0.93rem;
  }

  /* GitHub activity */
  .gh {
    padding: clamp(1.25rem, 4vh, 2.5rem) 0 clamp(0.5rem, 2vh, 1.25rem);
  }

  /* 04 — AI, applied */
  .ai {
    padding-top: clamp(3.5rem, 9vh, 6rem);
  }
  .ai-list {
    border-top: 1px solid var(--border-strong);
  }
  .ai-row {
    display: grid;
    grid-template-columns: 3.2rem minmax(0, 1fr);
    gap: 1rem;
    padding: 1.35rem 0;
    border-bottom: 1px solid var(--border);
  }
  .ai-index {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.1em;
    color: var(--accent-2);
    padding-top: 0.45rem;
  }
  .ai-row h3 {
    font-size: 1.4rem;
    margin-bottom: 0.35rem;
  }
  .ai-row p {
    max-width: 54ch;
    margin-bottom: 0.5rem;
  }
  .ai-row a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .ai-row a:hover {
    text-decoration: underline;
  }

  /* 05 — Contact */
  .contact-band {
    padding: clamp(3.5rem, 9vh, 6rem) 0 clamp(2rem, 5vh, 3rem);
  }
  .contact-panel {
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: clamp(1.6rem, 3vw, 2.8rem);
    background: var(--surface);
    background-image: linear-gradient(
      135deg,
      color-mix(in srgb, var(--pastel-peach) 34%, var(--surface)),
      color-mix(in srgb, var(--pastel-lilac) 30%, var(--surface))
    );
    box-shadow: var(--shadow);
  }
  .contact-panel h2 {
    font-size: clamp(1.9rem, 3.2vw, 2.8rem);
    max-width: 18ch;
  }
  .contact-panel .lead {
    max-width: 50ch;
  }
  .contact-panel .eyebrow {
    color: var(--ink);
  }

  @media (max-width: 900px) {
    .journey::before {
      display: none;
    }
    .col {
      width: 100%;
      padding-left: 15vw;
      padding-right: 15vw;
    }
    .work .col,
    .gh .col {
      padding-left: 7vw;
      padding-right: 7vw;
    }
    .hero {
      min-height: calc(100svh - var(--header-h));
      display: block;
      padding: 34svh 0 3rem;
    }
    /* Paper plates keep copy legible over the fixed scene on phones. */
    .xp > .sec-head.col,
    .ai > .col {
      width: 84vw;
      margin-inline: 8vw;
      padding: 1.4rem 1.35rem 1.3rem;
      background: color-mix(in srgb, var(--bg) 90%, transparent);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
    }
    .ai > .col {
      padding-bottom: 0.6rem;
    }
    .work .sec-head {
      padding: 1.3rem 1.25rem 1.2rem;
      background: color-mix(in srgb, var(--bg) 90%, transparent);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      margin-bottom: 1.1rem;
    }
    .hero h1 {
      font-size: clamp(2.25rem, 10.5vw, 3.2rem);
    }
    .role {
      font-size: 0.875rem;
      letter-spacing: 0.04em;
    }
    .positioning-tag {
      font-size: 0.7rem;
      letter-spacing: 0.1em;
    }
    .hero .lead {
      font-size: 1rem;
      line-height: 1.58;
    }
    .ctas {
      gap: 0.6rem;
      margin-top: 1.5rem;
    }
    .ctas .btn {
      min-height: 2.75rem;
      padding: 0.55rem 1.1rem;
      font-size: 0.9rem;
    }
    .cue {
      margin-top: 1.8rem;
      font-size: 0.72rem;
      letter-spacing: 0.1em;
    }
    .sec-head h2 {
      max-width: none;
    }
    .xp-card {
      padding: 1.3rem 1.2rem;
    }
    .xp-stack:global(.is-live) .xp-pin {
      top: 17vh;
    }
    .work-stack:global(.is-live) .work-pin {
      top: 11.5vh;
    }
    /* Two compact cards side by side so a whole row fits one phone viewport. */
    .work-grid {
      gap: 0.6rem;
    }
    .work-grid :global(.project-card .body) {
      padding: 0.7rem 0.65rem 0.8rem;
    }
    .work-grid :global(.project-card .card-meta) {
      font-size: 0.68rem;
      gap: 0.15rem 0.45rem;
      margin-bottom: 0.45rem;
    }
    .work-grid :global(.project-card .card-title) {
      font-size: 1.02rem;
      line-height: 1.12;
      margin-bottom: 0.4rem;
    }
    .work-grid :global(.project-card .desc) {
      font-size: 0.8rem;
      line-height: 1.45;
      margin-bottom: 0.6rem;
    }
    .work-grid :global(.project-card .tags) {
      gap: 0.25rem;
      margin-bottom: 0.55rem;
    }
    .work-grid :global(.project-card .tag) {
      font-size: 0.7rem;
      padding: 0.18rem 0.42rem;
    }
    .work-grid :global(.project-card .status-strip) {
      font-size: 0.72rem;
      gap: 0.3rem 0.4rem;
      margin-bottom: 0.55rem;
    }
    .work-grid :global(.project-card .badge) {
      font-size: 0.7rem;
      letter-spacing: 0.03em;
      line-height: 1.35;
      padding: 0.22rem 0.45rem;
      white-space: normal;
      max-width: 100%;
    }
    .work-grid :global(.project-card .links) {
      gap: 0.35rem 0.6rem;
      padding-top: 0.6rem;
    }
    .work-grid :global(.project-card .links a),
    .work-grid :global(.project-card .affordance) {
      font-size: 0.76rem;
    }
    .ai-row {
      grid-template-columns: 2.2rem minmax(0, 1fr);
      gap: 0.6rem;
    }
    .contact-panel {
      padding: 1.4rem 1.25rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cue-dot,
    .trail-arrow {
      animation: none;
    }
  }
</style>
