import type { CaseStudy } from '../../src/lib/types';

export default {
  slug: 'globant-react-micro-frontends',
  company: 'Globant India Pvt Ltd',
  role: 'Software Designer (Tech Lead)',
  timeframe: 'May 2018 – May 2022',
  startSort: '2018-05',
  location: 'Pune, India',
  summary:
    'Tech lead on React 17 (~15% fewer post-release issues); refactored a large AEM-based React app into micro-frontends (nearly 50% bundle/load reduction); enhanced a Three.js 360° car visualiser; built an Angular 8 airline booking app from scratch (~30% faster booking).',
  bullets: [
    'Led a team of 3 UI developers on React 17, driving clean modular code through reviews, pairing and debugging, resulting in ~15% fewer post-release issues.',
    'Refactored a large AEM-based React application into a micro-frontend architecture (JSP + React), cutting bundle size and page load times by nearly 50%.',
    'Ramped up on Three.js and react-three-fiber to enhance a 360° car visualiser, improving cross-browser performance, load times and user engagement.',
    'Built an Angular 8 airline booking application from the ground up with SEO and scalability in mind, improving booking speed by ~30% and overall user satisfaction.'
  ],
  technologies: ['React 17', 'Three.js', 'react-three-fiber', 'Angular 8', 'TypeScript', 'AEM', 'Micro-frontends', 'JSP'],
  needsReview: true,
  body: `## Product context

Four years of frontend leadership across several client products: a React 17 application team, a large AEM-based React application, a 360° car visualiser, and an airline booking application built from the ground up. The common thread was taking mature or legacy frontends and making them faster, more modular and easier for teams to change.

## Responsibilities & ownership

- Led a team of 3 UI developers on React 17, setting code quality through reviews, pairing and debugging.
- Designed and delivered the AEM → micro-frontend refactor (JSP + React) for a large application.
- Ramped up on Three.js and react-three-fiber and improved the 360° car visualiser's cross-browser performance, load times and engagement.
- Built an Angular 8 airline booking application from the ground up, with SEO and scalability as explicit requirements.

## Technical challenges

- Splitting a monolithic AEM + React application into independently loadable micro-frontends without breaking the page experience.
- Making a Three.js 360° visualiser perform consistently across browsers and load quickly enough to engage.
- Building a booking flow from scratch that is fast (~30% faster booking) and SEO-aware — a combination that forces deliberate architecture choices early.

## Architecture & implementation approach

High level only: the AEM application moved to micro-frontend boundaries (JSP shell + React micro-frontends) so each part loads only when needed, which is where the nearly 50% bundle and page-load reduction came from. The visualiser used Three.js via react-three-fiber with performance tuning for cross-browser consistency. The booking app used Angular 8 with SEO and scalability in mind from the first commit.

## Collaboration & leadership

As Tech Lead, leadership was practical: code reviews, pairing sessions and hands-on debugging with a team of 3 UI developers, aimed at clean modular code and fewer post-release issues.

## Outcomes

Verified from my resume, with estimates marked approximate: ~15% fewer post-release issues on the React 17 team; nearly 50% reduction in bundle size and page load times in the micro-frontend refactor; ~30% faster booking on the Angular 8 airline application.

## Lessons learned

- Micro-frontends pay when boundaries match real team ownership; splitting for its own sake adds integration cost.
- Booking-flow performance is an architecture decision, not a polish pass — it shapes the app from the start.`,
  architecture: {
    layers: [
      {
        title: 'Micro-frontends',
        items: [
          { label: 'JSP shell', accent: true },
          { label: 'React micro-frontends', note: 'independently loadable' }
        ]
      },
      {
        title: 'Experiences',
        items: [
          { label: 'Three.js 360° car visualiser', note: 'react-three-fiber' },
          { label: 'Angular 8 airline booking', note: 'SEO + scalability' }
        ]
      },
      {
        title: 'Platform',
        items: [{ label: 'AEM (legacy)', note: 'refactored away from monolith' }]
      }
    ]
  },
  outcomes: [
    '~15% fewer post-release issues on the React 17 team (approximate).',
    'Nearly 50% reduction in bundle size and page load times in the AEM → micro-frontend refactor.',
    'Improved cross-browser performance, load times and engagement on the 360° car visualiser.',
    '~30% faster booking on the Angular 8 airline application (approximate).'
  ]
} satisfies CaseStudy;
