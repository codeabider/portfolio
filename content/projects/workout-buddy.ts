import type { Project } from '../../src/lib/types';

export default {
  slug: 'workout-buddy',
  title: 'Workout Buddy',
  tagline: 'A local-first AI workout coach that counts reps from your webcam — and never sends video anywhere.',
  description:
    'MediaPipe Pose Landmarker runs in the browser; a deterministic TypeScript engine counts reps and checks form, and a local LLM coaches from numbers-only summaries.',
  kind: 'Personal project',
  status: 'Local app · pose engine unit-tested',
  timeframe: 'Dec 2026',
  role: 'Sole developer',
  featured: false,
  categories: ['AI Agents', 'Frontend'],
  repoUrl: null,
  demoUrl: null,
  linksNote: 'Local project — no public repository. Runs in the browser on a MacBook webcam; a walkthrough is available on request.',
  tags: ['TypeScript', 'MediaPipe', 'Ollama', 'localStorage', 'WASM'],
  stack: [
    { label: 'Frontend', items: ['TypeScript', 'Vite', '@mediapipe/tasks-vision (WASM)'] },
    { label: 'Movement engine', items: ['Pure TypeScript rep counting', 'Phases, ROM, tempo, form checks'] },
    { label: 'AI', items: ['Ollama qwen3.5:9b-mlx', 'Trainer persona / dossier', 'speechSynthesis cues'] }
  ],
  gallery: [
    {
      src: '/images/projects/workout-buddy/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of Workout Buddy: a pose-skeleton overlay with a rep-count HUD and score ring motif.',
      caption: 'Illustrative preview — original artwork for this portfolio, not an application screenshot.'
    }
  ],
  body: `Workout Buddy coaches a workout from a MacBook webcam, entirely locally. MediaPipe Pose Landmarker runs in the browser (WASM) and feeds a pure TypeScript movement engine — deterministic rep counting, phases, range of motion, tempo and form checks, unit-tested with synthetic landmarks. Only numbers-only summaries (rep counts, tempo, form flags) are sent to a local Ollama model, which coaches from them; video frames never leave the browser.

The exercise catalogue has 29 exercises from the workout-tracker catalogue across strength, cardio and recovery, with robustness tiers so fragile movements are handled conservatively. Sessions persist in localStorage: plans, rest timer, guided session loop, score rings, SVG graphs, dark/light theme, speech cues, and full keyboard and reduced-motion support. A trainer persona with a history-aware "dossier" makes coaching feel continuous across sessions.`,
  features: [
    'In-browser MediaPipe Pose Landmarker (WASM) — no video upload',
    'Deterministic, unit-tested rep counting, phases, ROM, tempo and form checks from synthetic landmarks',
    'Local LLM coaching from numbers-only summaries; never video frames',
    '29 exercises (strength / cardio / recovery) with robustness tiers, from the workout-tracker catalogue',
    'Trainer persona with history-aware dossier',
    'localStorage session history, plans, rest timer, guided session loop',
    'Score rings, SVG graphs, dark/light theme, speech cues, keyboard + reduced-motion support'
  ],
  architecture: {
    layers: [
      {
        title: 'Browser',
        items: [
          { label: 'Webcam + Pose Landmarker', note: 'WASM, in-browser', accent: true },
          { label: 'Movement engine', note: 'pure TypeScript, unit-tested' },
          { label: 'Session loop', note: 'plans, rest timer, score rings' }
        ]
      },
      {
        title: 'Local model',
        items: [
          { label: 'Ollama · qwen3.5:9b-mlx', accent: true },
          { label: 'Numbers-only summaries', note: 'rep counts, tempo, form flags' },
          { label: 'Trainer persona / dossier' }
        ]
      },
      {
        title: 'Storage',
        items: [{ label: 'localStorage only', note: 'session history, plans' }]
      }
    ]
  },
  dataFlow: [
    'The webcam feeds MediaPipe Pose Landmarker in the browser, producing landmark coordinates.',
    'The deterministic movement engine converts landmarks into reps, phases, ROM, tempo and form flags.',
    'Only numeric summaries are sent to the local Ollama model — no frames ever leave the browser.',
    'The model returns coaching cues in the trainer persona; speechSynthesis speaks them aloud.',
    'Session results save to localStorage and feed the history-aware dossier for future sessions.'
  ],
  contribution: ['Sole developer: pose pipeline, movement engine, coaching integration, UI and tests.'],
  decisions: [
    {
      title: 'Deterministic pose/rep logic separate from the LLM',
      body: 'Rep counting must be repeatable and testable; a pure engine with synthetic-landmark tests gives that, while the LLM only narrates.',
      tradeoff: 'Two systems to keep in sync: engine metrics and coaching prompts.'
    },
    {
      title: 'Numbers-only summaries to the model',
      body: 'Sending metrics instead of frames preserves privacy and keeps prompts small and reliable.',
      tradeoff: 'The model cannot comment on anything the engine did not measure.'
    },
    {
      title: 'MacBook camera only, localStorage only',
      body: 'Scoping to the built-in camera and local storage keeps setup to one click and data fully private.',
      tradeoff: 'No multi-device sync or external camera support.'
    }
  ],
  challenges: [
    {
      title: 'Robustness tiers',
      body: 'Some exercises have ambiguous landmarks; tiering them by robustness avoids confident-sounding but wrong rep counts.'
    },
    {
      title: 'Synthetic-landmark testing',
      body: 'Real camera tests are flaky, so the engine is tested against synthetic landmarks that exercise edge cases deterministically.'
    }
  ],
  lessons: [
    'Separate what must be exact (rep counting) from what should be fluent (coaching language).',
    'Privacy can be an architecture constraint — numbers-only summaries — rather than a policy promise.'
  ],
  related: ['workout-tracker', 'local-ai-observer', 'magical-companion']
} satisfies Project;
