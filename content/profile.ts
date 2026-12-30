import type { Profile } from '../src/lib/types';

export const profile: Profile = {
  name: 'Harshdeep Bilaiya',
  role: 'Senior Frontend Engineer',
  headline: 'Senior Frontend Engineer',
  positioning:
    'I build performant, accessible interfaces for enterprise and banking products — and increasingly, practical local-first AI systems: agents, RAG, voice and vision, built to run privately on your own machine.',
  summary:
    'Senior frontend engineer with 10+ years building performant, scalable, accessible web applications across BFS and enterprise domains. Strong Angular/TypeScript background, recent hands-on Svelte/SvelteKit and production React exposure. Increasingly building practical local-first AI systems: AI companions, RAG, voice/vision assistants, model integrations, and agent & coding-agent workflows. Comfortable working with clients across the USA, UK and EU.',
  location: 'Pune, India',
  email: 'hbilaiya2@gmail.com',
  github: 'https://github.com/codeabider',
  linkedin: 'https://www.linkedin.com/in/harshdeep-bilaiya',
  siteUrl: 'https://codeabider.github.io/portfolio',
  strengths: [
    {
      title: 'AI-adjacent UI & data tooling',
      body: 'Human-facing tools that explore, validate and understand structured data used downstream in analytics and AI workflows — including enterprise knowledge-graph tooling queried with SPARQL and rendered with SvelteFlow.'
    },
    {
      title: 'Cross-functional leadership',
      body: 'Leading small squads and teams of UI developers across design, backend, QA and mobile — driving reviews, pairing and debugging. Trained 15+ engineers on Angular as part of a reskilling initiative.'
    },
    {
      title: 'Performance & architecture',
      body: 'Framework migrations that modernise without drama: Angular 13 → 18 (~10% smaller bundle), an AEM app refactored into micro-frontends (nearly 50% smaller bundles and faster loads), and a SvelteKit SSR app upgraded from Svelte 3 to Svelte 5.'
    },
    {
      title: 'Quality & innovation',
      body: 'WCAG-compliant interfaces tested with JAWS, NVDA, TalkBack and VoiceOver for 100,000+ users, shared component libraries adopted across 5+ modules, and a Svelte & SvelteKit webinar supporting internal adoption.'
    }
  ],
  aiFocus: [
    {
      title: 'Local-first AI companions',
      body: 'Voice-first companions that run entirely on your machine — local models, local speech, no cloud inference. See Magical Companion (Lumos) and Local AI Observer.',
      href: '/projects/magical-companion/'
    },
    {
      title: 'RAG, built and measured',
      body: 'Retrieval-augmented generation (RAG): hybrid vector + BM25 keyword retrieval over personal books, evaluated against a 70-question set and improved through two-mode answering. See the AI Agent Tutorial for the learn-by-doing version.',
      href: '/projects/ai-agent-tutorial/'
    },
    {
      title: 'Deterministic logic, LLM on top',
      body: 'Pose-based coaching where rep counting is pure, unit-tested TypeScript and the model only narrates from numbers — never video frames. See Workout Buddy.',
      href: '/projects/workout-buddy/'
    },
    {
      title: 'Agent & coding-agent workflows',
      body: 'Fast paths that never touch an LLM (sub-50 ms spellbook lookups on a Raspberry Pi 5), routing to a small local model only when needed. See Magic Wand.',
      href: '/projects/magic-wand/'
    }
  ],
  highlights: [
    {
      company: 'UBS Business Solutions',
      title: 'Associate Director (Tech Engineer)',
      body: 'SvelteKit SSR upgraded from Svelte 3 to Svelte 5; enterprise knowledge-graph tooling with SPARQL & SvelteFlow; AI-enablement tools for exploring structured enterprise data.',
      href: '/experience/ubs-knowledge-graph-tooling/'
    },
    {
      company: 'Nagarro Enterprise',
      title: 'Staff Engineer',
      body: 'Angular 13 → 18 migration (~10% smaller bundle), ~10% fewer user-reported bugs, Node.js mock server cutting related effort by ~20%, and Angular training for 15+ engineers.',
      href: '/experience/nagarro-bfs-angular-platform/'
    },
    {
      company: 'Globant India',
      title: 'Software Designer (Tech Lead)',
      body: 'React 17 team lead; AEM → micro-frontend refactor cutting bundle and page-load times by nearly 50%; Three.js 360° car visualiser; Angular 8 airline booking ~30% faster.',
      href: '/experience/globant-react-micro-frontends/'
    },
    {
      company: 'Cognizant',
      title: 'Programmer Analyst',
      body: 'WCAG interfaces tested with JAWS, NVDA, TalkBack and VoiceOver for 100,000+ users; shared component library adopted across 5+ modules for US-based BFS clients.',
      href: '/experience/cognizant-accessibility-component-library/'
    }
  ],
  skillGroups: [
    {
      title: 'Frontend engineering',
      items: [
        'JavaScript / TypeScript (ES6+)',
        'Angular & RxJS',
        'React',
        'Svelte / SvelteKit (SSR)',
        'HTML5, CSS3, SCSS, responsive layouts',
        'Three.js / react-three-fiber'
      ],
      evidence: [
        { label: 'Workout Tracker (React 19)', href: '/projects/workout-tracker/' },
        { label: 'Magical Companion (Svelte 5)', href: '/projects/magical-companion/' }
      ]
    },
    {
      title: 'Architecture & design systems',
      items: [
        'Micro-frontend architecture',
        'Shared component libraries',
        'State management (NgRx, Redux)',
        'Framework migrations (Angular 13→18, Svelte 3→5)',
        'Modular, review-driven code organisation'
      ],
      evidence: [
        { label: 'Globant micro-frontends case study', href: '/experience/globant-react-micro-frontends/' },
        { label: 'Cognizant component library', href: '/experience/cognizant-accessibility-component-library/' }
      ]
    },
    {
      title: 'Performance & accessibility',
      items: [
        'Bundle optimisation & build tooling',
        'WCAG-compliant interfaces',
        'Screen-reader testing (JAWS, NVDA, TalkBack, VoiceOver)',
        'Keyboard & reduced-motion support',
        'Testing: Jasmine, Jest, Vitest'
      ],
      evidence: [
        { label: 'Nagarro platform case study', href: '/experience/nagarro-bfs-angular-platform/' },
        { label: 'Workout Buddy (reduced-motion, keyboard)', href: '/projects/workout-buddy/' }
      ]
    },
    {
      title: 'Backend integration',
      items: [
        'REST APIs & API contracts',
        'Node.js / Express mock servers',
        'Python + FastAPI',
        'SQLite',
        'WebSockets & SSE streaming',
        'Supabase (optional cloud sync)'
      ],
      evidence: [
        { label: 'Local AI Observer (FastAPI + WebSockets)', href: '/projects/local-ai-observer/' },
        { label: 'Workout Tracker (Supabase sync)', href: '/projects/workout-tracker/' }
      ]
    },
    {
      title: 'AI engineering',
      items: [
        'Local model integration (Ollama)',
        'RAG: embeddings, hybrid vector + BM25 retrieval',
        'Speech: faster-whisper / Moonshine STT, Kokoro / Piper TTS',
        'Vision: MediaPipe Pose Landmarker',
        'Agent routing & evaluation harnesses',
        'On-device privacy-first design'
      ],
      evidence: [
        { label: 'Magical Companion RAG evaluation', href: '/projects/magical-companion/' },
        { label: 'Magic Wand agent routing', href: '/projects/magic-wand/' }
      ]
    },
    {
      title: 'Developer tooling & workflows',
      items: [
        'Git & code review',
        'Vite, Parcel, GitHub Actions',
        'Technical training & mentoring',
        'Documentation & learning-by-doing guides',
        'Svelte & SvelteKit internal webinar'
      ],
      evidence: [
        { label: 'AI Agent Tutorial (LEARN_01–18)', href: '/projects/ai-agent-tutorial/' },
        { label: 'Nagarro training (15+ engineers)', href: '/experience/nagarro-bfs-angular-platform/' }
      ]
    }
  ],
  // Article and talk URLs taken from the link annotations in the owner's resume PDF.
  writing: [
    {
      title: 'Heeding to the Structure of your House — The Paint & The Decor',
      href: 'https://medium.com/p/ed9ef5a396c5'
    },
    {
      title: 'Heeding to the Structure of your House — The Tools & The Foundation',
      href: 'https://medium.com/p/644b8b59b1f4'
    },
    {
      title: 'Google Authentication with Firebase — the Duck Soup!',
      href: 'https://medium.com/p/2bc504d67a33'
    },
    {
      title: 'Can AI Write Your React Code?',
      href: 'https://medium.com/p/c36c9f16b1f5'
    },
    {
      title: 'Angular: Multi-Step Form — with Reactive Forms Sorcery',
      href: 'https://medium.com/p/f34cd0941e2c'
    }
  ],
  talks: [
    {
      title: 'UINXT 2021 — India Edition — Bonus Talk — Svelte',
      href: 'https://youtu.be/k3PKQ8a1dtE'
    }
  ],
  education: [
    {
      school: 'Rishiraj Institute of Technology (LNCTS, Rajiv Gandhi Proudyogiki Vishwavidyalaya), Indore',
      degree: 'Bachelor of Engineering (Computer Science)',
      timeframe: 'Sept 2011 – July 2015'
    }
  ]
};
