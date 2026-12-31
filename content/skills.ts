// Content for the Skills tab ("The Skill Trail").
//
// Source of truth: resume/Harshdeep Bilaiya_FrontEnd_10_YoE_Resume_Feb_2026.pdf
// (Feb 2026) for every role, date, number and skill, plus three personal tags
// supplied by the owner (weekend cyclist, PS5 gamer, Kobo reader). Do not add
// facts here that are not in that resume.

export type TrailIconName =
  | 'bike'
  | 'gamepad'
  | 'book'
  | 'web'
  | 'framework'
  | 'state'
  | 'tools'
  | 'shield'
  | 'split'
  | 'levelup'
  | 'graph'
  | 'flag';

/** Ranks exactly as the resume's TECHNICAL SKILLS table names them. */
export const SKILL_RANKS = ['Advanced', 'Proficient', 'Intermediate', 'Beginner'] as const;
export type SkillRank = (typeof SKILL_RANKS)[number];

/** Pips filled out of 4 for each rank (resume order: Beginner → Advanced). */
export const RANK_LEVEL: Record<SkillRank, number> = {
  Beginner: 1,
  Intermediate: 2,
  Proficient: 3,
  Advanced: 4
};

export interface TrailSkill {
  /** Display name (capitalisation normalised from the resume table). */
  name: string;
  rank: SkillRank;
  /** Years exactly as written on the resume. */
  years: string;
  /** Numeric years for the bar; "<1 year" is drawn as 0.5. */
  yearsValue: number;
}

export interface SkillBranch {
  id: string;
  title: string;
  icon: TrailIconName;
  skills: TrailSkill[];
}

export interface TrailChapter {
  id: string;
  level: string;
  /** Company name used on the card and in the HUD. */
  company: string;
  /** Short company name for the HUD dot label. */
  short: string;
  role: string;
  timeframe: string;
  location: string;
  story: string[];
  loot: string[];
  achievement: { icon: TrailIconName; value: string; caption: string };
  caseStudy: { label: string; href: string };
}

export interface TrailStop {
  id: string;
  label: string;
}

export const trailHero = {
  eyebrow: 'Skills — the scenic route',
  title: '10+ years, told as a weekend ride.',
  lead: 'Senior Frontend Engineer in Pune — 10+ years of performant, accessible interfaces across BFS and enterprise, with recent hands-on work in SvelteKit, knowledge graphs and AI-enablement tooling. Scroll down and the road rolls right: four companies, one skill tree, and the numbers picked up on the way.',
  cue: 'Scroll to ride',
  cueHint: 'or press ↓',
  player: {
    label: 'Player one',
    name: 'Harshdeep Bilaiya',
    role: 'Senior Frontend Engineer',
    location: 'Pune, India',
    level: 'LV 10+',
    levelNote: '10+ years · BFS & enterprise',
    offClockLabel: 'Off the clock',
    offClock: [
      { label: 'Weekend cyclist', icon: 'bike' as TrailIconName },
      { label: 'PS5 gamer', icon: 'gamepad' as TrailIconName },
      { label: 'Kobo reader', icon: 'book' as TrailIconName }
    ]
  },
  skillsCta: 'Skip to the skill tree',
  experienceCta: 'Full experience'
};

/**
 * The four roles, oldest first (the order the ride visits them).
 * Every sentence paraphrases a resume bullet; every number is from the resume.
 */
