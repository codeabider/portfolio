import type { CaseStudy } from '../../src/lib/types';

export default {
  slug: 'nagarro-bfs-angular-platform',
  company: 'Nagarro Enterprise',
  companyNote: 'Client: a large South African banking & financial services client (anonymised).',
  role: 'Staff Engineer',
  timeframe: 'Jun 2022 – Jul 2025',
  startSort: '2022-06',
  location: 'Pune, India (Remote)',
  summary:
    'Led a small squad on an Angular 18 app for a large South African BFS client: migrated Angular 13 → 18 (~10% smaller bundle), contributed to ~10% fewer user-reported bugs, built a Node.js mock server (~20% effort reduction), and trained 15+ engineers.',
  bullets: [
    'Led a small squad and worked hands-on on an Angular 18 application for a large South African BFS client, delivering user-facing features focused on performance, accessibility and UX.',
    'Collaborated with designers, backend, QA and mobile developers to debug and resolve frontend issues, contributing to a ~10% reduction in user-reported bugs.',
    'Migrated the application from Angular 13 to Angular 18, modernising the codebase and reducing bundle size by ~10% through improved build/tooling practices.',
    'Built and maintained a Node.js / Express mock server to simulate APIs, speeding up frontend development and cutting related effort by ~20%.',
    'Conducted Angular training sessions for 15+ engineers as part of a reskilling initiative, improving team flexibility and delivery capacity.'
  ],
  technologies: ['Angular 18', 'TypeScript', 'RxJS', 'Node.js', 'Express', 'Jasmine', 'Jest'],
  needsReview: false,
  body: `Led an Angular 18 app for a large South African BFS client and migrated Angular 13 to 18.

Approach: version-by-version migration, Express mock server mirroring APIs, cross-functional debugging, training 15+ engineers.

Result: ~10% smaller bundle, ~10% fewer user-reported bugs, ~20% less effort, 15+ engineers trained.

Lessons: mock servers are team infrastructure. Migrations repay careful sequencing.`,
  outcomes: [
    'Angular 13 → 18 migration with ~10% smaller bundle.',
    '~10% fewer user-reported bugs.',
    'Mock server cutting related frontend effort by ~20%.',
    'Angular training delivered to 15+ engineers.'
  ]
} satisfies CaseStudy;
