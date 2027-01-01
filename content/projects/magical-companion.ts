import type { Project } from '../../src/lib/types';

export default {
  slug: 'magical-companion',
  title: 'Magical Companion (Lumos)',
  tagline: 'A local-first, voice-first AI companion that answers from your own books.',
  description:
    'Lumos answers Harry Potter questions from a local book corpus, casts 21 spells in a Three.js wand scene, and talks with a local LLM and local speech. No cloud inference.',
  kind: 'Personal project',
  status: 'Local prototype · tested locally',
  timeframe: 'Dec 2026',
  role: 'Developed with Opencode',
  featured: true,
  order: 2,
  categories: ['AI Enabled', 'RAG', 'Frontend', '3D', 'Experiments'],
  repoUrl: null,
  demoUrl: null,
  linksNote: 'Local project, no public repository. Runs on my machine.',
  tags: ['Svelte 5', 'TypeScript', 'Three.js', 'FastAPI', 'Ollama', 'RAG', 'SQLite'],
  stack: [
    { label: 'Frontend', items: ['Svelte 5', 'TypeScript', 'Vite', 'Three.js'] },
    { label: 'Backend', items: ['Python 3.12', 'FastAPI', 'SQLite', 'numpy cosine search'] },
    { label: 'AI & voice', items: ['Ollama qwen3.5:9b-mlx', 'nomic-embed-text', 'faster-whisper (STT)', 'Kokoro (TTS)'] }
  ],
  gallery: [
    {
      src: '/images/projects/magical-companion/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of Magical Companion: a dark Great Hall stage with a wand scene, chat column and spellbook drawer motif.',
      caption: 'Illustrative preview. Original artwork, not a screenshot.'
    }
  ],
  body: `Lumos is a voice-first companion inspired by the Harry Potter universe, built to answer from a personal book corpus rather than the open web. Everything runs locally. The Three.js wand scene sits over a hand-drawn SVG Great Hall.

The motivation was practical, not novelty: a private RAG assistant over books I own, with a voice interface that only listens for a wake phrase and never sends anything to a cloud model. The project grew from a chat prototype into a single-screen stage with a spellbook, memory drawer, voice settings and 21 spells with their own choreography and dummy reactions.

Retrieval quality was measured, not assumed. The eval harness runs 70 domain questions and 20 general questions through the real chat backend (not a mocked pipeline), scoring good answers before and after each retrieval change. A two-mode answering fix (book-grounded vs general knowledge) plus BM25 keyword hits alongside vector search moved Harry Potter good answers from **32/70 to 45/70**; generic questions reached 15/19 attempted after the fix. The remaining misses, chronology-dependent answers and corpus-sparse topics, are recorded in Challenges instead of being hand-waved away.

Scope note: this is retrieval-evaluation practice on a small, clean, single-domain corpus (one book series). It demonstrates measurement method and hybrid retrieval, not production RAG over messy, large or multilingual documents.

The project README lists 78 backend tests and 30 frontend tests.`,
  features: [
    'Voice-first chat with wake phrase ("mischief managed" by default) and continuous listening, and nothing reaches the model until the phrase is heard',
    'Hybrid retrieval: deduped vector search plus BM25 keyword hits, with passage budgets',
    'Two-mode answering: book-grounded responses vs general knowledge, with a refusal for live information',
    '21 spells with individual choreography and dummy reactions, plus procedural flourish for undocumented incantations',
    'Conversation memory drawer and configurable voices / wake and sleep phrases',
    'Local retrieval-evaluation harness (70 Harry Potter + 20 general questions) as methodology practice, through the real chat backend',
    'Live backend/Ollama health status in the header'
  ],
  architecture: {
    layers: [
      {
        title: 'Experience',
        items: [
          { label: 'Svelte 5 stage', note: 'single-screen Great Hall layout', accent: true },
          { label: 'Three.js wand scene' },
          { label: 'Spellbook / Memory / Voice drawers' }
        ]
      },
      {
        title: 'Backend',
        items: [
          { label: 'FastAPI', note: 'Python 3.12' },
          { label: 'SQLite', note: 'conversations & memory' },
          { label: 'Retrieval', note: 'vector + BM25, passage budgets' }
        ]
      },
      {
        title: 'Local models',
        items: [
          { label: 'Ollama · qwen3.5:9b-mlx', accent: true },
          { label: 'nomic-embed-text', note: 'embeddings' },
          { label: 'faster-whisper STT · Kokoro TTS' }
        ]
      }
    ]
  },
  dataFlow: [
    'User types or speaks; the wake phrase gates voice input before anything reaches the model.',
    'FastAPI retrieves candidate passages with vector search and BM25 keyword hits, deduped under a passage budget.',
    'The local Ollama model answers in book-grounded mode when passages exist, or general-knowledge mode otherwise.',
    'The reply streams into floating chat bubbles with sources; spell casts trigger the Three.js choreography.',
    'Kokoro speaks the reply locally when voice is enabled; conversation memory persists in SQLite.'
  ],
  decisions: [
    {
      title: 'Fully local, no cloud inference',
      body: 'Every component runs on the machine, so personal books and conversations never leave it.',
      tradeoff: 'Model quality is capped by local hardware; no frontier-model answers.'
    },
    {
      title: 'Hybrid vector + BM25 retrieval',
      body: 'Pure vector search missed exact names and spellings; BM25 keyword hits fixed a class of retrieval misses and measurably improved evaluation results.',
      tradeoff: 'Two indexes to maintain and tune instead of one.'
    },
    {
      title: 'Two-mode answering with a refusal for live information',
      body: 'Book questions are answered from retrieved passages; general questions use general knowledge with disclaimers for medical, legal and financial topics, and a refusal only for live information.',
      tradeoff: 'Mode detection can misfire on borderline questions.'
    },
    {
      title: 'Wake phrase matched against local transcripts',
      body: 'A dedicated always-on wake-word model added complexity; instead the mic transcribes locally and the wake phrase is matched against transcripts.',
      tradeoff: 'A short listening window runs continuously rather than a dedicated detector.'
    }
  ],
  challenges: [
    {
      title: 'Chronology traps in evaluation',
      body: 'Questions whose answers depend on fine book chronology still miss; they remain the largest evaluation gap and are documented as such.'
    },
    {
      title: 'Corpus-sparse topics',
      body: 'Topics thinly covered by the owned corpus retrieve weakly; passage budgets and the general-knowledge fallback mitigate but do not solve this.'
    },
    {
      title: 'Room audio untested',
      body: 'Headless development used a fake microphone and injected transcripts, so real-room wake behaviour still needs an in-person test.'
    }
  ],
  lessons: [
    'A small, honest eval beats a big vague one: 70 questions scored before and after each change, with the misses written down.',
    'Evaluate retrieval with real questions through the real backend. The improvement (32/70 → 45/70) came from measuring, not guessing.',
    'Privacy constraints (fully local) are a design feature: they forced clear boundaries between retrieval, answering and voice.',
    'Voice UX is mostly gating: the wake phrase should decide when the model is involved at all.'
  ],
  evaluation: [
    { label: 'Eval method', value: '70 + 20 questions', note: 'Scored through the real chat backend before/after each retrieval change; failure modes documented.' },
    { label: 'Harry Potter good answers', value: '32/70 → 45/70', note: '70-question eval after hybrid retrieval + two-mode answering.' },
    { label: 'Generic questions', value: '15/19', note: 'Attempted after the fix.' },
    { label: 'Tests', value: '78 backend + 30 frontend', note: 'Reported in the project README.' }
  ],
  runInstructions: [
    'Backend: cd backend && python -m uvicorn app:app --reload',
    'Frontend: cd frontend && npm install && npm run dev',
    'Requires a local Ollama instance with qwen3.5:9b-mlx and nomic-embed-text.'
  ],
  disclaimer:
    'Built as a learning experiment with OpenCode and local AI models.',
  previewVideo: true,
  related: ['ai-agent-tutorial', 'local-ai-observer', 'magic-wand']
} satisfies Project;
