import type { Project } from '../../src/lib/types';

export default {
  slug: 'workout-tracker',
  title: 'Workout Tracker',
  tagline: 'A local-first workout & body tracker with optional cloud sync.',
  description:
    'Weekly schedules, per-set logging, body measurements, calendars and progress charts — stored locally first, with optional Supabase sync.',
  kind: 'Personal project',
  status: 'Live · local-first with optional cloud sync',
  timeframe: '2026',
  role: 'Sole developer',
  featured: true,
  categories: ['Frontend', 'Full Stack'],
  repoUrl: 'https://github.com/codeabider/workout-tracker',
  demoUrl: 'https://codeabider.github.io/workout-tracker/',
  tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Supabase'],
  stack: [
    { label: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'dnd-kit', 'lucide-react'] },
    { label: 'Data', items: ['localStorage (workout-tracker:v1)', 'Supabase (optional)', 'CSV/text import'] },
    { label: 'Tooling', items: ['Vitest', 'GitHub Actions → GitHub Pages'] }
  ],
  gallery: [
    {
      src: '/images/projects/workout-tracker/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of Workout Tracker: a week plan grid with strength, cardio and recovery days beside consistency and per-set panels.',
      caption: 'Illustrative preview — original artwork for this portfolio. The live site gates the app behind sign-in, so the schedule UI is shown as an illustration rather than a screenshot.'
    }
  ],
  body: `Workout Tracker is a local-first strength and body tracker built with React 19, TypeScript, Vite and Tailwind CSS v4. Everything works from localStorage (\`workout-tracker:v1\`) with no account required; optional Supabase cloud sync (magic link, email/password or Google) with Row Level Security is available for people who want multi-device use.

The tracker covers a weekly schedule (strength / cardio / recovery), one-off workouts, per-set logging including weight, and body weight and measurements with cm/inch display (canonical cm internally). Body-fat estimation uses the US Navy method with a BMI fallback, and Day/Week/Month/Year calendars show activity. Progress charts cover workout mix, activity, consistency, personal records and body trends, with range controls and CSV/text import. Drag-and-drop ordering uses dnd-kit, and the dark/light theme follows the system or a manual choice.`,
  features: [
    'Weekly schedule (strength / cardio / recovery) plus one-off workouts, with drag-and-drop ordering',
    'Per-set logging including weight; body weight & measurements (cm/inch, canonical cm)',
    'Body-fat estimate (US Navy) with BMI fallback; latest-vs-first comparisons',
    'Day / Week / Month / Year calendars and progress charts: workout mix, activity, consistency, PRs, body trends',
    'CSV/text import; range controls; dark/light theme',
    'Local-first localStorage storage with optional Supabase sync (magic link, email/password, Google) and RLS',
    'Vitest tests; deployed via GitHub Actions to GitHub Pages'
  ],
  architecture: {
    layers: [
      {
        title: 'Experience',
        items: [
          { label: 'React 19 UI', note: 'schedule, logging, calendars, charts', accent: true },
          { label: 'dnd-kit', note: 'drag-and-drop ordering' },
          { label: 'Dark / light theme' }
        ]
      },
      {
        title: 'Data',
        items: [
          { label: 'localStorage', note: 'workout-tracker:v1, works offline', accent: true },
          { label: 'CSV / text import' },
          { label: 'Measurements', note: 'canonical cm' }
        ]
      },
      {
        title: 'Optional sync',
        items: [
          { label: 'Supabase', note: 'magic link / email+password / Google' },
          { label: 'Row Level Security' }
        ]
      }
    ]
  },
  dataFlow: [
    'Workouts and measurements are written to localStorage first — the app works fully offline.',
    'Charts and calendars derive from that local store, so nothing depends on a network call.',
    'If the user enables cloud sync, Supabase mirrors the same data with Row Level Security.',
    'CSV/text import merges bulk history into the same store without a backend import job.'
  ],
  contribution: ['Sole developer: UI, data model, charts, sync, tests and deployment pipeline.'],
  decisions: [
    {
      title: 'Local-first, cloud optional',
      body: 'The app is fully usable with no account; sync is an opt-in layer, not a prerequisite.',
      tradeoff: 'Two storage paths to keep consistent instead of one source of truth.'
    },
    {
      title: 'Canonical cm internally',
      body: 'Measurements store centimetres and display in cm or inches, avoiding unit-conversion drift.',
      tradeoff: 'Every display surface must convert consistently.'
    },
    {
      title: 'US Navy body-fat with BMI fallback',
      body: 'Body-fat estimation needs enough measurements; when they are missing, BMI with a healthy-range band is the honest fallback.',
      tradeoff: 'Estimates, not measurements — labelled as estimates in the UI.'
    }
  ],
  challenges: [
    {
      title: 'Sync without breaking local-first',
      body: 'Optional Supabase sync must never block or corrupt the local store; local writes win offline and sync merges on reconnect.'
    },
    {
      title: 'Import formats',
      body: 'CSV/text import must tolerate real-world exports without a rigid schema — flexible parsing over strict validation.'
    }
  ],
  lessons: [
    'Local-first changes the trust model: the app must be complete offline, with sync as an enhancement.',
    'One canonical unit internally removes a whole class of rounding bugs.'
  ],
  related: ['workout-buddy', 'birthday-card', 'thank-you-note-threejs']
} satisfies Project;