export const trailChapters: TrailChapter[] = [
  {
    id: 'cognizant',
    level: '01',
    company: 'Cognizant Technology Solutions',
    short: 'Cognizant',
    role: 'Programmer Analyst',
    timeframe: 'Feb 2016 – May 2018',
    location: 'Pune, India',
    story: [
      'Started by turning design mockups into responsive, reusable UI components with JavaScript, jQuery, HTML5, CSS3 and SCSS across multiple enterprise applications.',
      'Built WCAG-compliant interfaces tested with JAWS, NVDA, TalkBack and VoiceOver — improving accessibility for 100,000+ users — and helped create and maintain a shared component library for US-based BFS clients, adopted across 5+ modules. Also supported unit testing, regression testing and backend integration for more stable releases.'
    ],
    loot: [
      'JAWS · NVDA · TalkBack · VoiceOver',
      'Shared component library',
      'US-based BFS clients'
    ],
    achievement: {
      icon: 'shield',
      value: '100,000+',
      caption: 'users reached with WCAG-compliant interfaces'
    },
    caseStudy: {
      label: 'Read the Cognizant case study',
      href: '/experience/cognizant-accessibility-component-library/'
    }
  },
  {
    id: 'globant',
    level: '02',
    company: 'Globant India',
    short: 'Globant',
    role: 'Software Designer (Tech Lead)',
    timeframe: 'May 2018 – May 2022',
    location: 'Pune, India',
    story: [
      'Led a team of three UI developers on React 17 — regular reviews, pairing and debugging drove clean, modular code and ~15% fewer post-release issues.',
      'Refactored a large AEM-based React application into a micro-frontend architecture (JSP + React), cutting bundle size and page-load times by nearly 50%. Also ramped up on Three.js and react-three-fiber to enhance a 360° car visualiser, and built an Angular 8 airline booking application from the ground up with SEO and scalability in mind — booking speed up by ~30%.'
    ],
    loot: ['React 17 team lead', '360° car visualiser', 'Angular 8 airline booking'],
    achievement: {
      icon: 'split',
      value: '~50%',
      caption: 'smaller bundles and faster page loads after the micro-frontend refactor'
    },
    caseStudy: {
      label: 'Read the Globant case study',
      href: '/experience/globant-react-micro-frontends/'
    }
  },
  {
    id: 'nagarro',
    level: '03',
    company: 'Nagarro Enterprise',
    short: 'Nagarro',
    role: 'Staff Engineer',
    timeframe: 'Jun 2022 – Jul 2025',
    location: 'Pune, India · remote',
    story: [
      'Led a small squad and stayed hands-on with an Angular 18 application for a large South African BFS client, delivering user-facing features with a strong focus on performance, accessibility and UX.',
      'Migrated the application from Angular 13 to Angular 18 — cutting bundle size by ~10% through better build and tooling — and built a Node.js / Express mock server that sped up frontend development and cut related effort by ~20%. Trained 15+ engineers on Angular as part of a reskilling initiative; close work with designers, backend, QA and mobile contributed to a ~10% reduction in user-reported bugs.'
    ],
    loot: ['Node.js / Express mock server', '15+ engineers trained', 'South African BFS client'],
    achievement: {
      icon: 'levelup',
      value: '13 → 18',
      caption: 'Angular migration that came with ~10% smaller bundles'
    },
    caseStudy: {
      label: 'Read the Nagarro case study',
      href: '/experience/nagarro-bfs-angular-platform/'
    }
  },
  {
    id: 'ubs',
    level: '04',
    company: 'UBS Business Solutions',
    short: 'UBS',
    role: 'Associate Director (Tech Engineer)',
    timeframe: 'Aug 2025 – Present',
    location: 'Pune, India',
    story: [
      'Upgraded a SvelteKit SSR application from Svelte 3 to Svelte 5, applying modern component patterns and improving maintainability, performance and developer experience while learning SvelteKit in production.',
      'Built frontend capabilities on top of an enterprise Knowledge Graph — working with UI architects and data engineers to query graph databases with SPARQL and render complex relationships as interactive SvelteFlow visualisations — and contributed to AI-enablement tools that help teams explore, validate and understand structured enterprise data used downstream in analytics and AI workflows.'
    ],
    loot: ['SPARQL queries', 'SvelteFlow visualisations', 'AI-enablement tools'],
    achievement: {
      icon: 'graph',
      value: 'Svelte 3 → 5',
      caption: 'SvelteKit SSR upgrade, shipped in production'
    },
    caseStudy: {
      label: 'Read the UBS case study',
      href: '/experience/ubs-knowledge-graph-tooling/'
    }
  }
];

