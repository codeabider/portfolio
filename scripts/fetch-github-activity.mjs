#!/usr/bin/env node
// Refresh the GitHub activity snapshot rendered by GitHubActivity.svelte.
//
// Runs at build time (GitHub Actions: before `npm run check`, and on a daily
// schedule) and writes a typed TS module so the site stays fully static — no
// runtime API calls, no third-party embeds, no keys in the browser.
//
// Sources (public data only):
//   - https://github.com/users/<login>/contributions  (public contribution
//     calendar HTML fragment: per-day date, level 0–4 and tooltip count)
//   - https://api.github.com/users/<login>            (public repos, join year)
//   - https://api.github.com/users/<login>/events/public (recent public events)
// GITHUB_TOKEN is optional; when present (as in Actions) it only raises the
// API rate limit. If the calendar cannot be fetched the existing snapshot is
// left untouched and the script exits 0, so a deploy never fails because of
// GitHub being slow or rate-limiting.
//
// Usage: node scripts/fetch-github-activity.mjs [--login codeabider] [--strict]

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/lib/github-activity.ts');
const args = process.argv.slice(2);
const LOGIN =
  (args.includes('--login') ? args[args.indexOf('--login') + 1] : process.env.GITHUB_LOGIN) || 'codeabider';
const STRICT = args.includes('--strict');
const TOKEN = process.env.GITHUB_TOKEN || '';
const UA = 'portfolio-activity-snapshot (+https://github.com/codeabider/portfolio)';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, headers = {}) {
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9', ...headers },
        signal: AbortSignal.timeout(20000)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (error) {
      lastError = error;
      if (attempt === 0) await sleep(800);
    }
  }
  throw lastError;
}

function parseCalendar(html) {
  const tooltips = new Map();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    tooltips.set(m[1], m[2].trim());
  }
  const days = [];
  for (const m of html.matchAll(/<td\b[^>]*\bclass="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g)) {
    const tag = m[0];
    const date = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const level = /\bdata-level="(\d)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (!date || level === undefined) continue;
    const tip = (id && tooltips.get(id)) || '';
    const countMatch = /(\d[\d,]*)\s+contributions?\s+on/.exec(tip);
    const count = countMatch ? Number(countMatch[1].replace(/,/g, '')) : 0;
    days.push([date, Number(level), count]);
  }
  days.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return days;
}

function mapEvent(event) {
  const repoFull = event.repo?.name ?? '';
  const repo = repoFull.split('/')[1] ?? repoFull;
  const p = event.payload ?? {};
  const commits = p.size ?? (Array.isArray(p.commits) ? p.commits.length : 0);
  let text = '';
  switch (event.type) {
    case 'PushEvent':
      text = commits > 1 ? `Pushed ${commits} commits to ${repo}` : `Pushed to ${repo}`;
      break;
    case 'CreateEvent':
      text =
        p.ref_type === 'repository'
          ? `Created repository ${repo}`
          : `Created ${p.ref_type || 'ref'}${p.ref ? ` ${p.ref}` : ''} in ${repo}`;
      break;
    case 'DeleteEvent':
      text = `Deleted ${p.ref_type || 'ref'}${p.ref ? ` ${p.ref}` : ''} in ${repo}`;
      break;
    case 'PullRequestEvent':
      text = `${p.action === 'closed' && p.pull_request?.merged ? 'Merged' : `${(p.action || 'updated').charAt(0).toUpperCase()}${(p.action || 'updated').slice(1)}`} pull request${p.number ? ` #${p.number}` : ''} in ${repo}`;
      break;
    case 'IssuesEvent':
      text = `${(p.action || 'updated').charAt(0).toUpperCase()}${(p.action || 'updated').slice(1)} issue${p.issue?.number ? ` #${p.issue.number}` : ''} in ${repo}`;
      break;
    case 'ReleaseEvent':
      text = `Published release${p.release?.tag_name ? ` ${p.release.tag_name}` : ''} in ${repo}`;
      break;
    case 'WatchEvent':
      text = `Starred ${repo}`;
      break;
    case 'ForkEvent':
      text = `Forked ${repo}`;
      break;
    default:
      return null;
  }
  return {
    text,
    repo: repoFull,
    repoName: repo,
    at: String(event.created_at || '').slice(0, 10),
    commits: event.type === 'PushEvent' ? commits : 0
  };
}

function recentEvents(events) {
  // Collapse repeated identical events ("Pushed to X" on several days) into
  // one row with a count and the latest date; keep the newest six rows.
  const rows = new Map();
  for (const e of events) {
    const item = mapEvent(e);
    if (!item) continue;
    const row = rows.get(item.text);
    if (row) {
      row.count += 1;
      if (item.at < row.first) row.first = item.at;
    } else {
      rows.set(item.text, { ...item, count: 1, first: item.at });
    }
  }
  return [...rows.values()].slice(0, 6);
}

