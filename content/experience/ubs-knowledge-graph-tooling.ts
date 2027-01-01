import type { CaseStudy } from '../../src/lib/types';

export default {
  slug: 'ubs-knowledge-graph-tooling',
  company: 'UBS Business Solutions',
  role: 'Associate Director (Tech Engineer)',
  timeframe: 'Aug 2025 – Present',
  startSort: '2025-08',
  location: 'Pune, India',
  summary:
    'Upgraded a SvelteKit SSR app from Svelte 3 to Svelte 5 and built frontend tools on an enterprise knowledge graph: SPARQL queries rendered as interactive SvelteFlow visualisations, plus AI-enablement tools for exploring structured enterprise data.',
  bullets: [
    'Upgraded a SvelteKit SSR application from Svelte 3 to Svelte 5, applying modern component patterns and improving maintainability, performance and developer experience while learning SvelteKit in a production environment.',
    'Built frontend capabilities on top of an enterprise Knowledge Graph, working with UI architects and data engineers to query graph databases with SPARQL and render complex relationships via interactive SvelteFlow visualisations.',
    'Contributed to AI-enablement initiatives by building human-facing tools for teams to explore, validate and understand structured enterprise data used downstream in analytics and AI workflows.'
  ],
  technologies: ['Svelte 5', 'SvelteKit (SSR)', 'TypeScript', 'SPARQL', 'SvelteFlow', 'Knowledge graphs'],
  needsReview: false,
  body: `Upgraded a SvelteKit SSR app from Svelte 3 to 5 and built tools on an enterprise knowledge graph.

Approach: SPARQL query layer, SvelteFlow visualisations, validation-focused exploration tools.

Result: better maintainability and performance; graph relationships navigable; AI-enablement tooling.

Lessons: major migrations are product changes. Graph data needs navigable visualisation.`,
  outcomes: [
    'SvelteKit SSR upgraded from Svelte 3 to Svelte 5.',
    'SPARQL queries rendered as interactive SvelteFlow visualisations.',
    'AI-enablement tools for exploring and validating structured enterprise data.'
  ]
} satisfies CaseStudy;