/** Resume TECHNICAL SKILLS table, grouped into four skill-tree branches. */
export const skillBranches: SkillBranch[] = [
  {
    id: 'web-core',
    title: 'Web core',
    icon: 'web',
    skills: [
      { name: 'JavaScript, ES6', rank: 'Advanced', years: '9+ years', yearsValue: 9 },
      { name: 'HTML5, CSS3, SCSS', rank: 'Advanced', years: '9+ years', yearsValue: 9 },
      {
        name: 'Responsive Web Design & Web Accessibility',
        rank: 'Advanced',
        years: '9+ years',
        yearsValue: 9
      }
    ]
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    icon: 'framework',
    skills: [
      { name: 'Angular, TypeScript, RxJS', rank: 'Advanced', years: '6+ years', yearsValue: 6 },
      { name: 'ReactJS', rank: 'Proficient', years: '2+ years', yearsValue: 2 },
      { name: 'Svelte, SvelteKit (SSR)', rank: 'Intermediate', years: '1 year', yearsValue: 1 },
      { name: 'jQuery', rank: 'Intermediate', years: '1+ years', yearsValue: 1 }
    ]
  },
  {
    id: 'state-testing',
    title: 'State & testing',
    icon: 'state',
    skills: [
      { name: 'NgRx, Redux', rank: 'Proficient', years: '3+ years', yearsValue: 3 },
      { name: 'Jasmine / Jest', rank: 'Proficient', years: '6+ years', yearsValue: 6 }
    ]
  },
  {
    id: 'tools-3d',
    title: 'Tools & 3D',
    icon: 'tools',
    skills: [
      { name: 'Git', rank: 'Advanced', years: '8+ years', yearsValue: 8 },
      { name: 'Three.js', rank: 'Intermediate', years: '1 year', yearsValue: 1 },
      { name: 'Node.js', rank: 'Beginner', years: '<1 year', yearsValue: 0.5 }
    ]
  }
];

/** Longest bar on the chart, in years ("9+ years" on the resume). */
export const SKILL_YEARS_MAX = 9.5;

export const skillTreeCopy = {
  kicker: 'Checkpoint · resume, Feb 2026',
  title: 'The skill tree',
  lead: 'Twelve resume skills, charted — rank pips, years on the clock, filterable by rank.',
  rootName: 'Harshdeep',
  rootMeta: 'Senior Frontend Engineer',
  rootLevel: 'LV 10+',
  legend:
    'Rank pips — 1 Beginner · 2 Intermediate · 3 Proficient · 4 Advanced. Bars show the years listed for each skill on the resume (Feb 2026).',
  source: 'Source: resume, Feb 2026'
};

export const trailFinish = {
  kicker: 'Finish line · and the road ahead',
  title: 'Ten years in, still mid-ride.',
  lead: '10+ years across BFS and enterprise, comfortable with clients in the USA, UK and EU — known for translating complex requirements into clean, accessible interfaces.',
  strengths: [
    {
      title: 'Data & AI-adjacent UI',
      body: 'Frontend tools on top of structured enterprise data — knowledge graphs built for exploration, explainability and validation.'
    },
    {
      title: 'Cross-functional collaboration',
      body: 'Reviews, pairing and architectural discussions with product, design and engineering teams.'
    },
    {
      title: 'Performance & architecture',
      body: 'Infinite scroll, lazy loading, modular components and clean separation of concerns.'
    },
    {
      title: 'Innovation & code quality',
      body: 'Prototypes with emerging tech like Three.js and Svelte; SOLID principles and mentoring peers.'
    }
  ],
  routeLabel: 'Route so far',
  route: [
    {
      years: '2011 – 2015',
      title: 'B.E. Computer Science',
      org: 'Rishiraj Institute of Technology (LNCTS, Rajiv Gandhi Proudyogiki Vishwavidyalaya), Indore'
    },
    { years: '2016 – 2018', title: 'Programmer Analyst', org: 'Cognizant' },
    { years: '2018 – 2022', title: 'Software Designer (Tech Lead)', org: 'Globant' },
    { years: '2022 – 2025', title: 'Staff Engineer', org: 'Nagarro' },
    { years: '2025 – now', title: 'Associate Director (Tech Engineer)', org: 'UBS' }
  ],
  alsoLabel: 'Also on the resume',
  also: 'Delivered a Svelte & SvelteKit webinar supporting internal adoption, five technical articles, and a UINXT 2021 India Edition bonus talk on Svelte.',
  backToStart: 'Back to the start'
};

/**
 * The seven stops in reading (and ride) order. The skill-tree checkpoint sits
 * between Globant and Nagarro — after six years, before the last two levels.
 */
export const trailStops: TrailStop[] = [
  { id: 'start', label: 'Start line' },
  { id: 'cognizant', label: 'Cognizant' },
  { id: 'globant', label: 'Globant' },
  { id: 'skill-tree', label: 'Skill tree' },
  { id: 'nagarro', label: 'Nagarro' },
  { id: 'ubs', label: 'UBS' },
  { id: 'finish', label: 'Finish line' }
];

/** Number label used by the HUD, e.g. "03 / 07". */
export function stopNumber(index: number, total = trailStops.length): string {
  return `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}
