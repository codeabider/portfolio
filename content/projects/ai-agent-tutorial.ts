import type { Project } from '../../src/lib/types';

export default {
  slug: 'ai-agent-tutorial',
  title: 'AI Agent Tutorial',
  tagline: 'A beginner-friendly local AI companion you learn by uncommenting code.',
  description:
    'Eighteen LEARN_01–LEARN_18 markers turn a working local RAG companion into a puzzle: uncomment one piece at a time and watch it come alive.',
  kind: 'Learning project',
  status: '18-module learning path',
  timeframe: 'Dec 2026',
  role: 'Sole developer / author',
  featured: false,
  categories: ['RAG', 'Full Stack'],
  repoUrl: null,
  demoUrl: null,
  linksNote: 'Local project — no public repository. The learning guide and verify script live in the local project; walkthrough available on request.',
  tags: ['Svelte 5', 'TypeScript', 'FastAPI', 'Ollama', 'RAG', 'SQLite', 'SSE'],
  stack: [
    { label: 'Frontend', items: ['Svelte 5', 'TypeScript', 'Vite'] },
    { label: 'Backend', items: ['Python', 'FastAPI', 'SQLite', 'SSE streaming', 'WebSocket events'] },
    { label: 'AI & ingestion', items: ['Ollama chat + embeddings', 'EPUB/TXT/Markdown ingestion (ebooklib, BeautifulSoup)', 'Cosine similarity'] }
  ],
  gallery: [
    {
      src: '/images/projects/ai-agent-tutorial/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of AI Agent Tutorial: a numbered LEARN_01 to LEARN_18 path leading into a RAG retrieval motif.',
      caption: 'Illustrative preview — original artwork for this portfolio, not an application screenshot.'
    }
  ],
  body: `This is a teaching project: a fully local AI companion whose logic is shipped commented out, marked LEARN_01 through LEARN_18. The starting state runs with placeholders; a learner uncomments one piece at a time — ingestion, chunking, embeddings, retrieval, streaming, voice — and watches each capability appear. \`scripts/verify_puzzle.py\` checks that the markers and placeholders are intact, and LEARNING_GUIDE.md walks through the path.

Underneath, it is a real system: Svelte 5 + TypeScript + Vite frontend, Python + FastAPI backend, Ollama chat and embeddings, SQLite, EPUB/TXT/Markdown ingestion with chunking and dedup by file hash, cosine similarity, SSE streaming chat, WebSocket events, browser speech plus local faster-whisper STT and Kokoro ONNX TTS (LEARN_15–18), a personality file and conversation history, and visible RAG sources and ingestion status. Sample corpus is committed; personal books are gitignored.`,
  features: [
    'LEARN_01–LEARN_18 markers: uncomment one piece at a time from a runnable placeholder state',
    'EPUB/TXT/Markdown ingestion with chunking, dedup by file hash, cosine similarity retrieval',
    'SSE streaming chat and WebSocket events',
    'Browser speech plus local faster-whisper STT / Kokoro ONNX TTS (LEARN_15–18)',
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
          { label: 'Browser speech' }
        ]
      },
      {
        title: 'Backend',
        items: [
          { label: 'FastAPI', note: 'Python' },
          { label: 'Ingestion', note: 'EPUB/TXT/Markdown, chunking, dedup' },
          { label: 'SQLite', note: 'chunks & history' }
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
    'A learner uncomments one LEARN marker; verify_puzzle.py confirms the puzzle state is consistent.',
    'Ingestion converts EPUB/TXT/Markdown into chunks, deduped by file hash, embedded by the local model.',
    'A question embeds and retrieves chunks by cosine similarity; sources are shown in the UI.',
    'The chat model streams an SSE answer; WebSocket events report ingestion status.',
    'Voice turns use browser speech or local faster-whisper / Kokoro (LEARN_15–18).'
  ],
  contribution: ['Sole developer and author: system, puzzle markers, verify script and learning guide.'],
  decisions: [
    {
      title: 'Teach by uncommenting',
      body: 'A runnable starting state with one commented piece at a time keeps momentum: every step produces something visible.',
      tradeoff: 'The puzzle state must be kept intact and verified, or learners see placeholders silently.'
    },
    {
      title: 'Local-only models',
      body: 'Ollama chat/embeddings and local STT/TTS keep the tutorial free of API keys and cloud accounts.',
      tradeoff: 'Setup needs Ollama and model downloads first.'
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
    }
  ],
  lessons: [
    'Runnable placeholders beat empty scaffolding for learning: always see something working.',
    'A verify script for teaching state is as important as the code itself.'
  ],
  related: ['magical-companion', 'local-ai-observer', 'magic-wand']
} satisfies Project;
