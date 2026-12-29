import type { Project } from '../../src/lib/types';

export default {
  slug: 'magic-wand',
  title: 'Magic Wand',
  tagline: 'A Raspberry Pi 5 wand: say a spell, the Pi is the grimoire.',
  description:
    'Two-part hardware wand with a tested software pipeline: button/wake → Moonshine ASR → spellbook fast path → small local LLM → LEDs and optional speech.',
  kind: 'Experiment',
  status: 'Software complete · Pi hardware pending',
  timeframe: 'Dec 2026',
  role: 'Sole developer',
  featured: false,
  categories: ['AI Agents', 'Experiments'],
  repoUrl: null,
  demoUrl: null,
  linksNote: 'Local project — no public repository. Software is complete and tested; Pi-only wiring remains. Walkthrough available on request.',
  tags: ['Python', 'Raspberry Pi 5', 'Moonshine', 'Ollama', 'Gemma 3', 'LED'],
  stack: [
    { label: 'Pipeline', items: ['Python package: spellbook, router, led, llm, asr, knowledge, chat, telegram_bot'] },
    { label: 'Hardware', items: ['Raspberry Pi 5', 'Wand button, mic tube, LEDs', 'INMP441 mic', 'Pi 5 PIO/SPI'] },
    { label: 'AI', items: ['Moonshine Tiny/Base ONNX ASR', 'Gemma 3 1B via Ollama / llama.cpp', 'Piper TTS (optional)'] }
  ],
  gallery: [
    {
      src: '/images/projects/magic-wand/illustration.svg',
      width: 1200,
      height: 750,
      kind: 'illustration',
      alt: 'Original illustrative preview of Magic Wand: a wand tip glow above a Pi flow diagram from audio to LEDs.',
      caption: 'Illustrative preview — original artwork for this portfolio, not a photograph of hardware.'
    }
  ],
  body: `Magic Wand explores a wand as an interface and a Raspberry Pi 5 as the "grimoire": the wand carries a button, mic tube and LEDs; the Pi does the thinking. The pipeline is: button/wake → 3–5 seconds of audio → Moonshine Tiny/Base ONNX speech recognition → a spellbook fast path (exact and fuzzy alias matching, under 50 ms, no LLM) → Gemma 3 1B via Ollama/llama.cpp for unknown spells and chat → LED effects (Pi 5 PIO/SPI), optional Piper TTS, and an owner-only Telegram bot using long polling.

There are 20 starter spells and a RAG facts store. The Python package (spellbook, router, led, llm, asr, knowledge, chat, telegram_bot) has a stdlib unittest suite — 17 tests across test_led, test_router and test_spellbook — that runs on a Mac with no Pi. Honest scope: Pi-only wiring (Blinka/PIO, INMP441, Moonshine ONNX weights) remains to be done.`,
  features: [
    'Spellbook fast path: exact/fuzzy alias matching in under 50 ms, no LLM involved',
    'Moonshine Tiny/Base ONNX ASR from a 3–5 s button/wake capture',
    'Gemma 3 1B via Ollama/llama.cpp for unknown spells and chat',
    'LED effects via Pi 5 PIO/SPI; optional Piper TTS',
    '20 starter spells and a RAG facts store',
    'Owner-only Telegram bot (long polling)',
    'Stdlib unittest suite: 17 tests across LED, router and spellbook modules'
  ],
  architecture: {
    layers: [
      {
        title: 'Wand',
        items: [
          { label: 'Button + wake', note: '3–5 s audio capture', accent: true },
          { label: 'Mic tube', note: 'INMP441' },
          { label: 'LED tip' }
        ]
      },
      {
        title: 'Pi 5 (grimoire)',
        items: [
          { label: 'Moonshine ASR', note: 'ONNX' },
          { label: 'Spellbook fast path', note: '<50 ms', accent: true },
          { label: 'Router', note: 'known vs unknown' },
          { label: 'RAG facts store' }
        ]
      },
      {
        title: 'Local model',
        items: [
          { label: 'Gemma 3 1B', note: 'Ollama / llama.cpp', accent: true },
          { label: 'Piper TTS (optional)' },
          { label: 'Telegram bot', note: 'owner-only' }
        ]
      }
    ]
  },
  dataFlow: [
    'Pressing the wand button (or wake) captures 3–5 seconds of audio.',
    'Moonshine ONNX ASR transcribes locally on the Pi.',
    'The spellbook fast path matches exact or fuzzy aliases in under 50 ms — no LLM.',
    'Unknown spells and chat route to Gemma 3 1B via Ollama/llama.cpp, optionally grounded in the RAG facts store.',
    'The result drives LED effects, optional Piper speech, or a Telegram reply.'
  ],
  contribution: ['Sole developer: software pipeline, spellbook, tests and documentation. Hardware wiring pending.'],
  decisions: [
    {
      title: 'Known spells never touch the LLM',
      body: 'A fast, deterministic spellbook makes familiar spells instant and reliable; the LLM is only for the long tail.',
      tradeoff: 'Aliases must be maintained — fuzzy matching covers some, not all, phrasings.'
    },
    {
      title: 'Two-part hardware architecture',
      body: 'A Pi 5 cannot fit inside a wand tube, so the wand stays a simple interface and the Pi is the brain on a desk box.',
      tradeoff: 'Not fully portable in v1; portability is a v2 question (e.g. ESP32-S3).'
    },
    {
      title: 'Do not fine-tune first',
      body: 'Prompting and the RAG facts store come before any training; the question is whether a small local model is good enough as-is.',
      tradeoff: 'Answers may stay generic until the facts store grows.'
    }
  ],
  challenges: [
    {
      title: 'Pi-only wiring is untested',
      body: 'Blinka/PIO, the INMP441 mic and Moonshine ONNX weights have not yet run on the Pi itself; the Mac-tested software must be re-verified on hardware.'
    },
    {
      title: 'Tiny-model chat',
      body: 'Gemma 3 1B is fast on a Pi but limited; the router and facts store carry much of the quality burden.'
    }
  ],
  lessons: [
    'Put the LLM last in the pipeline: every deterministic shortcut is faster, cheaper and more reliable.',
    'Test the software off-hardware so hardware delays do not stall the whole project.'
  ],
  related: ['magical-companion', 'local-ai-observer', 'ai-agent-tutorial']
} satisfies Project;
