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
    'Led a small squad on an Angular 18 application for a large South African BFS client: migrated Angular 13 → 18 (~10% smaller bundle), contributed to ~10% fewer user-reported bugs, built a Node.js mock server (~20% effort reduction), and trained 15+ engineers.',
  bullets: [
    'Led a small squad and worked hands-on on an Angular 18 application for a large South African BFS client, delivering user-facing features focused on performance, accessibility and UX.',
    'Collaborated with designers, backend, QA and mobile developers to debug and resolve frontend issues, contributing to a ~10% reduction in user-reported bugs.',
    'Migrated the application from Angular 13 to Angular 18, modernising the codebase and reducing bundle size by ~10% through improved build/tooling practices.',
    'Built and maintained a Node.js / Express mock server to simulate APIs, speeding up frontend development and cutting related effort by ~20%.',
    'Conducted Angular training sessions for 15+ engineers as part of a reskilling initiative, improving team flexibility and delivery capacity.'
  ],
  technologies: ['Angular 18', 'TypeScript', 'RxJS', 'Node.js', 'Express', 'Jasmine', 'Jest'],
  needsReview: true,
  body: `## Product context

A large South African banking & financial services client (anonymised) needed a modern, reliable Angular web application. The work combined hands-on feature delivery with platform modernisation — migration, tooling and developer experience — across a squad working with designers, backend, QA and mobile teams.

## Responsibilities & ownership

- Led a small squad, working hands-on on user-facing features with explicit focus on performance, accessibility and UX.
- Migrated the application from Angular 13 to Angular 18, modernising the codebase and reducing bundle size by ~10% through improved build/tooling practices.
- Built and maintained a Node.js / Express mock server that simulated APIs, decoupling frontend development from backend readiness.
- Ran Angular training for 15+ engineers as part of a reskilling initiative.

## Technical challenges

- Migrating a large production Angular codebase across five major versions without destabilising delivery.
- Reproducing backend behaviour faithfully enough in a mock server that frontend work could proceed in parallel — and be trusted.
- Reducing user-reported bugs by fixing root causes across frontend boundaries (design, backend, QA, mobile) rather than patching symptoms.

## Architecture & implementation approach

High level only: an Angular 18 single-page application consuming REST APIs, with an Express mock server mirroring API contracts for parallel development. Migration proceeded version by version with build/tooling improvements (bundle analysis, updated configuration) rather than a single big-bang rewrite. The mock server was treated as a shared team asset, not a personal shortcut.

## Collaboration & leadership

Collaboration was the delivery mechanism: debugging and fixing issues with designers, backend, QA and mobile developers, and training 15+ engineers so the team could flex across work. As a Staff Engineer the emphasis was on squad-level outcomes — fewer user-reported bugs, faster frontend iteration — not just individual tickets.

## Outcomes

Verified from my resume, with estimates marked approximate: ~10% reduction in user-reported bugs; bundle size reduced by ~10% in the Angular 13 → 18 migration; mock server cut related effort by ~20%; Angular training delivered to 15+ engineers.

## Lessons learned

- A good mock server is team infrastructure: contract fidelity matters more than feature completeness.
- Major-version migrations repay careful sequencing — tooling first, then framework — so each step is independently verifiable.`,
  architecture: {
    layers: [
      {
        title: 'Experience',
        items: [{ label: 'Angular 18 SPA', note: 'TypeScript, RxJS', accent: true }]
      },
      {
        title: 'Development',
        items: [
          { label: 'Node.js / Express mock server', note: 'API simulation', accent: true },
          { label: 'Build & tooling', note: 'bundle reduction ~10%' }
        ]
      },
      {
        title: 'Backend',
        items: [{ label: 'REST APIs', note: 'BFS client systems (anonymised)' }]
      }
    ]
  },
  outcomes: [
    'Angular 13 → 18 migration with bundle size reduced by ~10% (approximate).',
    'Contributed to a ~10% reduction in user-reported bugs (approximate).',
    'Node.js / Express mock server cutting related frontend effort by ~20% (approximate).',
    'Angular training delivered to 15+ engineers.'
  ]
} satisfies CaseStudy;
