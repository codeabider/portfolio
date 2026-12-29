import type { CaseStudy } from '../../src/lib/types';

export default {
  slug: 'cognizant-accessibility-component-library',
  company: 'Cognizant Technology Solutions',
  role: 'Programmer Analyst',
  timeframe: 'Feb 2016 – May 2018',
  startSort: '2016-02',
  location: 'Pune, India',
  summary:
    'Built WCAG-compliant interfaces tested with JAWS, NVDA, TalkBack and VoiceOver for 100,000+ users, and helped create a shared component library adopted across 5+ modules for US-based BFS clients.',
  bullets: [
    'Converted design mockups into responsive, reusable UI components using JavaScript, jQuery, HTML5, CSS3 and SCSS across multiple enterprise applications.',
    'Built WCAG-compliant interfaces tested with JAWS, NVDA, TalkBack and VoiceOver, improving accessibility for 100,000+ users.',
    'Helped create and maintain a shared component library for US-based BFS clients, adopted across 5+ modules to improve consistency and development speed.',
    'Supported unit testing, regression testing and backend integration, contributing to more stable releases.'
  ],
  technologies: ['JavaScript', 'jQuery', 'HTML5', 'CSS3', 'SCSS', 'WCAG', 'JAWS', 'NVDA', 'TalkBack', 'VoiceOver'],
  needsReview: true,
  body: `## Product context

Multiple enterprise applications for US-based banking & financial services clients. The work was conversion and hardening of design mockups into production UI — with accessibility as a first-class requirement, not an afterthought, and a shared component library emerging as the way to keep many modules consistent.

## Responsibilities & ownership

- Converted design mockups into responsive, reusable UI components with JavaScript, jQuery, HTML5, CSS3 and SCSS across multiple enterprise applications.
- Built WCAG-compliant interfaces and verified them with JAWS, NVDA, TalkBack and VoiceOver.
- Helped create and maintain the shared component library adopted across 5+ modules.
- Supported unit testing, regression testing and backend integration for more stable releases.

## Technical challenges

- Making interfaces genuinely usable with assistive technology across four screen readers — semantics, focus order and labelling, not just visual contrast.
- Keeping components reusable across modules with different teams and requirements, without forcing every use case into one shape.
- Testing thoroughly enough that releases stayed stable when the underlying applications changed.

## Architecture & implementation approach

High level only: a shared component library of reusable, responsive UI primitives built on semantic HTML and CSS/SCSS, consumed by 5+ modules. Accessibility verification with assistive technology was part of the definition of done, and unit/regression testing plus backend integration support guarded releases.

## Collaboration & leadership

Early-career work with a strong team-asset focus: components and accessibility practices built once and reused widely, rather than one-off fixes per module.

## Outcomes

Verified from my resume: WCAG-compliant interfaces tested with JAWS, NVDA, TalkBack and VoiceOver improving accessibility for 100,000+ users; shared component library adopted across 5+ modules for US-based BFS clients.

## Lessons learned

- Accessibility is testable with real assistive technology — and only then is it real.
- A shared library earns its keep when adoption is measured in modules, not just in stories.`,
  architecture: {
    layers: [
      {
        title: 'Experience',
        items: [
          { label: 'Responsive UI components', note: 'HTML5, CSS3, SCSS, jQuery', accent: true },
          { label: 'WCAG compliance', note: 'JAWS, NVDA, TalkBack, VoiceOver' }
        ]
      },
      {
        title: 'Shared library',
        items: [{ label: 'Component library', note: 'adopted across 5+ modules', accent: true }]
      },
      {
        title: 'Delivery',
        items: [{ label: 'Unit & regression testing', note: 'backend integration support' }]
      }
    ]
  },
  outcomes: [
    'WCAG-compliant interfaces tested with JAWS, NVDA, TalkBack and VoiceOver for 100,000+ users.',
    'Shared component library adopted across 5+ modules for US-based BFS clients.'
  ]
} satisfies CaseStudy;
