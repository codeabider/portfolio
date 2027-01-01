<script lang="ts">
  import {
    RANK_LEVEL,
    SKILL_RANKS,
    SKILL_YEARS_MAX,
    skillBranches,
    skillTreeCopy,
    type SkillRank
  } from '../../../content/skills';
  import TrailIcon from './TrailIcon.svelte';

  // The gamified chart on the Skills tab: every skill from the resume's
  // TECHNICAL SKILLS table as a leaf on one of four branches, with rank pips
  // (1–4) and a years bar. Rank chips filter the tree; the live region
  // announces the result. No chart library: just HTML/CSS, readable without
  // JavaScript (all 12 skills are rendered in the prerendered HTML).

  type Filter = SkillRank | 'All';
  const ALL = 'All' as const;

  // Skills are ordered by rating (years) within each card, highest first.
  const sortedBranches = skillBranches.map((branch) => ({
    ...branch,
    skills: [...branch.skills].sort(
      (a, b) => RANK_LEVEL[b.rank] - RANK_LEVEL[a.rank] || b.yearsValue - a.yearsValue
    )
  }));
  const allSkills = sortedBranches.flatMap((branch) => branch.skills);
  const totalSkills = allSkills.length;
  const rankCount = (rank: SkillRank) => allSkills.filter((skill) => skill.rank === rank).length;

  let active = $state<Filter>(ALL);

  const visibleBranches = $derived(
    sortedBranches
      .map((branch) => ({
        ...branch,
        skills:
          active === ALL ? branch.skills : branch.skills.filter((skill) => skill.rank === active)
      }))
      .filter((branch) => branch.skills.length > 0)
  );
  const visibleCount = $derived(
    visibleBranches.reduce((count, branch) => count + branch.skills.length, 0)
  );
  const status = $derived(
    active === ALL
      ? `Showing all ${totalSkills} skills from the resume.`
      : `Showing ${visibleCount} ${active} ${visibleCount === 1 ? 'skill' : 'skills'} from the resume.`
  );
  const barWidth = (years: number) =>
    `${Math.max(6, Math.round((years / SKILL_YEARS_MAX) * 100))}%`;
  const pips = [0, 1, 2, 3];
</script>

