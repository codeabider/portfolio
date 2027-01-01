<script lang="ts">
  import { onMount, tick } from 'svelte';
  import Seo from '$lib/components/Seo.svelte';
  import SkillTree from '$lib/components/SkillTree.svelte';
  import TrailIcon from '$lib/components/TrailIcon.svelte';
  import TrailScene from '$lib/components/TrailScene.svelte';
  import {
    stopNumber,
    trailChapters,
    trailFinish,
    trailHero,
    trailStops,
    type TrailChapter
  } from '../../../content/skills';
  import { withBase } from '$lib/paths';
  import { buildTimeline, clamp, holdCenter, positionAt } from '$lib/trail/ride';

  // Timeline of the ride, in viewport heights: a hold zone per stop (the stop
  // is centred and still so it can be read) separated by a linear pan. The
  // skill-tree checkpoint gets the longest hold.
  const HOLDS = [0.35, 0.42, 0.42, 0.42, 0.42, 0.9, 0.5];
  const TRANSITION = 0.8;
  const timeline = buildTimeline(HOLDS, TRANSITION);
  const lastStop = trailStops.length - 1;
  const totalYears = trailChapters.reduce((sum, c) => sum + (c.years ?? 0), 0);

  // Total years a skill has by the end of a given chapter (used for ordering).
  function skillTotalYears(skill: string, upToChapter: number): number {
    return trailChapters
      .slice(0, upToChapter + 1)
      .reduce((sum, chapter) => sum + (chapter.skills?.includes(skill) ? (chapter.years ?? 0) : 0), 0);
  }

  // Actual years for display: progressive for normal chapters, but for the
  // last chapter we freeze the pre-last-org total so the projected (yellow)
  // bar can show the full last-org duration behind it.
  function actualYears(skill: string, chapterIndex: number, x: number): number {
    if (chapterIndex === trailChapters.length - 1) {
      return skillTotalYears(skill, chapterIndex - 1);
    }
    return skillYears(skill, chapterIndex, x);
  }

  // Years a skill has accumulated up to the current scroll position.
  // Common skills carry their previous-org years and only grow during orgs
  // where they are used; newly acquired skills start at 0 in their org.
  function skillYears(skill: string, upToChapter: number, x: number): number {
    let years = 0;
    for (let i = 0; i <= upToChapter; i++) {
      const chapter = trailChapters[i];
      if (!chapter?.skills?.includes(skill)) continue;
      const start = i + 1;
      const end = i + 2;
      const duration = chapter.years ?? 0;
      if (x >= end) years += duration;
      else if (x > start) years += duration * (x - start);
    }
    return years;
  }
  // Ride mode is opt-in from JS: the default CSS is the stacked story (mobile,
  // no-JS, reduced motion). `ride` switches on the pinned horizontal stage.
  let trail: HTMLDivElement | undefined = $state();
  let stage: HTMLDivElement | undefined = $state();
  let track: HTMLDivElement | undefined = $state();
  let ride = $state(false);
  let current = $state(0);
  let yearLabel = $state(2016);

  // Non-reactive controller state (shared with goTo / anchor + focus handlers).
  let docTop = 0;
  let xNow = $state(0);
  let suppressFocusRescue = false;

  function headingId(index: number): string {
    const id = trailStops[index]?.id ?? 'start';
    return id === 'start' ? 'skills-h' : `${id}-h`;
  }

  // Explicit user-driven jump (HUD dots, skip link, back-to-start, initial
  // hash). Never called from scroll handlers; scrolling itself stays native.
  function goTo(
    index: number,
    { focus = false, instant = false }: { focus?: boolean; instant?: boolean } = {}
  ) {
    if (!ride) return;
    const i = clamp(index, 0, lastStop);
    const top = docTop + holdCenter(i, timeline) * window.innerHeight;
    window.scrollTo({ top, behavior: instant ? 'instant' : 'smooth' });
    if (focus) {
      const heading = document.getElementById(headingId(i));
      suppressFocusRescue = true;
      heading?.focus({ preventScroll: true });
      suppressFocusRescue = false;
    }
  }

  onMount(() => {
    document.body.classList.add('skills-route');
    const node = trail;
    const scene = stage;
    const rail = track;
    if (!node || !scene || !rail) {
      return () => document.body.classList.remove('skills-route');
    }

    // Ride mode only where every stop is measured to fit the pinned stage
    // (checked at 1024×768, 1280×720, 1366×768 and 1440×900) and motion is allowed.
    const wide = window.matchMedia(
      '(min-width: 1024px) and (min-height: 736px), (min-width: 1200px) and (min-height: 720px)'
    );
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let disposed = false;

    const measure = () => {
      if (!ride) return;
      const vh = window.innerHeight;
      node.style.height = `${Math.round(vh * (timeline.total + 1))}px`;
      docTop = node.getBoundingClientRect().top + window.scrollY;
    };

    // Passive scroll-linked visuals only: reads scrollY, writes CSS variables
    // on the stage (`--x` panel position, `--dusk` / `--night` washes) and the
    // current stop index. Never writes scroll position.
    const update = () => {
      raf = 0;
      if (!ride) return;
      const vh = window.innerHeight;
      const units = clamp((window.scrollY - docTop) / vh, 0, timeline.total);
      const x = positionAt(units, timeline);
      xNow = x;
      scene.style.setProperty('--x', x.toFixed(4));
      scene.style.setProperty('--dusk', clamp((x - 3.6) / 1.6, 0, 1).toFixed(3));
      scene.style.setProperty('--night', clamp((x - 4.9) / 1.0, 0, 1).toFixed(3));
      const index = Math.round(x);
      if (index !== current) current = index;

      // Year counter: slide centres are at x=1,2,3,4,5.
      // Year at each slide centre: 2016, 2018, 2022, 2025, 2027.
      let yr = 2016;
      if (x <= 1) yr = 2016;
      else if (x <= 2) yr = 2016 + 2 * (x - 1);
      else if (x <= 3) yr = 2018 + 4 * (x - 2);
      else if (x <= 4) yr = 2022 + 3 * (x - 3);
      else if (x <= 5) yr = 2025 + 2 * (x - 4);
      else yr = 2027;
      yearLabel = Math.min(2027, Math.max(2016, Math.round(yr)));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onResize = () => {
      if (ride) measure();
      schedule();
    };

    const applyHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const index = trailStops.findIndex((stop) => stop.id === id);
      if (index >= 0) goTo(index, { instant: true });
    };

    const syncMode = async () => {
      const shouldRide = wide.matches && !reduced.matches;
      if (shouldRide === ride) {
        if (ride) {
          measure();
          schedule();
        }
        return;
      }
      ride = shouldRide;
      await tick();
      if (disposed) return;
      if (ride) {
        measure();
        applyHash();
        update();
      } else {
        node.style.removeProperty('height');
        scene.style.removeProperty('--x');
        scene.style.removeProperty('--dusk');
        scene.style.removeProperty('--night');
        xNow = 0;
        current = 0;
      }
    };

    // In ride mode, in-page anchors ride the timeline instead of jumping to the
    // stage (all slides share the same document position).
    const onAnchorClick = (event: MouseEvent) => {
      if (!ride) return;
      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor || !node.contains(anchor)) return;
      const id = anchor.getAttribute('href')!.slice(1);
      const index = trailStops.findIndex((stop) => stop.id === id);
      if (index < 0) return;
      event.preventDefault();
      goTo(index, { focus: anchor.dataset.focus === 'target' });
    };

    // Keyboard rescue: tabbing (or a screen reader) into a slide that is not
    // the one on screen pans the ride to that slide's hold.
    const onFocusIn = (event: FocusEvent) => {
      if (!ride || suppressFocusRescue) return;
      const slide = (event.target as HTMLElement | null)?.closest?.('.slide') as HTMLElement | null;
      if (!slide || !rail.contains(slide)) return;
      const index = Number(slide.dataset.stop);
      if (!Number.isInteger(index)) return;
      if (Math.round(xNow) === index) return;
      goTo(index, { instant: true });
    };

    node.addEventListener('click', onAnchorClick);
    rail.addEventListener('focusin', onFocusIn);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    wide.addEventListener('change', syncMode);
    reduced.addEventListener('change', syncMode);

    void syncMode();

    return () => {
      document.body.classList.remove('skills-route');
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      node.removeEventListener('click', onAnchorClick);
      rail.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      wide.removeEventListener('change', syncMode);
      reduced.removeEventListener('change', syncMode);
      node.style.removeProperty('height');
      scene.style.removeProperty('--x');
      scene.style.removeProperty('--dusk');
      scene.style.removeProperty('--night');
    };
  });
