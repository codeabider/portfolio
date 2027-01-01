import type { Project } from '../../src/lib/types';

export default {
  slug: 'ai-agent-tutorial',
  title: 'AI Agent Tutorial',
  tagline: 'A beginner-friendly local AI companion you learn by uncommenting code.',
  description:
    'Thirty LESSON_01–LESSON_30 markers turn a working local RAG companion into a puzzle: uncomment one piece at a time and watch it come alive.',
  kind: 'Learning project',
  status: '30-lesson learning path',
  timeframe: 'Dec 2026',
  role: 'Sole developer / author',
  featured: false,
  order: 0,
  categories: ['AI Enabled', 'RAG', 'Experiments'],
  repoUrl: null,
  demoUrl: null,
  linksNote: 'Local project, no public repository.',
  tags: ['Svelte 5', 'TypeScript', 'FastAPI', 'Ollama', 'RAG', 'SQLite', 'SSE', 'WebSockets'],
  stack: [
    { label: 'Frontend', items: ['Svelte 5', 'TypeScript', 'Vite'] },
    { label: 'Backend', items: ['Python', 'FastAPI', 'SQLite', 'SSE streaming', 'WebSocket events', 'OpenAI-compatible provider (optional)'] },
    { label: 'AI & ingestion', items: ['Ollama chat + embeddings', 'EPUB/TXT/Markdown ingestion (ebooklib, BeautifulSoup)', 'Cosine similarity', 'Optional OpenCode Go chat/embeddings/vision'] }
  ],
  gallery: [
    {
      src: '/images/projects/ai-agent-tutorial/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of AI Agent Tutorial: a numbered LESSON_01 to LESSON_30 path leading into a RAG retrieval motif.',
      caption: 'Illustrative preview. Original artwork, not a screenshot.'
    }
  ],
  body: `This is a teaching project: a fully local AI companion whose logic is shipped commented out, marked LESSON_01 through LESSON_30. The starting state runs with placeholders; a learner uncomments one piece at a time (ingestion, chunking, embeddings, retrieval, streaming, voice, cloud provider, structured summaries, tool calling, vision, model controls, evaluation, observability) and watches each capability appear. \`scripts/verify_puzzle.py\` checks that the markers and placeholders are intact, and LEARNING_GUIDE.md walks through the path.

Underneath, it is a working local system. Ollama remains the default, with an optional OpenCode Go provider. The UI shows RAG sources and ingestion status, conversation history is kept with a personality file, and there are deterministic RAG evaluation, request IDs, safe JSON logs, body and time limits, and a production checklist.`,
  features: [
    'LESSON_01–LESSON_30 markers: uncomment one piece at a time from a runnable placeholder state',
    'EPUB/TXT/Markdown ingestion with chunking, dedup by file hash, cosine similarity retrieval',
    'SSE streaming chat and WebSocket events',
    'Browser speech plus local faster-whisper STT / Kokoro ONNX TTS (LESSON_15–18)',
    'Optional OpenCode Go provider with safe errors, retries, and explicit Ollama fallback',
    'Structured summaries, one local search_library tool round, sample-only PNG vision',
    'Catalog-driven model and reasoning controls, deterministic RAG evaluation',
    'Request IDs, safe JSON logs, body and time limits, production checklist',
    'Personality file, conversation history, RAG sources and ingestion status in the UI',
    'scripts/verify_puzzle.py validates markers/placeholders; LEARNING_GUIDE.md walks the path',
    'Sample corpus committed; personal books gitignored'
  ],
  architecture: {
    layers: [
      {
        title: 'Experience',
        items: [
          { label: 'Svelte 5 frontend', note: 'chat, sources, ingestion status', accent: true },
          { label: 'Streaming chat', note: 'SSE' },
          { label: 'Browser speech' },
          { label: 'Model and reasoning controls' }
        ]
      },
      {
        title: 'Backend',
        items: [
          { label: 'FastAPI', note: 'Python' },
          { label: 'Ingestion', note: 'EPUB/TXT/Markdown, chunking, dedup' },
          { label: 'SQLite', note: 'chunks & history' },
          { label: 'Optional OpenCode Go', note: 'chat, embeddings, vision' }
        ]
      },
      {
        title: 'Local models',
        items: [
          { label: 'Ollama chat + embeddings', accent: true },
          { label: 'faster-whisper STT' },
          { label: 'Kokoro ONNX TTS' }
        ]
      }
    ]
  },
  dataFlow: [
    'A learner uncomments one LESSON marker; verify_puzzle.py confirms the puzzle state is consistent.',
    'Ingestion converts EPUB/TXT/Markdown into chunks, deduped by file hash, embedded by the local or cloud model.',
    'A question embeds and retrieves chunks by cosine similarity; sources are shown in the UI.',
    'The chat model streams an SSE answer; WebSocket events report ingestion status.',
    'Optional cloud features use OpenCode Go for summaries, one tool round, sample vision, and catalog metadata.',
    'Voice turns use browser speech or local faster-whisper / Kokoro (LESSON_15–18).'
  ],
  decisions: [
    {
      title: 'Teach by uncommenting',
      body: 'A runnable starting state with one commented piece at a time keeps momentum: every step produces something visible.',
      tradeoff: 'The puzzle state must be kept intact and verified, or learners see placeholders silently.'
    },
    {
      title: 'Local-first with optional cloud',
      body: 'Ollama remains the default, so the tutorial runs without API keys. OpenCode Go is opt-in and additive, with safe errors and explicit fallback.',
      tradeoff: 'Cloud paths need a backend key and network access.'
    },
    {
      title: 'Sample corpus committed, personal books gitignored',
      body: 'Learners get something real to run immediately, without publishing private books.',
      tradeoff: 'The sample corpus is small, so retrieval demos stay modest.'
    }
  ],
  challenges: [
    {
      title: 'Keeping the puzzle honest',
      body: 'Placeholders must run without errors while still teaching; verify_puzzle.py guards markers and placeholder integrity.'
    },
    {
      title: 'Ingestion variety',
      body: 'EPUB, TXT and Markdown each need their own parsing path before chunking and embedding can be shared.'
    },
    {
      title: 'Model-safe retrieval',
      body: 'Stored chunks record their embedding model, and search avoids mixing vectors from different models.'
    }
  ],
  lessons: [
    'Runnable placeholders beat empty scaffolding for learning: always see something working.',
    'A verify script for teaching state is as important as the code itself.',
    'Cloud features stay additive: local defaults, routes, and markers remain intact.'
  ],
  evaluation: [
    { label: 'Lessons', value: '30', note: 'LESSON_01–LESSON_30 markers, uncommented one at a time.' },
    { label: 'Verification', value: 'verify_puzzle.py', note: 'Checks markers and placeholders.' },
    { label: 'Providers', value: 'Ollama + optional', note: 'OpenCode Go provider with safe fallback.' }
  ],
  runInstructions: [
    'Backend: cd backend && python -m uvicorn app:app --reload',
    'Frontend: npm install && npm run dev',
    'Requires a local Ollama instance; OpenCode Go is optional.'
  ],
  disclaimer:
    'Built as a learning experiment with OpenCode and local AI models.',
  related: ['magical-companion', 'local-ai-observer', 'magic-wand']
} satisfies Project;
