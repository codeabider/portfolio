import type { Project } from '../../src/lib/types';

export default {
  slug: 'visualizer360',
  title: 'Visualizer360',
  tagline: 'A 360° car visualiser built with Three.js and React.',
  description:
    'An interactive 360° car visualiser built with Three.js, React 16 and react-three-fiber, with cross-browser performance and load-time tuning.',
  kind: 'Personal project',
  status: 'Archived · Three.js experiment',
  timeframe: '2020 – 2021',
  role: 'Sole developer',
  featured: false,
  categories: ['Frontend', 'Experiments'],
  repoUrl: null,
  demoUrl: null,
  linksNote: 'Local project, no public repository.',
  tags: ['Three.js', 'React 16', 'react-three-fiber', 'WebGL'],
  stack: [
    { label: '3D', items: ['Three.js', 'react-three-fiber', 'WebGL'] },
    { label: 'Frontend', items: ['React 16', 'JavaScript'] },
    { label: 'Tooling', items: ['Webpack', 'Jest', 'Cypress'] }
  ],
  gallery: [
    {
      src: '/images/projects/visualizer360/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Illustrative preview of Visualizer360: a 360-degree car silhouette with orbit controls and loading progress.',
      caption: 'Illustrative preview. Original artwork, not a screenshot of the running app.'
    }
  ],
  body: `Visualizer360 is a 360° car visualiser built with Three.js, React 16 and react-three-fiber. It renders an interactive model that can be orbited, with attention to cross-browser performance and load times.

The project grew out of the same 3D interest that later fed the wand scene in Magical Companion and the text experiment in Thank You Note: Three.js. It is an early, archived experiment kept here as a record of the 3D work that started at Globant.`,
  features: [
    'Interactive 360° car model rendered with Three.js',
    'React 16 UI with react-three-fiber integration',
    'Orbit controls for manual exploration of the model',
    'Cross-browser performance and load-time tuning',
    'Archived as a record of early 3D work'
  ],
  architecture: {
    layers: [
      {
        title: 'UI',
        items: [
          { label: 'React 16 shell', note: 'controls and loading state', accent: true },
          { label: 'Orbit controls', note: 'manual exploration' }
        ]
      },
      {
        title: '3D',
        items: [
          { label: 'Three.js scene', accent: true },
          { label: 'react-three-fiber', note: 'React renderer for Three.js' },
          { label: 'Model loading', note: 'performance tuning' }
        ]
      }
    ]
  },
  dataFlow: [
    'The React shell mounts the Three.js scene through react-three-fiber.',
    'The car model loads into the scene with progress feedback.',
    'Orbit controls let the visitor rotate the model in 360 degrees.',
    'Performance tuning keeps interaction smooth across browsers.'
  ],
  decisions: [
    {
      title: 'React 16 + react-three-fiber',
      body: 'react-three-fiber let the 3D scene live inside the React component tree instead of a separate imperative module.',
      tradeoff: 'React 16 patterns are dated now; the experiment is archived rather than migrated.'
    }
  ],
  challenges: [
    {
      title: 'Cross-browser WebGL performance',
      body: 'Keeping the car visualiser smooth required tuning model size, materials and render settings per browser.'
    }
  ],
  lessons: [
    'Small 3D experiments compound: the same interest later fed production visualisers and the wand scene.'
  ],
  related: ['thank-you-note-threejs', 'magical-companion']
} satisfies Project;