</script>

<Seo
  title="Skills, Harshdeep Bilaiya"
  description="Ten years of frontend as a weekend ride: Cognizant, Globant, Nagarro and UBS, with a gamified skill tree built from the resume."
  path="/skills/"
/>

{#snippet chapterSlide(chapter: TrailChapter, stopIndex: number, chapterIndex: number)}
  <section
    class="slide slide-chapter"
    id={chapter.id}
    data-stop={stopIndex}
    aria-labelledby={`${chapter.id}-h`}
    style={`--slide: ${stopIndex};`}
  >
    <div class="slide-inner chapter-grid">
      <article class="paper chapter-card">
        {#if chapter.id === 'ubs'}
          <svg class="org-logo" aria-hidden="true" viewBox="0 0 181 64" style="--svgicon2-col-icon-brand: #e63946; --svgicon2-col-icon-primary: #000000;">
            <use href={withBase('/images/orgs/ubs-sprite.svg#size-responsive')}></use>
          </svg>
        {:else}
          <img class="org-logo" src={withBase(`/images/orgs/${chapter.id}.svg`)} alt={chapter.company} loading="lazy" />
        {/if}
        {#if chapterIndex % 2 === 0}
          <svg class="card-floaty balloon" viewBox="0 0 60 90" aria-hidden="true">
            <ellipse cx="30" cy="28" rx="22" ry="26" fill="#ef8a76" stroke="#3b1e45" stroke-width="2.5" />
            <ellipse cx="24" cy="22" rx="6" ry="8" fill="#fff9ea" opacity="0.35" />
            <line x1="16" y1="48" x2="22" y2="62" stroke="#3b1e45" stroke-width="1.5" />
            <line x1="44" y1="48" x2="38" y2="62" stroke="#3b1e45" stroke-width="1.5" />
            <line x1="24" y1="52" x2="20" y2="62" stroke="#3b1e45" stroke-width="1.5" />
            <line x1="36" y1="52" x2="40" y2="62" stroke="#3b1e45" stroke-width="1.5" />
            <rect x="20" y="62" width="20" height="12" rx="3" fill="#f6ce8e" stroke="#3b1e45" stroke-width="2" />
          </svg>
        {:else}
          <svg class="card-floaty kite" viewBox="0 0 60 70" aria-hidden="true">
            <polygon points="30,4 56,30 30,56 4,30" fill="#7cbf9f" stroke="#3b1e45" stroke-width="2.5" stroke-linejoin="round" />
            <line x1="30" y1="4" x2="30" y2="56" stroke="#fff9ea" stroke-width="2" />
            <line x1="4" y1="30" x2="56" y2="30" stroke="#fff9ea" stroke-width="2" />
            <path d="M30 56 Q42 72 52 88" stroke="#e9836c" stroke-width="2" fill="none" stroke-linecap="round" />
          </svg>
        {/if}
        {#if chapter.skills?.length}
          <ul class="skill-bars" aria-label="Skills accumulated up to this company">
            {#each [...new Set(trailChapters.slice(0, chapterIndex + 1).flatMap((c) => c.skills ?? []))].sort((a, b) => skillTotalYears(b, chapterIndex) - skillTotalYears(a, chapterIndex)) as skill (skill)}
              <li class={`skill-bar-row ${!trailChapters.slice(0, chapterIndex).some((c) => c.skills?.includes(skill)) ? 'is-new' : ''}`}>
                <span class={`skill-name ${!trailChapters.slice(0, chapterIndex).some((c) => c.skills?.includes(skill)) ? 'is-new' : ''}`}>{skill}</span>
                <span class="xp-bar" aria-hidden="true">
                  {#if chapterIndex === trailChapters.length - 1 && chapter.skills?.includes(skill)}
                    <span class="xp-projected" style={`--w: ${Math.max(6, Math.round((skillTotalYears(skill, chapterIndex) / totalYears) * 100))}%`}></span>
                  {/if}
                  <span class="xp-fill" style={`--w: ${Math.max(6, Math.round((actualYears(skill, chapterIndex, xNow) / totalYears) * 100))}%`}></span>
                </span>
                <span class="skill-count">{actualYears(skill, chapterIndex, xNow).toFixed(1)}/{totalYears}</span>
              </li>
            {/each}
          </ul>
        {/if}
        <a class="text-link" href={withBase(chapter.caseStudy.href)}>
          {chapter.caseStudy.label} <span aria-hidden="true">→</span>
        </a>
      </article>
    </div>
  </section>
{/snippet}

<div class={'trail' + (ride ? ' is-ride' : '')} bind:this={trail}>
  <div class="trail-stage" bind:this={stage}>
    <TrailScene year={yearLabel} />

    <div class="trail-track" bind:this={track}>
      <!-- 01 · Start line -->
      <section class="slide slide-start" id="start" data-stop="0" aria-labelledby="skills-h" style="--slide: 0;">
        <div class="slide-inner start-grid">
          <div class="start-copy">
            <p class="eyebrow">{trailHero.eyebrow}</p>
            <h1 id="skills-h" tabindex="-1">{trailHero.title}</h1>
            <p class="lead">{trailHero.lead}</p>
            <div class="ctas">
              <a class="btn btn-primary" href="#skill-tree" data-focus="target">
                {trailHero.skillsCta} <span aria-hidden="true">↓</span>
              </a>
              <a class="btn" href={withBase('/experience/')}>{trailHero.experienceCta}</a>
            </div>
            <p class="cue" aria-hidden="true">
              <span class="cue-track"><span class="cue-dot"></span></span>
              <span>{trailHero.cue}, {trailHero.cueHint}</span>
            </p>
          </div>
          <aside class="player-card" aria-label="Player profile">
            <p class="card-label">{trailHero.player.label}</p>
            <p class="player-name">{trailHero.player.name}</p>
            <p class="player-role">{trailHero.player.role} · {trailHero.player.location}</p>
            <p class="player-level">
              <span class="level-badge">{trailHero.player.level}</span>
              <span>{trailHero.player.levelNote}</span>
            </p>
            <hr class="player-rule" />
            <p class="card-label">{trailHero.player.offClockLabel}</p>
            <ul class="offclock">
              {#each trailHero.player.offClock as tag (tag.label)}
                <li>
                  <span class="tag-icon"><TrailIcon name={tag.icon} size={20} /></span>
                  {tag.label}
                </li>
              {/each}
            </ul>
          </aside>
        </div>
      </section>

      <!-- 02–05 · Cognizant, Globant, Nagarro, UBS -->
      {#each trailChapters as chapter, i (chapter.id)}
        {@render chapterSlide(chapter, i + 1, i)}
      {/each}

      <!-- 06 · Checkpoint: the skill tree, after the journey -->
      <section
        class="slide slide-skills"
        id="skill-tree"
        data-stop="5"
        aria-labelledby="skill-tree-h"
        style="--slide: 5;"
      >
        <div class="slide-inner skills-inner">
          <SkillTree />
        </div>
      </section>

      <!-- 07 · Finish line -->
      <section class="slide slide-finish" id="finish" data-stop="6" aria-labelledby="finish-h" style="--slide: 6;">
        <div class="slide-inner finish-grid">
          <article class="paper finish-card">
            <p class="kicker">{trailFinish.kicker}</p>
            <h2 id="finish-h" tabindex="-1">{trailFinish.title}</h2>
            <p class="story finish-lead">{trailFinish.lead}</p>
            <div class="ctas finish-ctas">
              <a class="btn btn-primary" href={withBase('/experience/')}>Read the full experience</a
              >
              <a class="btn" href={withBase('/projects/')}>Selected work</a>
              <a class="btn" href={withBase('/contact/')}>Get in touch</a>
              <a class="back-top" href="#start" data-focus="target">
                {trailFinish.backToStart} <span aria-hidden="true">↑</span>
              </a>
            </div>
          </article>

        </div>
      </section>
    </div>

    <!-- Ride HUD: only rendered visible in ride mode (hidden in stacked mode). -->
    <nav class="hud" aria-label="Story stops" aria-hidden={!ride}>
      <span class="hud-count">{stopNumber(current)}</span>
      <span class="hud-label">{trailStops[current].label}</span>
      <span class="hud-dots">
        {#each trailStops as stop, i (stop.id)}
          <button
            type="button"
            class={'hud-dot' + (i === current ? ' is-on' : '') + (i < current ? ' is-past' : '')}
            aria-current={i === current ? 'step' : undefined}
            aria-label={`Go to stop ${i + 1}: ${stop.label}`}
            onclick={() => goTo(i)}
          >
            <span class="hud-dot-mark" aria-hidden="true"></span>
          </button>
        {/each}
      </span>
    </nav>
  </div>
</div>

<style>
  .trail {
    --trail-gutter: max(1.5rem, calc((100vw - 1120px) / 2));
    --trail-road-h: clamp(76px, 13.5vh, 124px);
    position: relative;
  }
  .trail-stage {
    position: relative;
  }
  .trail-track {
    position: relative;
    z-index: 1;
  }

  /* ---------- stacked story (default: mobile, no-JS, reduced motion) ---------- */
  .slide {
    padding: 2rem 1.25rem 0;
    /* Native anchor jumps (stacked mode / no-JS) land below the fixed header. */
    scroll-margin-top: calc(var(--header-h) + 12px);
  }
  .slide-inner {
    width: min(1120px, 100%);
    margin-inline: auto;
  }
  .slide-start {
    padding-top: clamp(1.75rem, 4vw, 3rem);
  }
  .slide-finish {
    padding-bottom: 1rem;
  }
  .start-grid,
  .chapter-grid,
  .finish-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
  .chapter-grid,
  .finish-grid {
    gap: 0.9rem;
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .chapter-card {
    position: relative;
    width: 100%;
    max-width: 760px;
    margin: 0 auto;
    justify-self: center;
    padding: clamp(0.85rem, 1.8vh, 1.7rem) clamp(1.2rem, 2vw, 2rem);
    overflow: visible;
  }
  .card-floaty {
    position: absolute;
    top: -5rem;
    left: 50%;
    width: clamp(4rem, 7vw, 6rem);
    height: auto;
    filter: drop-shadow(0 4px 6px rgba(59, 30, 69, 0.16));
    pointer-events: none;
    animation: card-float 6s ease-in-out infinite;
  }
  @keyframes card-float {
    0%,
    100% {
      transform: translateX(-50%) translateY(0) rotate(0deg);
    }
    50% {
      transform: translateX(-50%) translateY(-8px) rotate(6deg);
    }
  }
  .org-logo {
    height: clamp(2rem, 4vh, 3rem);
    width: auto;
    max-width: 12rem;
    object-fit: contain;
  }
  .skill-bars {
    list-style: none;
    padding: 0;
    margin: 1rem 0 0;
    display: grid;
    gap: 0.6rem;
    width: min(46rem, 100%);
  }
  .skill-bar-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 7rem 2.2rem;
    gap: 0.6rem;
    align-items: center;
    font-size: 0.85rem;
  }
  .skill-name {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }



  .skill-bar-row.is-new .skill-name,
  .skill-bar-row.is-new .skill-count {
    color: var(--accent-2);
    font-style: italic;
    font-weight: 600;
  }
  .skill-bar-row.is-new .xp-fill {
    background: var(--accent-2);
  }
  .skill-bar-row.is-new .xp-bar {
    background: color-mix(in srgb, var(--accent-2) 18%, var(--surface));
  }

  .xp-projected {
    position: absolute;
    inset: 0 auto 0 0;
    width: var(--w);
    height: 100%;
    border-radius: 999px;
    background: var(--pastel-butter);
    z-index: 0;
  }
  .xp-bar {
    position: relative;
    height: 0.5rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 12%, var(--surface));
    overflow: hidden;
  }
  .xp-fill {
    position: absolute;
    inset: 0 auto 0 0;
    height: 100%;
    width: var(--w, 0%);
    border-radius: 999px;
    background: var(--accent);
    z-index: 1;
  }
  .skill-count {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--muted);
    text-align: right;
  }

  .chapter-card {
    position: relative;
    width: 100%;
    max-width: 760px;
    margin: 0 auto;
    justify-self: center;
    padding: clamp(0.85rem, 1.8vh, 1.7rem) clamp(1.2rem, 2vw, 2rem);
    overflow: visible;
  }
  .card-floaty {
    position: absolute;
    top: -5rem;
    left: 50%;
    width: clamp(4rem, 7vw, 6rem);
    height: auto;
    filter: drop-shadow(0 4px 6px rgba(59, 30, 69, 0.16));
    pointer-events: none;
    animation: card-float 6s ease-in-out infinite;
  }
  @keyframes card-float {
    0%,
    100% {
      transform: translateX(-50%) translateY(0) rotate(0deg);
    }
    50% {
      transform: translateX(-50%) translateY(-8px) rotate(6deg);
    }
  }
  .org-logo {
    height: clamp(2rem, 4vh, 3rem);
    width: auto;
    max-width: 12rem;
    object-fit: contain;
  }
  .skill-bars {
    list-style: none;
    padding: 0;
    margin: 1rem 0 0;
    display: grid;
    gap: 0.6rem;
    width: min(46rem, 100%);
  }
  .skill-bar-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 7rem 2.2rem;
    gap: 0.6rem;
    align-items: center;
    font-size: 0.85rem;
  }
  .skill-name {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }



  .skill-bar-row.is-new .skill-name,
  .skill-bar-row.is-new .skill-count {
    color: var(--accent-2);
    font-style: italic;
    font-weight: 600;
  }
  .skill-bar-row.is-new .xp-fill {
    background: var(--accent-2);
  }
  .skill-bar-row.is-new .xp-bar {
    background: color-mix(in srgb, var(--accent-2) 18%, var(--surface));
  }

  .xp-projected {
    position: absolute;
    inset: 0 auto 0 0;
    width: var(--w);
    height: 100%;
    border-radius: 999px;
    background: var(--pastel-butter);
    z-index: 0;
  }
  .xp-bar {
    position: relative;
    height: 0.5rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 12%, var(--surface));
    overflow: hidden;
  }
  .xp-fill {
    position: absolute;
    inset: 0 auto 0 0;
    height: 100%;
    width: var(--w, 0%);
    border-radius: 999px;
    background: var(--accent);
    z-index: 1;
  }
  .skill-count {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--muted);
    text-align: right;
  }

  .paper {
    background: color-mix(in srgb, var(--surface) 95%, transparent);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: clamp(1.3rem, 2.2vw, 2.1rem);
    box-shadow: var(--shadow);
    min-width: 0;
  }

  .kicker {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0 0 0.55rem;
  }
  .card-label {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0 0 0.55rem;
  }

  /* hero */
  .start-copy h1 {
    font-size: clamp(2.3rem, 7vw, 4rem);
    margin-bottom: 0.8rem;
  }
  .start-copy .lead {
    max-width: 56ch;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.7rem;
    margin-top: 1.4rem;
  }
  .cue {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    margin: 1.35rem 0 0;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .cue-track {
    position: relative;
    width: 2px;
    height: 30px;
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
    height: 12px;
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
      transform: translateY(32px);
      opacity: 0;
    }
  }

  .player-card {
    align-self: center;
    padding: clamp(1.2rem, 2vw, 1.7rem);
    border-radius: var(--radius-lg);
    background: color-mix(in srgb, var(--surface) 94%, transparent);
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    min-width: 0;
  }
  .player-name {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.5rem;
    letter-spacing: -0.02em;
    color: var(--ink);
    margin: 0 0 0.15rem;
    line-height: 1.1;
  }
  .player-role {
    font-size: 0.95rem;
    color: var(--ink-2);
    margin: 0 0 0.7rem;
  }
  .player-level {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--muted);
    margin: 0;
  }
  .level-badge {
    padding: 0.24rem 0.62rem;
    border-radius: 999px;
    background: var(--accent);
    color: var(--accent-ink);
    font-weight: 700;
    letter-spacing: 0.06em;
  }
  .player-rule {
    border: 0;
    border-top: 1px dashed var(--border-strong);
    margin: 0.9rem 0 0.8rem;
  }
  .offclock {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }
  .offclock li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-weight: 500;
    color: var(--ink);
    font-size: 0.98rem;
  }
  .tag-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border-radius: 10px;
    background: color-mix(in srgb, var(--pastel-mint) 55%, var(--surface));
    color: var(--accent);
    border: 1px solid var(--border);
  }
  .offclock li:nth-child(2) .tag-icon {
    background: color-mix(in srgb, var(--pastel-lilac) 60%, var(--surface));
    color: var(--accent-2);
  }
  .offclock li:nth-child(3) .tag-icon {
    background: color-mix(in srgb, var(--pastel-peach) 60%, var(--surface));
    color: var(--coral);
  }

  /* chapter cards */
  .chapter-card h2 {
    font-size: clamp(1.65rem, 2.8vw, 2.3rem);
    margin-bottom: 0.15rem;
  }
  .role-line {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.05em;
    color: var(--accent-2);
    margin: 0 0 0.8rem;
  }
  .story {
    font-size: 1.02rem;
    line-height: 1.58;
    max-width: 64ch;
    margin-bottom: 0.7rem;
  }
  .loot {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0.85rem 0 0.5rem;
    padding: 0.75rem 0 0;
    border-top: 1px dashed var(--border-strong);
  }
  .loot-chip {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    line-height: 1.3;
    letter-spacing: 0.02em;
    padding: 0.28rem 0.62rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--pastel-butter) 42%, var(--surface));
    border: 1px solid var(--border);
    color: var(--ink-2);
  }
  .text-link {
    margin-top: 1rem;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 2.5rem;
    font-weight: 600;
    color: var(--accent);
    text-decoration: none;
  }
  .text-link:hover {
    text-decoration: underline;
  }

  .achv-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: center;
    padding: clamp(1.2rem, 2vw, 1.6rem);
    border-radius: var(--radius-lg);
    background: linear-gradient(
      150deg,
      color-mix(in srgb, var(--pastel-butter) 72%, var(--surface)),
      color-mix(in srgb, var(--pastel-peach) 58%, var(--surface))
    );
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    overflow: hidden;
    min-width: 0;
  }
  .achv-card .card-label {
    color: var(--ink-2);
  }
  .medallion {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.3rem;
    height: 3.3rem;
    border-radius: 50%;
    background: var(--accent);
    color: var(--accent-ink);
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--surface) 55%, transparent);
    margin: 0.45rem 0 0.8rem;
  }
  .achv-value {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: clamp(2.3rem, 3.4vw, 3.3rem);
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--ink);
    margin: 0 0 0.35rem;
  }
  .achv-caption {
    font-size: 0.98rem;
    line-height: 1.45;
    color: var(--ink-2);
    margin: 0 0 0.9rem;
    max-width: 28ch;
  }
  .achv-foot {
    margin: auto 0 0;
    padding-top: 0.6rem;
    border-top: 1px solid var(--border);
    width: 100%;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* skill-tree slide */
  .slide-skills {
    padding-top: 2.5rem;
  }
  .skills-inner {
    padding: clamp(0.85rem, 1.8vh, 1.7rem) clamp(1.2rem, 2vw, 2rem);
    background: color-mix(in srgb, var(--surface) 95%, transparent);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow);
  }

  /* finish slide */
  .finish-card {
    padding: clamp(0.9rem, 2vh, 1.7rem) clamp(1.2rem, 2.2vw, 2rem);
  }
  .finish-card .kicker {
    margin-bottom: 0.35rem;
  }
  .finish-card h2 {
    font-size: clamp(1.6rem, 2vh + 1.05rem, 2.45rem);
    margin-bottom: 0.25rem;
  }
  .finish-lead {
    font-size: 0.95rem;
    margin-bottom: 0.6rem;
  }
  .strengths {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(0.3rem, 0.6vh, 0.5rem) 1.2rem;
  }
  .strengths li {
    display: grid;
    grid-template-columns: 0.55rem minmax(0, 1fr);
    gap: 0.55rem;
    align-items: start;
  }
  .strength-dot {
    width: 7px;
    height: 7px;
    margin-top: 0.42rem;
    border-radius: 50%;
    background: var(--coral-pop);
  }
  .strengths p {
    font-size: 0.84rem;
    line-height: 1.38;
    margin: 0;
    color: var(--ink-2);
  }
  .also {
    font-size: 0.86rem;
    line-height: 1.45;
    color: var(--ink-2);
    border-top: 1px dashed var(--border-strong);
    padding-top: clamp(0.35rem, 0.8vh, 0.55rem);
    margin: clamp(0.45rem, 1vh, 0.75rem) 0 0;
  }
  .also-label {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
    margin-right: 0.3rem;
    white-space: nowrap;
  }
  .finish-ctas {
    margin-top: clamp(0.55rem, 1.2vh, 0.9rem);
    gap: 0.55rem;
  }
  .finish-ctas .btn {
    min-height: 2.6rem;
    padding: 0.5rem 1.15rem;
  }
  .back-top {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 2.5rem;
    padding: 0 0.5rem;
    font-weight: 600;
    color: var(--accent);
    text-decoration: none;
  }
  .back-top:hover {
    text-decoration: underline;
  }
  .route-card {
    display: flex;
    flex-direction: column;
    align-self: stretch;
    padding: clamp(0.9rem, 2vh, 1.7rem) clamp(1.1rem, 1.8vw, 1.6rem);
  }
  .route-card .card-label {
    margin-bottom: 0.4rem;
  }
  .route-offclock {
    margin-top: auto;
    padding-top: clamp(0.4rem, 0.9vh, 0.75rem);
    border-top: 1px dashed var(--border-strong);
  }
  .offclock-inline {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
  }
  .offclock-inline li {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.14rem 0.55rem 0.14rem 0.2rem;
    border-radius: 999px;
    background: var(--control-bg);
    border: 1px solid var(--border);
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--ink);
    line-height: 1.2;
  }
  .offclock-inline .tag-icon {
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 7px;
  }
  .route {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .route li {
    display: grid;
    grid-template-columns: 5.6rem minmax(0, 1fr);
    gap: 0.15rem 0.7rem;
    padding: clamp(0.28rem, 0.65vh, 0.55rem) 0;
    border-top: 1px dashed var(--border);
  }
  .route li:first-child {
    border-top: 0;
    padding-top: 0;
  }
  .route li:last-child {
    padding-bottom: 0;
  }
  .route-years {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.03em;
    color: var(--accent-2);
    padding-top: 0.16rem;
    white-space: nowrap;
  }
  .route-title {
    display: block;
    font-weight: 600;
    color: var(--ink);
    font-size: 0.92rem;
    line-height: 1.22;
  }
  .route-org {
    display: block;
    font-size: 0.82rem;
    color: var(--muted);
    line-height: 1.3;
  }

  /* HUD (hidden until ride mode turns it on) */
  .hud {
    display: none;
  }

  /* Programme headings are focused programmatically after an in-page jump. */
  .slide h1:focus,
  .slide h2:focus {
    outline: none;
  }

  /* ---------- wider screens: two-column cards (stacked or ride) ---------- */
  @media (min-width: 900px) {
    .start-grid {
      grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
      gap: clamp(1.2rem, 2.4vw, 2.2rem);
      align-items: center;
    }
    .chapter-grid {
      grid-template-columns: 1fr;
      gap: clamp(1rem, 2vw, 1.6rem);
      align-items: center;
      justify-items: center;
    }
    .finish-grid {
      grid-template-columns: 1fr;
      gap: clamp(1rem, 2vw, 1.6rem);
      align-items: center;
      justify-items: center;
    }
    .strengths {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .slide-start {
      padding-top: clamp(2rem, 5vw, 4rem);
    }
    .slide {
      padding-inline: var(--trail-gutter);
    }
  }

  /* ---------- ride mode (JS: JS + motion allowed + ≥960×700) ---------- */
  .trail.is-ride {
    margin-top: calc(-1 * var(--header-h));
  }
  .trail.is-ride .trail-stage {
    position: sticky;
    top: 0;
    height: 100svh;
    overflow: clip;
  }
  .trail.is-ride .trail-track {
    display: flex;
    height: 100%;
    transform: translate3d(calc(var(--x, 0) * -100vw), 0, 0);
    will-change: transform;
  }
  .trail.is-ride .slide {
    flex: 0 0 100vw;
    width: 100vw;
    height: 100%;
    /* Bottom padding clears the road, the cyclist and the sky above them, so
       no card can cover the rider at any supported viewport height. */
    padding: calc(var(--header-h) + 100px) var(--trail-gutter)
      calc(var(--trail-road-h) * 0.3 + 15vh + 12px);
    display: flex;
    align-items: center;
    justify-content: center;
    transform-origin: center center;
    transform: scale(clamp(0.55, 1 - 0.45 * abs(var(--x, 0) - var(--slide, 0)), 1.25));
  }
  .trail.is-ride .slide-inner {
    width: min(1120px, 100%);
    max-height: 100%;
    margin-inline: auto;
  }
  .trail.is-ride .slide-start {
    padding-top: calc(var(--header-h) + 100px);
  }
  .trail.is-ride .start-copy h1 {
    font-size: clamp(2.2rem, 4.1vw, 3.8rem);
  }
  .trail.is-ride .start-copy .lead {
    font-size: clamp(0.98rem, 1.2vw, 1.1rem);
    line-height: 1.58;
  }
  .trail.is-ride .story {
    font-size: clamp(0.94rem, 1.1vw, 1.02rem);
    line-height: 1.56;
  }

  /* Night theme: light copy needs a dark plate over the pastel scene. */
  :global(:root[data-theme='night']) .trail.is-ride .slide-start .start-copy {
    padding: clamp(1.3rem, 2vw, 2rem);
    border-radius: var(--radius-lg);
    background: color-mix(in srgb, var(--surface) 92%, transparent);
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }
  .hud {
    align-items: center;
    gap: 0.5rem;
    height: 1.75rem;
  }
  .trail.is-ride .hud {
    position: absolute;
    z-index: 3;
    top: calc(var(--header-h) + 12px);
    right: var(--trail-gutter);
    display: flex;
    padding: 0.2rem 0.35rem 0.2rem 0.8rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--bg) 82%, transparent);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    border: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--ink);
    white-space: nowrap;
  }
  .hud-count {
    color: var(--accent-2);
  }
  .hud-label {
    color: var(--ink);
    min-width: 5.5rem;
  }
  .hud-dots {
    display: inline-flex;
    align-items: center;
    gap: 0.05rem;
    margin-left: 0.15rem;
  }
  .hud-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
  }
  .hud-dot-mark {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    border: 1.5px solid var(--border-strong);
    background: transparent;
    transition:
      width var(--dur-2) var(--ease-out),
      height var(--dur-2) var(--ease-out),
      background-color var(--dur-2) var(--ease-out);
  }
  .hud-dot.is-past .hud-dot-mark {
    background: color-mix(in srgb, var(--accent-2) 55%, transparent);
    border-color: transparent;
  }
  .hud-dot.is-on .hud-dot-mark {
    width: 12px;
    height: 12px;
    background: var(--coral-pop);
    border-color: var(--coral-pop);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--coral-pop) 24%, transparent);
  }
  .hud-dot:hover .hud-dot-mark {
    border-color: var(--accent);
  }

  @media (max-width: 899px) {
    .slide-skills {
      padding-inline: 0.75rem;
    }
    .trail:not(.is-ride) .skills-inner {
      padding: 1.15rem 1rem 1.2rem;
    }
    .finish-ctas .btn {
      flex: 1 1 auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cue-dot {
      animation: none;
    }
  }
</style>
