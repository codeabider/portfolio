import type { Project } from '../../src/lib/types';

export default {
  slug: 'local-ai-observer',
  title: 'Local AI Observer',
  tagline: 'A private voice + vision assistant that watches only when you ask it to.',
  description:
    'A local Svelte and FastAPI assistant with a live camera card, streaming chat, voice, and on-demand snapshots. All processed on the machine, nothing uploaded.',
  kind: 'Personal project',
  status: 'Local app · verified end-to-end',
  timeframe: 'Dec 2026',
  role: 'Sole developer',
  featured: true,
  categories: ['AI Enabled', 'Frontend', 'Experiments'],
  repoUrl: null,
  demoUrl: null,
  linksNote: 'Local project, no public repository. Runs on my Mac.',
  tags: ['Svelte 5', 'Vite', 'FastAPI', 'WebSockets', 'Ollama', 'Moonshine', 'Kokoro'],
  stack: [
    { label: 'Frontend', items: ['Svelte 5', 'Vite', 'Dark glassy two-column workspace'] },
    { label: 'Backend', items: ['Python 3.12', 'FastAPI', 'WebSockets', 'SQLite'] },
    { label: 'AI & voice', items: ['Ollama qwen3.5:9b-mlx (vision)', 'Moonshine STT', 'Kokoro TTS', 'macOS AVFoundation camera'] }
  ],
  gallery: [
    {
      src: '/images/projects/local-ai-observer/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of Local AI Observer: a camera viewfinder card beside a conversation card with signal motifs.',
      caption: 'Illustrative preview. Original artwork, not a screenshot.'
    }
  ],
  body: `Local AI Observer is a private assistant that combines voice, vision and chat in one local workspace. The frontend shows a live camera card beside a conversation card, with device pickers, English/हिंदी language support, voice on/mute and a fullscreen MJPEG stream (about 12 fps at 960px by default). One AssistantEngine is shared between the WebSocket chat (token streaming plus PCM audio) and a voice CLI.

The camera is the sensitive part, so it is deliberately conservative: the macOS AVFoundation session starts only while streaming or taking a snapshot, guarded by a watchdog, and only one owner may hold the camera lock at a time. Vision uses the local Ollama model; on-demand snapshots come from \`/api/frame\`. Replies match the language the user wrote in, and per-language TTS voices keep Hindi and English natural.

Privacy is the point of the design: there are no uploads and no cloud calls. Conversation memory lives in local SQLite.`,
  features: [
    'Live camera card + conversation card workspace with streaming chat',
    'Camera and microphone device pickers; English / हिंदी with reply-language matching',
    'Voice on/mute with Moonshine STT and Kokoro TTS, per-language voices',
    'Fullscreen MJPEG stream (~12 fps, 960px default) and on-demand snapshot via /api/frame',
    'WebSocket chat with token streaming and PCM audio streaming',
    'SQLite conversation memory; one AssistantEngine shared by WebSocket chat and voice CLI',
    'Camera started only while streaming or snapshotting, with a watchdog and single-owner lock'
  ],
  architecture: {
    layers: [
      {
        title: 'Experience',
        items: [
          { label: 'Svelte 5 workspace', note: 'camera card + conversation card', accent: true },
          { label: 'Device pickers', note: 'camera / mic' },
          { label: 'Fullscreen MJPEG stream' }
        ]
      },
      {
        title: 'Backend',
        items: [
          { label: 'FastAPI', note: 'Python 3.12' },
          { label: 'AssistantEngine', note: 'shared by chat + voice CLI', accent: true },
          { label: 'SQLite', note: 'conversation memory' }
        ]
      },
      {
        title: 'Local models',
        items: [
          { label: 'Ollama · qwen3.5:9b-mlx vision', accent: true },
          { label: 'Moonshine STT' },
          { label: 'Kokoro TTS' },
          { label: 'AVFoundation camera' }
        ]
      }
    ]
  },
  dataFlow: [
    'The user chats by text or voice; the frontend opens a WebSocket and streams tokens and PCM audio back.',
    'Moonshine transcribes speech locally; the shared AssistantEngine handles the turn.',
    'When vision is requested, a snapshot is taken on demand via /api/frame. The camera is not kept running.',
    'The local vision model answers from the frame plus conversation history stored in SQLite.',
    'Kokoro speaks the reply in the matching language (English or Hindi).'
  ],
  decisions: [
    {
      title: 'Local-only: no uploads, no cloud',
      body: 'A vision assistant that uploads frames would undermine its purpose, so inference, speech and storage all stay on the machine.',
      tradeoff: 'Limited to what local models can do; no cloud fallback.'
    },
    {
      title: 'Camera lifecycle tied to active use',
      body: 'The camera session starts only while streaming or snapshotting, protected by a watchdog and a single-owner lock.',
      tradeoff: 'Starting the stream has a small initial delay versus keeping the camera always on.'
    },
    {
      title: 'One engine for chat and voice CLI',
      body: 'A single AssistantEngine serves both the WebSocket UI and the voice CLI, so behaviour and history stay consistent.',
      tradeoff: 'The engine must be careful about transport-specific concerns.'
    }
  ],
  challenges: [
    {
      title: 'Single camera owner',
      body: 'Stream, snapshot and CLI paths all want the camera; a lock plus watchdog prevents double-open failures and stuck sessions.'
    },
    {
      title: 'Bilingual replies',
      body: 'Reply-language matching and per-language TTS voices need explicit handling. A Hindi question should get a Hindi answer, spoken with a Hindi voice.'
    }
  ],
  lessons: [
    'For camera features, lifecycle discipline matters more than streaming quality: start late, stop reliably, own it exclusively.',
    'Sharing one engine across transports pays off. Chat and CLI never diverge.'
  ],
  evaluation: [
    { label: 'Uploads', value: '0', note: 'No frames or audio leave the machine.' },
    { label: 'Camera lifecycle', value: 'On demand', note: 'Started only while streaming or snapshotting, with a watchdog and single-owner lock.' },
    { label: 'Languages', value: '2', note: 'English and Hindi with reply-language matching.' }
  ],
  runInstructions: [
    'Backend: cd backend && python -m uvicorn app:app --reload',
    'Frontend: npm install && npm run dev',
    'Requires a local Ollama instance with qwen3.5:9b-mlx, plus Moonshine and Kokoro.'
  ],
  disclaimer:
    'Built as a learning experiment with OpenCode and local AI models.',
  related: ['magical-companion', 'workout-buddy', 'ai-agent-tutorial']
} satisfies Project;
