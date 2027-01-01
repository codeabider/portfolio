<script lang="ts">
  import { profile, projects, caseStudies } from '$lib/content';
  import { withBase } from '$lib/paths';

  type Hit = { title: string; kind: string; href: string; snippet: string; score: number };

  const corpus = [
    {
      title: profile.name,
      kind: 'Profile',
      href: '/about/',
      text: `${profile.role}. ${profile.positioning} ${profile.summary}`
    },
    ...projects.map((p) => ({
      title: p.title,
      kind: 'Project',
      href: `/projects/${p.slug}/`,
      text: `${p.tagline} ${p.description} ${p.body} ${p.features.join(' ')} ${p.tags.join(' ')}`
    })),
    ...caseStudies.map((c) => ({
      title: `${c.company}, ${c.role}`,
      kind: 'Experience',
      href: `/experience/${c.slug}/`,
      text: `${c.summary} ${c.bullets.join(' ')} ${c.body} ${c.technologies.join(' ')}`
    }))
  ];

  let query = $state('');
  const hits = $derived.by(() => {
    const terms = query
      .toLowerCase()
      .split(/\s+/)
      .map((t) => t.trim())
      .filter((t) => t.length > 1);
    if (!terms.length) return [] as Hit[];
    return corpus
      .map((doc) => {
        const haystack = doc.text.toLowerCase();
        const score = terms.reduce((sum, term) => {
          let count = 0;
          let idx = haystack.indexOf(term);
          while (idx !== -1) {
            count += 1;
            idx = haystack.indexOf(term, idx + term.length);
          }
          return sum + count;
        }, 0);
        if (score === 0) return null;
        const first = terms
          .map((t) => haystack.indexOf(t))
          .filter((i) => i >= 0)
          .sort((a, b) => a - b)[0] ?? 0;
        const start = Math.max(0, first - 60);
        const snippet = doc.text.slice(start, start + 160).replace(/\s+/g, ' ').trim();
        return { title: doc.title, kind: doc.kind, href: doc.href, snippet, score };
      })
      .filter((h): h is Hit => Boolean(h))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  });
</script>

<section class="assistant" aria-labelledby="assistant-h">
  <div class="assistant-inner">
    <p class="eyebrow">Search</p>
    <h2 id="assistant-h">Search the portfolio</h2>
    <p class="lead">
      Keyword search across projects, experience and profile. Runs in your browser; nothing is sent
      anywhere.
    </p>
    <label class="assistant-label" for="assistant-q">Query</label>
    <input
      id="assistant-q"
      type="search"
      bind:value={query}
      placeholder="e.g. RAG, SvelteKit, accessibility"
      autocomplete="off"
    />
    {#if query.trim() && hits.length === 0}
      <p class="assistant-empty">No matches. Try another term.</p>
    {/if}
    {#if hits.length}
      <ul class="assistant-results">
        {#each hits as hit}
          <li>
            <a href={withBase(hit.href)}>
              <span class="assistant-kind">{hit.kind}</span>
              <strong>{hit.title}</strong>
              <span class="assistant-snippet">{hit.snippet}…</span>
            </a>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</section>

<style>
  .assistant {
    padding: 2rem 0;
  }
  .assistant-inner {
    max-width: 60ch;
  }
  .assistant-label {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    margin: 1rem 0 0.4rem;
  }
  input {
    width: 100%;
    min-height: 2.75rem;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--ink);
    font: inherit;
  }
  .assistant-empty {
    color: var(--muted);
    margin-top: 1rem;
  }
  .assistant-results {
    list-style: none;
    padding: 0;
    margin: 1.25rem 0 0;
    display: grid;
    gap: 0.75rem;
  }
  .assistant-results a {
    display: grid;
    gap: 0.35rem;
    padding: 0.9rem 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    text-decoration: none;
    color: var(--ink);
  }
  .assistant-results a:hover {
    border-color: var(--accent);
  }
  .assistant-kind {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
  }
  .assistant-snippet {
    color: var(--muted);
    font-size: 0.9rem;
  }
</style>