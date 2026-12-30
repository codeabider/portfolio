import type { Project } from '../../src/lib/types';

export default {
  slug: 'thank-you-note-threejs',
  title: 'Thank You Note — Three.js',
  tagline: 'Type a name, get a slowly rotating 3D thank-you in WebGL.',
  description:
    'A small interactive Three.js experiment: name input enables a personalised extruded "Thank you, <name>!" text with OrbitControls.',
  kind: 'Experiment',
  status: 'Live · Three.js experiment',
  timeframe: '2022',
  role: 'Sole developer',
  featured: false,
  categories: ['Experiments', 'Frontend'],
  repoUrl: 'https://github.com/codeabider/thank-you-note-threejs',
  demoUrl: 'https://codeabider.github.io/thank-you-note-threejs/',
  tags: ['Three.js', 'WebGL', 'Parcel'],
  stack: [
    { label: '3D', items: ['Three.js', 'TextGeometry', 'OrbitControls'] },
    { label: 'Build', items: ['Parcel'] }
  ],
  gallery: [
    {
      src: '/images/projects/thank-you-note-threejs/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of Thank You Note Three.js: extruded lime and white "Thank you, friend!" text with an orbit motif.',
      caption: 'Illustrative preview — original artwork for this portfolio. The live site generates the 3D text only after typing a name, so the scene is shown as an illustration rather than a screenshot.'
    }
  ],
  body: `A small interactive Three.js experiment from 2022: type a name and the button enables, generating a personalised 3D "Thank you, \`<name>\`!" using TextGeometry with a two-material lime/white face. The text rotates slowly in a WebGL scene and can be orbited with OrbitControls. Built with Parcel and deployed as a static site on GitHub Pages.

It is kept as an honest record of early Three.js exploration — the same 3D curiosity that later fed the 360° car visualiser work at Globant and the wand scene in Magical Companion.`,
  features: [
    'Name input enables the button only when a name is present',
    'Personalised 3D "Thank you, <name>!" via TextGeometry',
    'Two-material lime/white face on the extruded text',
    'Slow auto-rotation plus OrbitControls for manual exploration',
    'Parcel build, static GitHub Pages deployment'
  ],
  architecture: {
    layers: [
      {
        title: 'UI',
        items: [{ label: 'Name input', note: 'enables generation', accent: true }]
      },
      {
        title: 'WebGL',
        items: [
          { label: 'Three.js scene' },
          { label: 'TextGeometry', note: 'two-material face' },
          { label: 'OrbitControls + slow rotation', accent: true }
        ]
      }
    ]
  },
  dataFlow: [
    'The user types a name; the button enables once input is present.',
    'On submit, TextGeometry builds the personalised "Thank you, <name>!" mesh.',
    'The mesh renders in a WebGL scene with slow auto-rotation and OrbitControls.'
  ],
  contribution: ['Sole developer: scene, typography, controls and deployment.'],
  decisions: [
    {
      title: 'Two-material face',
      body: 'A lime face with white extrusion keeps the personalised text readable while staying playful.',
      tradeoff: 'Material assignment depends on geometry groups — fragile if the font or loader changes.'
    }
  ],
  challenges: [
    {
      title: 'Font loading for TextGeometry',
      body: 'Extruded text depends on a loaded font JSON; generation must wait for it rather than failing silently.'
    }
  ],
  lessons: [
    'Small experiments that ship are worth more than large ones that do not; this one stayed live for years.'
  ],
  related: ['birthday-card', 'magical-companion', 'workout-tracker']
} satisfies Project;