// Push events in the public feed no longer carry commit counts, so count them
// properly: for each repository active in the window, list commits since the
// window start (one request each, up to five repositories).
async function countCommits(events, apiHeaders) {
  const windowDays = 30;
  const cutoff = Date.now() - windowDays * 24 * 3600 * 1000;
  const sinceIso = new Date(cutoff).toISOString();
  const candidates = new Map();
  for (const e of events) {
    if (Date.parse(e.created_at) < cutoff) continue;
    if (!['PushEvent', 'PullRequestEvent', 'CreateEvent', 'ReleaseEvent'].includes(e.type)) continue;
    const name = e.repo?.name;
    if (!name || candidates.has(name)) continue;
    candidates.set(name, String(e.created_at).slice(0, 10));
  }
  const repos = [];
  for (const [name, eventDay] of [...candidates.entries()].slice(0, 5)) {
    try {
      const commits = JSON.parse(
        await get(
          `https://api.github.com/repos/${name}/commits?since=${encodeURIComponent(sinceIso)}&per_page=100`,
          apiHeaders
        )
      );
      if (!Array.isArray(commits) || commits.length === 0) continue;
      const last = commits
        .map((c) => String(c.commit?.author?.date ?? c.commit?.committer?.date ?? '').slice(0, 10))
        .sort()
        .pop();
      repos.push({ name, repoName: name.split('/')[1] ?? name, commits: commits.length, last: last || eventDay });
      await sleep(120);
    } catch (error) {
      console.warn(`[github-activity] commits for ${name} unavailable: ${error.message}`);
    }
  }
  repos.sort((a, b) => b.commits - a.commits);
  return { windowDays, total: repos.reduce((sum, r) => sum + r.commits, 0), repos };
}

async function main() {
  console.log(`[github-activity] fetching contributions for ${LOGIN}…`);
  const html = await get(`https://github.com/users/${encodeURIComponent(LOGIN)}/contributions`);
  const days = parseCalendar(html);
  const total = days.reduce((sum, d) => sum + d[2], 0);
  if (days.length < 300 || !days[0] || !days[days.length - 1]) {
    throw new Error(`unexpected contribution calendar (${days.length} days)`);
  }

  const apiHeaders = { accept: 'application/vnd.github+json' };
  if (TOKEN) apiHeaders.authorization = `Bearer ${TOKEN}`;

  let publicRepos = null;
  let joinedYear = null;
  try {
    const user = JSON.parse(await get(`https://api.github.com/users/${encodeURIComponent(LOGIN)}`, apiHeaders));
    if (typeof user.public_repos === 'number') publicRepos = user.public_repos;
    if (user.created_at) joinedYear = Number(String(user.created_at).slice(0, 4)) || null;
  } catch (error) {
    console.warn(`[github-activity] profile stats unavailable: ${error.message}`);
  }

  let commits = { windowDays: 30, total: 0, repos: [] };
  let recent = [];
  try {
    const events = JSON.parse(
      await get(`https://api.github.com/users/${encodeURIComponent(LOGIN)}/events/public?per_page=100`, apiHeaders)
    );
    if (Array.isArray(events)) {
      recent = recentEvents(events);
      commits = await countCommits(events, apiHeaders);
    }
  } catch (error) {
    console.warn(`[github-activity] public events unavailable: ${error.message}`);
  }

  const snapshot = {
    login: LOGIN,
    profileUrl: `https://github.com/${LOGIN}`,
    generatedAt: new Date().toISOString(),
    publicRepos,
    joinedYear,
    year: {
      total,
      from: days[0][0],
      to: days[days.length - 1][0],
      activeDays: days.filter((d) => d[2] > 0).length,
      bestDay: days.reduce((best, d) => (d[2] > best[2] ? d : best), days[0])
    },
    days,
    commits,
    recent
  };

  const out = `// Generated by scripts/fetch-github-activity.mjs — do not edit by hand.
// Refreshed on every deploy and by the daily schedule in
// .github/workflows/deploy.yml. If GitHub is unreachable the previous
// snapshot is kept.

/** [date (YYYY-MM-DD), level 0–4, contribution count] */
export type GitHubDay = [string, number, number];

export type GitHubActivity = {
  login: string;
  profileUrl: string;
  generatedAt: string;
  publicRepos: number | null;
  joinedYear: number | null;
  year: {
    total: number;
    from: string;
    to: string;
    activeDays: number;
    bestDay: GitHubDay;
  };
  days: GitHubDay[];
  commits: {
    windowDays: number;
    total: number;
    repos: { name: string; repoName: string; commits: number; last: string }[];
  };
  recent: {
    text: string;
    repo: string;
    repoName: string;
    at: string;
    first: string;
    count: number;
    commits: number;
  }[];
};

export const githubActivity: GitHubActivity = ${JSON.stringify(snapshot, null, 2)};
`;
  writeFileSync(OUT, out);
  console.log(
    `[github-activity] wrote ${days.length} days, ${total} contributions, ${commits.total} commits in ${commits.repos.length} recent repos, ${recent.length} events`
  );
}

main().catch((error) => {
  console.error(`[github-activity] failed: ${error.message}`);
  if (STRICT) process.exitCode = 1;
  else console.error('[github-activity] keeping the previous snapshot; continuing.');
});