<div class="skilltree">
  <p class="eyebrow">{skillTreeCopy.kicker}</p>

  <div class="tree-head">
    <div class="tree-title">
      <h2 id="skill-tree-h" tabindex="-1">{skillTreeCopy.title}</h2>
      <p class="lead">{skillTreeCopy.lead}</p>
    </div>
    <div class="chips" role="group" aria-label="Filter skills by resume rank">
      <button
        type="button"
        class={'chip' + (active === ALL ? ' is-on' : '')}
        aria-pressed={active === ALL}
        onclick={() => (active = ALL)}
      >
        All ranks <span class="chip-count">{totalSkills}</span>
      </button>
      {#each SKILL_RANKS as rank (rank)}
        <button
          type="button"
          class={'chip' + (active === rank ? ' is-on' : '')}
          aria-pressed={active === rank}
          onclick={() => (active = rank)}
        >
          {rank} <span class="chip-count">{rankCount(rank)}</span>
        </button>
      {/each}
    </div>
  </div>

  <p class="sr-status" aria-live="polite">{status}</p>

  <div class="tree">
    <div class="root-row">
      <span class="root">
        <span class="root-name">{skillTreeCopy.rootName}</span>
        <span class="root-meta">{skillTreeCopy.rootMeta}</span>
        <span class="root-level">{skillTreeCopy.rootLevel}</span>
      </span>
    </div>

    <div class={'branches' + (visibleBranches.length === 1 ? ' is-single' : '')}>
      {#each visibleBranches as branch (branch.id)}
        <div class="branch">
          <div class="hub">
            <span class="hub-icon"><TrailIcon name={branch.icon} size={20} /></span>
            <h3>{branch.title}</h3>
          </div>
          <ul class="leaves">
            {#each branch.skills as skill (skill.name)}
              <li class="leaf rank-{skill.rank.toLowerCase()}">
                <span class="leaf-name">{skill.name}</span>
                <div class="leaf-row leaf-sub">
                  <span class="rank-label">{skill.rank}</span>
                  <span class="pips" aria-hidden="true">
                    {#each pips as pip (pip)}
                      <span class={'pip' + (pip < RANK_LEVEL[skill.rank] ? ' is-on' : '')}></span>
                    {/each}
                  </span>
                  <span class="years">{skill.years}</span>
                </div>
                <span class="xp-bar" aria-hidden="true">
                  <span class="xp-fill" style={`--w: ${barWidth(skill.yearsValue)}`}></span>
                </span>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>

  <p class="legend">
    {skillTreeCopy.legend}
    <span class="legend-source">{skillTreeCopy.source}</span>
  </p>
</div>

<style>
  .skilltree {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .skilltree .eyebrow {
    margin-bottom: 0.25rem;
  }
  .tree-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 0.35rem 1.5rem;
    margin-bottom: clamp(0.32rem, 0.9vh, 0.8rem);
  }
  .tree-title {
    min-width: 0;
    flex: 1 1 100%;
  }
  .tree-title h2 {
    font-size: clamp(1.55rem, 2.2vh + 1.05rem, 2.35rem);
    line-height: 1.05;
    margin: 0 0 0.25rem;
  }
  .tree-title .lead {
    font-size: clamp(0.95rem, 1.25vw, 1.06rem);
    line-height: 1.5;
    max-width: none;
    margin: 0;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    padding-bottom: 0.15rem;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.35rem;
    padding: 0.35rem 0.8rem;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    background: var(--control-bg);
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.04em;
    line-height: 1;
    cursor: pointer;
    transition:
      background-color var(--dur-2) var(--ease-out),
      border-color var(--dur-2) var(--ease-out),
      color var(--dur-2) var(--ease-out),
      transform var(--dur-2) var(--ease-out);
  }
  .chip:hover {
    border-color: var(--accent);
    transform: translateY(-1px);
  }
  .chip.is-on {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--accent-ink);
  }
  .chip-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.45rem;
    height: 1.45rem;
    padding: 0 0.3rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--ink) 10%, transparent);
    font-size: 0.75rem;
    letter-spacing: 0;
  }
  .chip.is-on .chip-count {
    background: color-mix(in srgb, var(--accent-ink) 22%, transparent);
  }
  .sr-status {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  /* ---- the tree ---- */
  .tree {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 0;
  }
  .root-row {
    display: flex;
    justify-content: center;
  }
  .root {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.25rem 0.7rem;
    padding: clamp(0.26rem, 0.6vh, 0.42rem) 1rem clamp(0.26rem, 0.6vh, 0.42rem) 0.85rem;
    border-radius: 999px;
    background: var(--accent);
    color: var(--accent-ink);
    border: 1px solid var(--accent);
    box-shadow: 0 10px 24px var(--lift-shadow);
    line-height: 1.15;
  }
  .root-name {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.02rem;
    letter-spacing: -0.01em;
  }
  .root-meta {
    font-size: 0.8125rem;
    opacity: 0.88;
  }
  .root-level {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    padding: 0.16rem 0.5rem;
    border-radius: 999px;
    background: var(--accent-ink);
    color: var(--accent);
    font-weight: 700;
  }
  .branches {
    position: relative;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.65rem;
    width: 100%;
    padding-top: clamp(8px, 1.3vh, 12px);
  }
  .branches::before {
    content: '';
    position: absolute;
    top: 0;
    left: 11%;
    right: 11%;
    height: 2px;
    border-radius: 2px;
    background: var(--border-strong);
  }
  .branches.is-single::before {
    display: none;
  }
  .branch {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    max-width: 17.5rem;
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }
  .branch::before {
    content: '';
    position: absolute;
    top: calc(-1 * clamp(8px, 1.3vh, 12px));
    left: 50%;
    width: 2px;
    height: clamp(8px, 1.3vh, 12px);
    background: var(--border-strong);
    transform: translateX(-50%);
  }
  .hub {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    margin-bottom: clamp(0.22rem, 0.6vh, 0.45rem);
  }
  .hub-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.7rem;
    height: 1.7rem;
    border-radius: 9px;
    background: color-mix(in srgb, var(--pastel-lilac) 55%, var(--surface));
    border: 1px solid var(--border);
    color: var(--accent);
  }
  .branch:nth-child(2) .hub-icon {
    background: color-mix(in srgb, var(--pastel-sky) 60%, var(--surface));
    color: var(--accent-2);
  }
  .branch:nth-child(3) .hub-icon {
    background: color-mix(in srgb, var(--pastel-mint) 60%, var(--surface));
    color: var(--accent-2);
  }
  .branch:nth-child(4) .hub-icon {
    background: color-mix(in srgb, var(--pastel-peach) 60%, var(--surface));
    color: var(--coral);
  }
  .hub h3 {
    font-size: 0.98rem;
    letter-spacing: -0.01em;
    margin: 0;
    line-height: 1.15;
  }
  .leaves {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: clamp(0.26rem, 0.55vh, 0.42rem);
  }
  .leaf {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: clamp(0.08rem, 0.2vh, 0.18rem);
    padding: clamp(0.24rem, 0.58vh, 0.46rem) 0.66rem clamp(0.3rem, 0.74vh, 0.54rem);
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--surface);
    box-shadow: 0 8px 18px -14px rgba(59, 30, 69, 0.45);
    --tier: var(--accent);
    overflow: hidden;
  }

  .leaf-row {
    display: flex;
    align-items: center;
    gap: 0.32rem;
    min-width: 0;
  }
  .leaf-sub {
    line-height: 1.25;
  }
  .leaf-name {
    display: block;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.95rem;
    letter-spacing: -0.012em;
    line-height: 1.15;
    color: var(--ink);
    min-width: 0;
  }
  .years {
    flex: none;
    margin-left: auto;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--ink-2);
    white-space: nowrap;
  }
  /* Rank names stay as the resume writes them ("Intermediate", not
     "INTERMEDIATE") so the row fits a 4-column tree down to 1024px wide. */
  .rank-label {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.005em;
    color: var(--tier);
    font-weight: 600;
  }
  .pips {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    flex: none;
  }
  .pip {
    width: 7px;
    height: 7px;
    border-radius: 2px;
    transform: rotate(45deg);
    border: 1.5px solid var(--tier);
    opacity: 0.55;
  }
  .pip.is-on {
    background: var(--tier);
    opacity: 1;
  }
  .xp-bar {
    position: relative;
    display: block;
    height: 5px;
    margin-top: 0.04rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--ink) 9%, transparent);
    overflow: hidden;
  }
  .xp-fill {
    position: absolute;
    inset: 0 auto 0 0;
    width: var(--w);
    border-radius: 999px;
    background: linear-gradient(
      90deg,
      var(--tier),
      color-mix(in srgb, var(--tier) 55%, var(--pastel-butter))
    );
  }
  .legend {
    margin: clamp(0.34rem, 0.8vh, 0.6rem) 0 0;
    font-size: 0.8125rem;
    line-height: 1.38;
    color: var(--muted);
    text-align: center;
  }
  .legend-source {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink-2);
    margin-left: 0.35rem;
    white-space: nowrap;
  }

  @media (max-width: 899px) {
    .tree-head {
      align-items: flex-start;
    }
    .rank-label,
    .years {
      font-size: 0.875rem;
    }
    .chip {
      min-height: 2.75rem;
      font-size: 0.875rem;
    }
    .legend {
      font-size: 0.875rem;
    }
    .chips {
      padding-bottom: 0;
    }
    .branches {
      flex-direction: column;
      flex-wrap: nowrap;
      gap: 0.9rem;
      padding-top: 0;
      padding-left: 1.1rem;
    }
    .branches::before {
      top: 6px;
      bottom: 6px;
      left: 3px;
      right: auto;
      width: 2px;
      height: auto;
    }
    .branches.is-single::before {
      display: block;
    }
    .branch {
      max-width: none;
      flex: none;
    }
    .branch::before {
      top: 1.5rem;
      left: -0.79rem;
      width: 0.79rem;
      height: 2px;
      transform: none;
    }
    .hub {
      justify-content: flex-start;
      margin-bottom: 0.45rem;
    }
    .legend {
      text-align: left;
      margin-top: 0.9rem;
    }
  }
</style>
