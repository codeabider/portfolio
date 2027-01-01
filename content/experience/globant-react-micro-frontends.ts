import type { CaseStudy } from '../../src/lib/types';

export default {
  slug: 'globant-react-micro-frontends',
  company: 'Globant India Pvt Ltd',
  role: 'Software Designer (Tech Lead)',
  timeframe: 'May 2018 – May 2022',
  startSort: '2018-05',
  location: 'Pune, India',
  summary:
    'Tech lead on React 17 (~15% fewer post-release issues); split a large AEM React app into micro-frontends (~50% bundle/load reduction); enhanced a Three.js 360° car visualiser; built an Angular 8 airline booking app (~30% faster booking).',
  bullets: [
    'Led a team of 3 UI developers on React 17, driving clean modular code through reviews, pairing and debugging, resulting in ~15% fewer post-release issues.',
    'Refactored a large AEM-based React application into a micro-frontend architecture (JSP + React), cutting bundle size and page load times by nearly 50%.',
    'Ramped up on Three.js and react-three-fiber to enhance a 360° car visualiser, improving cross-browser performance, load times and user engagement.',
    'Built an Angular 8 airline booking application from the ground up with SEO and scalability in mind, improving booking speed by ~30% and overall user satisfaction.'
  ],
  technologies: ['React 17', 'Three.js', 'react-three-fiber', 'Angular 8', 'TypeScript', 'AEM', 'Micro-frontends', 'JSP'],
  needsReview: false,
  body: `Led a React 17 team, split a large AEM app into micro-frontends, enhanced a Three.js car visualiser, and built an Angular 8 booking app.

Approach: JSP + React micro-frontends, performance tuning for Three.js, SEO-aware Angular architecture.

Result: ~15% fewer post-release issues, nearly 50% bundle and page-load reduction, ~30% faster booking.

Lessons: micro-frontends pay when boundaries match team ownership. Booking performance is an architecture decision from day one.`,
  outcomes: [
    '~15% fewer post-release issues on the React 17 team.',
    'Nearly 50% reduction in bundle size and page load times.',
    '~30% faster booking on the Angular 8 airline application.'
  ]
} satisfies CaseStudy;
