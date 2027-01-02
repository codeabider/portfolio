import type { Profile } from '../src/lib/types';

export const profile: Profile = {
  name: 'Harshdeep Bilaiya',
  role: 'Senior Frontend Engineer',
  positioning:
    'Senior frontend engineer with 10+ years in banking and enterprise software. I build accessible, high-performance web apps and knowledge-graph UIs, and I am always learning, ready to pivot as the tech landscape grows.',
  learning: [
    'Backend and data fundamentals behind the AI tools I prototype.',
    'Retrieval, embeddings and evaluation beyond frontend integration.',
    'Modern full-stack patterns, without inflating what I can own today.'
  ],
  proof: [
    '10+ years in BFS & enterprise',
    '100,000+ users reached with accessible interfaces',
    '~50% bundle and page-load reduction',
    'Angular 13 → 18 migration shipped',
    'RAG eval practice: 32/70 → 45/70 (Magical Companion)'
  ],
  now: [
    'Building frontend tools on an enterprise knowledge graph at UBS (SPARQL, SvelteFlow).',
    'Upgrading and shipping a SvelteKit SSR app on Svelte 5.',
    'Evaluating local-first RAG, voice and vision assistants on my own machine.'
  ],
  resumeUrl: '/resume.pdf',
  summary:
    "I'm a senior frontend engineer with 10+ years building performant, scalable web apps across banking and enterprise. Strong in Angular and TypeScript, with recent hands-on Svelte and SvelteKit work and React in large production systems. I turn complex requirements into clean, accessible interfaces, work directly with clients in the US, UK and EU, and enjoy mentoring engineers. I also build practical local-first AI assistants and have delivered a Svelte and SvelteKit webinar to help teams adopt modern frontend tooling.",
  location: 'Pune, India',
  email: 'hbilaiya2@gmail.com',
  github: 'https://github.com/codeabider',
  linkedin: 'https://www.linkedin.com/in/harshdeep-bilaiya-362094158',
  toptal: 'https://www.toptal.com/developers/resume/harshdeep-bilaiya',
  // Canonical site origin. Override per deployment target with PUBLIC_SITE_URL
  // (or SITE_URL) at build time; defaults to the Vercel production site.
  siteUrl: ((): string => {
    const fromEnv =
      (typeof import.meta !== 'undefined' &&
        (import.meta as { env?: Record<string, string | undefined> }).env?.PUBLIC_SITE_URL) ||
      (typeof process !== 'undefined'
        ? process.env.PUBLIC_SITE_URL || process.env.SITE_URL
        : undefined);
    return (fromEnv && fromEnv.trim()) || 'https://harshdeep-bilaiya.vercel.app';
  })(),
  // Resume "Engineering Strengths" (Feb 2026), rendered once on About.
  strengths: [
    {
      title: 'Data & AI-adjacent UI Development',
      body: 'Frontend tools on top of structured enterprise data (knowledge graphs), enabling data exploration, explainability and validation for analytics and AI-driven use cases.'
    },
    {
      title: 'Cross-functional collaboration',
      body: 'I work closely with product, design and engineering teams to streamline development workflows. I lead code reviews and architectural discussions to keep teams aligned and productive.'
    },
    {
      title: 'Frontend Performance & Architecture',
      body: 'Performance wins through infinite scroll, lazy loading and modular components with a clean separation of concerns. I focus on maintainability, scalability and reducing load times to improve user experience.'
    },
    {
      title: 'Innovation & Code Quality',
      body: 'I explore and prototype emerging technology such as Three.js and Svelte to solve real problems. I follow SOLID principles and mentor peers to raise the bar for clean, efficient and testable code.'
    }
  ],
  // Article and talk URLs taken from the link annotations in the owner's resume PDF.
  // Titles below are external titles, kept verbatim.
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
      timeframe: 'Sept 2011 - July 2015'
    }
  ]
};
