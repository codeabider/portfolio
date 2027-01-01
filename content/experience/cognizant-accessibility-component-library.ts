import type { CaseStudy } from '../../src/lib/types';

export default {
  slug: 'cognizant-accessibility-component-library',
  company: 'Cognizant Technology Solutions',
  role: 'Programmer Analyst',
  timeframe: 'Feb 2016 - May 2018',
  startSort: '2016-02',
  location: 'Pune, India',
  summary:
    'WCAG-compliant interfaces for 100,000+ users; shared component library adopted across 5+ modules for US BFS clients.',
  bullets: [
    'Converted design mockups into responsive, reusable UI components using JavaScript, jQuery, HTML5, CSS3 and SCSS across multiple enterprise applications.',
    'Built WCAG-compliant interfaces tested with JAWS, NVDA, TalkBack and VoiceOver, improving accessibility for 100,000+ users.',
    'Helped create and maintain a shared component library for US-based BFS clients, adopted across 5+ modules to improve consistency and development speed.',
    'Supported unit testing, regression testing and backend integration, contributing to more stable releases.'
  ],
  technologies: ['JavaScript', 'jQuery', 'HTML5', 'CSS3', 'SCSS', 'WCAG', 'JAWS', 'NVDA', 'TalkBack', 'VoiceOver'],
  needsReview: false,
  body: `Built WCAG-compliant interfaces for 100,000+ users and a shared component library used across 5+ modules.

Converted design mockups into responsive components with JavaScript, jQuery, HTML5, CSS3 and SCSS. Verified WCAG with JAWS, NVDA, TalkBack and VoiceOver. Added unit and regression tests plus backend integration support.

Lessons: accessibility only counts when tested with real assistive tech. Shared libraries pay off when adoption is measured in modules.`,
  outcomes: [
    'WCAG-compliant interfaces tested with four screen readers for 100,000+ users.',
    'Shared component library adopted across 5+ modules.'
  ]
} satisfies CaseStudy;
