import type { CaseStudy } from '../../src/lib/types';

export default {
  slug: 'ubs-knowledge-graph-tooling',
  company: 'UBS Business Solutions',
  role: 'Associate Director (Tech Engineer)',
  timeframe: 'Aug 2025 – Present',
  startSort: '2025-08',
  location: 'Pune, India',
  summary:
    'Upgraded a SvelteKit SSR application from Svelte 3 to Svelte 5 and built frontend capabilities on an enterprise knowledge graph — SPARQL queries rendered as interactive SvelteFlow visualisations, plus AI-enablement tools for exploring structured enterprise data.',
  bullets: [
    'Upgraded a SvelteKit SSR application from Svelte 3 to Svelte 5, applying modern component patterns and improving maintainability, performance and developer experience while learning SvelteKit in a production environment.',
    'Built frontend capabilities on top of an enterprise Knowledge Graph, working with UI architects and data engineers to query graph databases with SPARQL and render complex relationships via interactive SvelteFlow visualisations.',
    'Contributed to AI-enablement initiatives by building human-facing tools for teams to explore, validate and understand structured enterprise data used downstream in analytics and AI workflows.'
  ],
  technologies: ['Svelte 5', 'SvelteKit (SSR)', 'TypeScript', 'SPARQL', 'SvelteFlow', 'Knowledge graphs'],
  needsReview: true,
  body: `## Product context

The work sits in two connected areas: a SvelteKit server-rendered application used by enterprise teams, and frontend capabilities layered on an enterprise knowledge graph that other teams use downstream for analytics and AI workflows. The knowledge graph work is collaborative by design — UI architects and data engineers define what should be queryable, and the frontend makes it explorable by people.

## Responsibilities & ownership

- Led the Svelte 3 → Svelte 5 upgrade of the SvelteKit SSR application, choosing the migration order and component patterns so the codebase became more maintainable and performant, and developer experience improved.
- Built the SPARQL-backed query and SvelteFlow visualisation capabilities, translating graph relationships into interactive diagrams non-specialists can navigate.
- Contributed human-facing tools for AI-enablement work: interfaces for exploring, validating and understanding structured enterprise data before it feeds analytics and AI pipelines.

## Technical challenges

- Migrating a production SSR application across a major framework version without breaking rendering or behaviour, while learning SvelteKit deeply enough to do it well in production.
- Turning SPARQL results — graph-shaped, deeply nested data — into visualisations that stay legible as relationships grow complex.
- Designing exploration tools that help people *validate* data, not just view it, so downstream AI/analytics work starts from understood inputs.

## Architecture & implementation approach

At a high level: the SvelteKit SSR app renders the experience; a query layer translates user intent into SPARQL against the graph database; results are normalised into node/edge models for SvelteFlow. AI-enablement tools reuse the same query and visualisation primitives with validation-focused presentation. No proprietary code, screenshots or internal data are included here — only the shape of the work.

## Collaboration & leadership

The knowledge-graph work is explicitly cross-functional: UI architects and data engineers define the data model and query patterns, and the frontend owns how relationships are presented and explored. The migration also doubled as hands-on SvelteKit learning in a real production environment.

## Outcomes

Verified from my resume: a Svelte 3 → Svelte 5 production upgrade with improved maintainability, performance and developer experience; working SPARQL + SvelteFlow frontend capabilities on the enterprise knowledge graph; AI-enablement tools used to explore, validate and understand structured enterprise data. This role is ongoing.

## Lessons learned

- Major-version migrations are safest when treated as a product change, not a mechanical rewrite: patterns, rendering and developer experience all need deliberate decisions.
- Graph data only becomes useful when the visualisation makes relationships navigable; raw query results are not an interface.`,
  architecture: {
    layers: [
      {
        title: 'Experience',
        items: [
          { label: 'SvelteKit SSR', note: 'Svelte 5', accent: true },
          { label: 'SvelteFlow', note: 'interactive relationship diagrams' }
        ]
      },
      {
        title: 'Query layer',
        items: [{ label: 'SPARQL', note: 'graph database queries', accent: true }]
      },
      {
        title: 'Data',
        items: [{ label: 'Enterprise knowledge graph', note: 'feeds analytics & AI workflows' }]
      }
    ]
  },
  outcomes: [
    'SvelteKit SSR application upgraded from Svelte 3 to Svelte 5 with improved maintainability, performance and developer experience.',
    'Frontend capabilities on the enterprise knowledge graph: SPARQL queries rendered as interactive SvelteFlow visualisations.',
    'AI-enablement tools for exploring, validating and understanding structured enterprise data.'
  ]
} satisfies CaseStudy;
