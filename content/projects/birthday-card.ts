import type { Project } from '../../src/lib/types';

export default {
  slug: 'birthday-card',
  title: 'Birthday Card',
  tagline: 'An interactive, multi-scene birthday experience in SvelteKit.',
  description:
    'A gated, personalised birthday journey — greeting reveal, cinematic sky, explorable solar system, choices, gifts and a final scene — with music and progress restore.',
  kind: 'Experiment',
  status: 'Live · interactive experience',
  timeframe: 'Dec 2026',
  role: 'Sole developer',
  featured: false,
  categories: ['Frontend', 'Experiments'],
  repoUrl: 'https://github.com/codeabider/birthday-card',
  demoUrl: 'https://codeabider.github.io/birthday-card/',
  tags: ['SvelteKit', 'Svelte 5', 'Runes', 'GitHub Pages'],
  stack: [
    { label: 'Frontend', items: ['SvelteKit', 'Svelte 5 runes', 'Static adapter'] },
    { label: 'Experience', items: ['Gated opening (BirthdayGate)', 'Persona via ?for= query', 'Progress / restore state'] },
    { label: 'Assets', items: ['Custom SVG/PNG decor', 'BirthdayMusic'] }
  ],
  gallery: [
    {
      src: '/images/projects/birthday-card/preview.jpg',
      srcSmall: '/images/projects/birthday-card/preview-720.jpg',
      width: 1440,
      height: 900,
      kind: 'screenshot',
      alt: 'Screenshot of the Birthday Card live site showing a cinematic filmstrip scene ("it\'s your time").',
      caption: 'Screenshot captured from the live site at codeabider.github.io/birthday-card (personalised with a sample ?for= name).'
    }
  ],
  body: `Birthday Card is a multi-scene birthday experience built with SvelteKit and Svelte 5 runes, deployed as a static site on GitHub Pages. It opens behind a BirthdayGate, personalises the recipient through a \`?for=\` query (persona state), and stages a flow with progress and restore so a refresh resumes where the visitor left off.

Scenes include a greeting reveal, a cinematic sky, a solar system with explorable bodies, "Choose Your Day" choices, gifts, a jar of lights and a retro reel, and a final scene — with decorations, BirthdayMusic and custom SVG/PNG decor assets throughout. State lives in runes-based modules (\`flow.svelte.js\`, \`persona.svelte.js\`).`,
  features: [
    'Gated opening (BirthdayGate) before the experience begins',
    'Recipient personalisation via ?for= query, stored in persona state',
    'Staged flow with progress and restore across refreshes',
    'Scenes: greeting reveal, cinematic sky, explorable solar system, "Choose Your Day", gifts / jar of lights / retro reel, final scene',
    'BirthdayMusic and custom SVG/PNG decor assets',
    'Svelte 5 runes state (flow.svelte.js, persona.svelte.js)',
    'Static adapter deployment on GitHub Pages'
  ],
  architecture: {
    layers: [
      {
        title: 'Entry',
        items: [
          { label: 'BirthdayGate', note: 'gated opening', accent: true },
          { label: 'Persona', note: '?for= query' },
          { label: 'Flow state', note: 'progress + restore' }
        ]
      },
      {
        title: 'Scenes',
        items: [
          { label: 'Greeting reveal' },
          { label: 'Cinematic sky / solar system', note: 'explorable bodies' },
          { label: 'Choices, gifts, jar of lights, retro reel' },
          { label: 'Final scene' }
        ]
      },
      {
        title: 'Presentation',
        items: [
          { label: 'SvelteKit + Svelte 5 runes' },
          { label: 'Custom SVG/PNG decor' },
          { label: 'BirthdayMusic' }
        ]
      }
    ]
  },
  dataFlow: [
    'The visitor arrives with an optional ?for= persona; the BirthdayGate opens the staged flow.',
    'Runes-based flow state tracks the current scene and restores progress after a refresh.',
    'Each scene renders its decor and music; choices (e.g. "Choose Your Day") branch the journey.',
    'The final scene closes the experience; the static build serves it from GitHub Pages.'
  ],
  contribution: ['Sole developer: scenes, state, decor, music integration and static deployment.'],
  decisions: [
    {
      title: 'Persona via ?for= query',
      body: 'A shareable link personalises the experience without a backend or database.',
      tradeoff: 'Names travel in the URL — fine for a birthday card, not for private data.'
    },
    {
      title: 'Progress and restore in runes state',
      body: 'Persisting flow progress means a refresh resumes the scene instead of restarting the whole experience.',
      tradeoff: 'Restore state must be validated when returning to older links.'
    },
    {
      title: 'Static adapter for GitHub Pages',
      body: 'A fully static build deploys with no server and works from deep links on Pages.',
      tradeoff: 'No server-side personalisation beyond the query string.'
    }
  ],
  challenges: [
    {
      title: 'Scene orchestration',
      body: 'Keeping transitions, music and decor coherent across many scenes without a page reload requires disciplined flow state.'
    }
  ],
  lessons: [
    'A query-string persona plus static hosting is enough for a surprising amount of personalisation.',
    'Restore state is a feature users notice immediately when it is missing.'
  ],
  related: ['thank-you-note-threejs', 'workout-tracker', 'workout-buddy']
} satisfies Project;
