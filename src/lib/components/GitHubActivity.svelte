<script lang="ts">
  import { onMount } from 'svelte';
  import { githubActivity as activity, type GitHubDay } from '$lib/github-activity';

  // Rendered from the build-time snapshot (scripts/fetch-github-activity.mjs).
  // No runtime requests: GitHub Actions refreshes the snapshot on every deploy
  // and on a daily schedule, so the panel stays current without a backend,
  // token or third-party embed on the page.
  const cells = activity.days;
  const total = activity.year.total;
  const activeDays = activity.year.activeDays;
  const best = activity.year.bestDay;
  const weeks = Math.ceil(
    (new Date(`${activity.year.from}T00:00:00Z`).getUTCDay() + cells.length) / 7
  );

  // Calendar slots in column-major order (Sunday-first weeks, like GitHub).
  type Slot = { key: string; day: GitHubDay | null };
  const lead = new Date(`${activity.year.from}T00:00:00Z`).getUTCDay();
  const slots: Slot[] = [];
  for (let i = 0; i < weeks * 7; i++) {
    const idx = i - lead;
    slots.push({ key: `d${i}`, day: idx >= 0 && idx < cells.length ? (cells[idx] ?? null) : null });
  }

  // Month labels sit above the week column where that month begins; the
  // leading partial month is skipped when only a few of its days are shown.
  const monthLabels: { key: string; label: string; col: number; span: number }[] = [];
  {
    const byMonth: { key: string; firstIdx: number; count: number }[] = [];
    cells.forEach(([date], idx) => {
      const key = date.slice(0, 7);
      const last = byMonth[byMonth.length - 1];
      if (last && last.key === key) last.count += 1;
      else byMonth.push({ key, firstIdx: idx, count: 1 });
    });
    for (const info of byMonth) {
      if (info.firstIdx === 0 && info.count < 15) continue;
      const col = Math.floor((lead + info.firstIdx) / 7) + 1;
      monthLabels.push({
        key: info.key,
        label: new Date(`${info.key}-01T00:00:00Z`).toLocaleString('en-US', {
          month: 'short',
          timeZone: 'UTC'
        }),
        col,
        span: col < weeks ? 2 : 1
      });
    }
  }

  // On phones the heatmap keeps roughly 10px cells and scrolls horizontally;
  // start at the most recent weeks.
  let calScroll: HTMLDivElement | undefined = $state();
  onMount(() => {
    const el = calScroll;
    if (el) el.scrollLeft = el.scrollWidth;
  });

  function dayLabel(iso: string, withYear = true): string {
    return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      ...(withYear ? { year: 'numeric' } : {}),
      timeZone: 'UTC'
    });
  }
  function countLabel(iso: string, count: number, level: number): string {
    void level;
    if (!count) return `No contributions on ${dayLabel(iso)}`;
    return `${count} contribution${count === 1 ? '' : 's'} on ${dayLabel(iso)}`;
  }
  const commits = activity.commits;
  const topCommits = commits.repos[0]?.commits ?? 0;
  const refreshed = new Date(activity.generatedAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
  const repoWord = commits.repos.length === 1 ? 'repository' : 'repositories';
  const heatmapLabel = `Contribution heatmap for ${dayLabel(activity.year.from)} to ${dayLabel(activity.year.to)}: ${total} contributions across ${activeDays} active days.`;
</script>

<div class="gh-panel">
  <header class="gh-head">
    <div class="gh-title-block">
      <p class="eyebrow">GitHub — live from the profile</p>
      <h2 id="gh-title">{total} contributions in the last year</h2>
      <p class="gh-sub">
        {activeDays} active days{best && best[2] > 0
          ? ` · busiest day ${dayLabel(best[0])} with ${best[2]}`
          : ''}{activity.publicRepos !== null
          ? ` · ${activity.publicRepos} public repositories`
          : ''}{activity.joinedYear ? ` · on GitHub since ${activity.joinedYear}` : ''}
      </p>
    </div>
    <a class="btn gh-cta" href={activity.profileUrl} target="_blank" rel="noopener noreferrer">
      github.com/{activity.login} ↗
    </a>
  </header>

  <div class="gh-cal-wrap">
    <div class="cal-days" aria-hidden="true">
      <span>Mon</span>
      <span>Wed</span>
      <span>Fri</span>
    </div>
    <div class="cal-main">
      <div class="cal-scroll" bind:this={calScroll}>
        <div class="cal-inner">
          <div class="cal-months" style={`--weeks:${weeks}`} aria-hidden="true">
            {#each monthLabels as month (month.key)}
              <span style={`grid-column:${month.col} / span ${month.span}`}>{month.label}</span>
            {/each}
          </div>
          <div class="cal-grid" role="img" aria-label={heatmapLabel}>
            {#each slots as slot (slot.key)}
              {#if slot.day}
                <span
                  class="cal-cell lvl-{slot.day[1]}"
                  title={countLabel(slot.day[0], slot.day[2], slot.day[1])}
                ></span>
              {:else}
                <span class="cal-cell is-blank"></span>
              {/if}
            {/each}
          </div>
        </div>
      </div>
      <div class="cal-legend" aria-hidden="true">
        <span>Less</span>
        <span class="cal-cell lvl-0"></span>
        <span class="cal-cell lvl-1"></span>
        <span class="cal-cell lvl-2"></span>
        <span class="cal-cell lvl-3"></span>
        <span class="cal-cell lvl-4"></span>
        <span>More</span>
      </div>
    </div>
  </div>

  {#if commits.total > 0 || activity.recent.length}
    <div class="gh-activity">
      {#if commits.total > 0}
        <div class="gh-commits">
          <h3>
            Created {commits.total} commit{commits.total === 1 ? '' : 's'} in {commits.repos.length}
            {repoWord}
            <span>· last {commits.windowDays} days</span>
          </h3>
          {#each commits.repos as repo (repo.name)}
            <div class="gh-repo-row">
              <a href={`https://github.com/${repo.name}`} target="_blank" rel="noopener noreferrer"
                >{repo.name}</a
              >
              <span class="gh-repo-count">{repo.commits} commits</span>
              <span class="gh-bar" aria-hidden="true">
                <span
                  style={`width:${Math.max(6, Math.round((repo.commits / Math.max(1, topCommits)) * 100))}%`}
                ></span>
              </span>
            </div>
          {/each}
        </div>
      {/if}
      {#if activity.recent.length}
        <ul class="gh-recent" aria-label="Recent public GitHub activity">
          {#each activity.recent as item (item.text)}
            <li>
              <span class="gh-dot" aria-hidden="true"></span>
              <span class="gh-recent-text">
                {item.text}{#if item.count > 1}<span class="gh-count"> ×{item.count}</span>{/if}
              </span>
              <time datetime={item.at}>{dayLabel(item.at, false)}</time>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/if}

  <p class="gh-foot">
    Snapshot refreshed {refreshed} from the public GitHub profile — contributions, public events and commits.
    Rebuilt on every deploy and daily by GitHub Actions.
  </p>
</div>

<style>
  .gh-panel {
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: clamp(1.3rem, 2.6vw, 2.2rem);
    background: linear-gradient(165deg, var(--surface), var(--surface-2));
    box-shadow: var(--shadow);
  }
  .gh-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem 1.5rem;
    flex-wrap: wrap;
  }
  .gh-title-block {
    min-width: 0;
    flex: 1 1 20rem;
  }
  .gh-head .eyebrow {
    margin-bottom: 0.6rem;
  }
  .gh-head h2 {
    font-size: clamp(1.55rem, 2.6vw, 2.2rem);
    margin-bottom: 0.45rem;
    max-width: 22ch;
  }
  .gh-sub {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.02em;
    color: var(--muted);
    max-width: 60ch;
  }
  .gh-cta {
    min-height: 2.6rem;
    padding: 0.5rem 1rem;
    font-size: 0.88rem;
    flex: none;
  }

  .gh-cal-wrap {
    display: flex;
    gap: 0.55rem;
    margin-top: 1.4rem;
  }
  .cal-days {
    flex: none;
    width: 2rem;
    display: grid;
    grid-template-rows: repeat(7, 1fr);
    padding-top: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--muted);
  }
  .cal-days span:nth-child(1) {
    grid-row: 2;
  }
  .cal-days span:nth-child(2) {
    grid-row: 4;
  }
  .cal-days span:nth-child(3) {
    grid-row: 6;
  }
  .cal-main {
    flex: 1;
    min-width: 0;
  }
  .cal-scroll {
    overflow-x: auto;
    scrollbar-width: none;
  }
  .cal-scroll::-webkit-scrollbar {
    display: none;
  }
  .cal-inner {
    min-width: 0;
  }
  .cal-months {
    display: grid;
    grid-template-columns: repeat(var(--weeks), minmax(0, 1fr));
    height: 1.5rem;
    align-items: start;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
  }
  .cal-grid {
    display: grid;
    grid-template-rows: repeat(7, auto);
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: clamp(2px, 0.32vw, 4px);
  }
  .cal-cell {
    display: block;
    aspect-ratio: 1;
    border-radius: 3px;
    background: var(--surface-3);
  }
  .cal-cell.is-blank {
    background: transparent;
  }
  .cal-cell.lvl-1 {
    background: color-mix(in srgb, var(--accent-2) 26%, var(--surface-2));
  }
  .cal-cell.lvl-2 {
    background: color-mix(in srgb, var(--accent-2) 48%, var(--surface-2));
  }
  .cal-cell.lvl-3 {
    background: color-mix(in srgb, var(--accent-2) 74%, var(--surface-2));
  }
  .cal-cell.lvl-4 {
    background: var(--accent-2);
  }
  .cal-legend {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.3rem;
    margin-top: 0.6rem;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--muted);
  }
  .cal-legend::before {
    content: 'Contribution calendar';
    margin-right: auto;
    letter-spacing: 0.04em;
  }
  .cal-legend .cal-cell {
    width: 11px;
    height: 11px;
    aspect-ratio: auto;
  }

  .gh-activity {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    gap: 1.2rem 2rem;
    margin-top: 1.5rem;
    padding-top: 1.3rem;
    border-top: 1px solid var(--border);
  }
  .gh-activity > :only-child {
    grid-column: 1 / -1;
  }
  .gh-commits h3 {
    font-family: var(--font-body);
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0;
    color: var(--ink);
    margin: 0 0 0.8rem;
  }
  .gh-commits h3 span {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
    margin-left: 0.35rem;
  }
  .gh-repo-row {
    display: grid;
    grid-template-columns: max-content auto minmax(2.5rem, 1fr);
    align-items: center;
    gap: 0.4rem 0.75rem;
    padding: 0.28rem 0;
    font-size: 0.9rem;
  }
  .gh-repo-row a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .gh-repo-row a:hover {
    text-decoration: underline;
  }
  .gh-repo-count {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--muted);
    white-space: nowrap;
  }
  .gh-bar {
    display: block;
    height: 7px;
    border-radius: 999px;
    background: var(--surface-3);
    overflow: hidden;
  }
  .gh-bar span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--accent-2), var(--accent));
  }
  .gh-recent {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.45rem;
  }
  .gh-recent li {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 0.55rem;
    font-size: 0.9rem;
    color: var(--ink-2);
  }
  .gh-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--coral-pop);
    align-self: center;
  }
  .gh-count {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--accent-2);
    margin-left: 0.3rem;
  }
  .gh-recent time {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--muted);
    white-space: nowrap;
  }
  .gh-foot {
    margin: 1.3rem 0 0;
    font-size: 0.78rem;
    color: var(--muted);
    max-width: 70ch;
  }

  @media (max-width: 760px) {
    .cal-days {
      display: none;
    }
    .cal-inner {
      min-width: 560px;
    }
    .cal-months span:nth-child(even) {
      display: none;
    }
    .cal-legend {
      justify-content: flex-start;
      flex-wrap: wrap;
    }
    .cal-legend::before {
      content: none;
    }
    .gh-activity {
      grid-template-columns: 1fr;
    }
    .gh-head h2 {
      max-width: none;
    }
    .gh-repo-row {
      grid-template-columns: minmax(0, 1fr) auto;
    }
    .gh-repo-row a {
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .gh-bar {
      grid-column: 1 / -1;
    }
    .gh-head .eyebrow {
      font-size: 0.74rem;
    }
  }
</style>
