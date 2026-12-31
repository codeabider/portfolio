import { describe, expect, it } from 'vitest';
import {
  RANK_LEVEL,
  SKILL_RANKS,
  SKILL_YEARS_MAX,
  skillBranches,
  skillTreeCopy,
  stopNumber,
  trailChapters,
  trailFinish,
  trailHero,
  trailStops
} from '../content/skills';
import { caseStudies } from '../src/lib/content';

// The resume's TECHNICAL SKILLS table (Feb 2026), verbatim: skill, rank, years.
// Display names only normalise capitalisation (JQuery → jQuery, GIT → Git, …).
const RESUME_SKILLS: Array<[string, string, string]> = [
  ['JavaScript, ES6', 'Advanced', '9+ years'],
  ['HTML5, CSS3, SCSS', 'Advanced', '9+ years'],
  ['Responsive Web Design & Web Accessibility', 'Advanced', '9+ years'],
  ['Angular, TypeScript, RxJS', 'Advanced', '6+ years'],
  ['ReactJS', 'Proficient', '2+ years'],
  ['Svelte, SvelteKit (SSR)', 'Intermediate', '1 year'],
  ['jQuery', 'Intermediate', '1+ years'],
  ['NgRx, Redux', 'Proficient', '3+ years'],
  ['Jasmine / Jest', 'Proficient', '6+ years'],
  ['Git', 'Advanced', '8+ years'],
  ['Three.js', 'Intermediate', '1 year'],
  ['Node.js', 'Beginner', '<1 year']
];

const allSkills = skillBranches.flatMap((b) => b.skills);

describe('skill trail content', () => {
  it('has seven stops in story order, with the skill tree in the middle', () => {
    expect(trailStops.map((s) => s.id)).toEqual([
      'start',
      'cognizant',
      'globant',
      'skill-tree',
      'nagarro',
      'ubs',
      'finish'
    ]);
    expect(trailStops).toHaveLength(7);
    expect(stopNumber(0)).toBe('01 / 07');
    expect(stopNumber(6)).toBe('07 / 07');
  });

  it('tells four roles, oldest first, each linked to an existing case study', () => {
    expect(trailChapters.map((c) => c.id)).toEqual(['cognizant', 'globant', 'nagarro', 'ubs']);
    expect(trailChapters.map((c) => c.timeframe)).toEqual([
      'Feb 2016 – May 2018',
      'May 2018 – May 2022',
      'Jun 2022 – Jul 2025',
      'Aug 2025 – Present'
    ]);
    expect(trailChapters.map((c) => c.role)).toEqual([
      'Programmer Analyst',
      'Software Designer (Tech Lead)',
      'Staff Engineer',
      'Associate Director (Tech Engineer)'
    ]);
    expect(trailChapters.map((c) => c.company)).toEqual([
      'Cognizant Technology Solutions',
      'Globant India',
      'Nagarro Enterprise',
      'UBS Business Solutions'
    ]);
    for (const chapter of trailChapters) {
      expect(chapter.story.length, chapter.id).toBeGreaterThanOrEqual(2);
      expect(chapter.story.join(' ').length, chapter.id).toBeGreaterThan(150);
      expect(chapter.loot.length, chapter.id).toBeGreaterThanOrEqual(2);
      expect(chapter.achievement.value.trim(), chapter.id).not.toBe('');
      expect(chapter.achievement.caption.trim(), chapter.id).not.toBe('');
      const target = chapter.caseStudy.href.replace(/^\/experience\//, '').replace(/\/$/, '');
      expect(
        caseStudies.some((c) => c.slug === target),
        chapter.caseStudy.href
      ).toBe(true);
    }
  });

  it('only uses the resume figures in the narrative', () => {
    const copy = JSON.stringify({ trailHero, trailChapters, trailFinish, skillTreeCopy });
    const percentages = copy.match(/~?\d+%/g) ?? [];
    // "nearly 50%" on the resume; the achievement card shows it as "~50%".
    const allowed = new Set(['~50%', '50%', '~15%', '~30%', '~10%', '~20%']);
    expect(percentages.length).toBeGreaterThan(0);
    for (const value of percentages) expect(allowed.has(value), value).toBe(true);
    expect(copy).not.toMatch(/TODO|lorem ipsum|\.pdf|99\.9%|10x/i);
  });

  it('carries the three owner-supplied personal tags', () => {
    expect(trailHero.player.offClock.map((t) => t.label)).toEqual([
      'Weekend cyclist',
      'PS5 gamer',
      'Kobo reader'
    ]);
    expect(trailHero.title).toContain('10+ years');
    expect(trailHero.player.level).toBe('LV 10+');
  });

  it('maps all 12 resume skills, with the exact resume ranks and years', () => {
    expect(skillBranches).toHaveLength(4);
    expect(allSkills).toHaveLength(RESUME_SKILLS.length);
    expect(allSkills.map((s) => [s.name, s.rank, s.years])).toEqual(RESUME_SKILLS);
    for (const branch of skillBranches) {
      expect(branch.skills.length, branch.id).toBeGreaterThanOrEqual(2);
      expect(branch.title.trim(), branch.id).not.toBe('');
    }
  });

  it('keeps rank counts and bar values consistent with the resume', () => {
    const counts: Record<string, number> = {};
    for (const skill of allSkills) {
      counts[skill.rank] = (counts[skill.rank] ?? 0) + 1;
      expect(skill.yearsValue, skill.name).toBeGreaterThan(0);
      expect(skill.yearsValue, skill.name).toBeLessThanOrEqual(SKILL_YEARS_MAX);
    }
    expect(counts).toEqual({ Advanced: 5, Proficient: 3, Intermediate: 3, Beginner: 1 });
    expect(allSkills.find((s) => s.name === 'Node.js')?.yearsValue).toBe(0.5);
    expect(SKILL_RANKS).toEqual(['Advanced', 'Proficient', 'Intermediate', 'Beginner']);
    expect(RANK_LEVEL).toEqual({ Beginner: 1, Intermediate: 2, Proficient: 3, Advanced: 4 });
  });

  it('finish line reconciles education and every role on the route', () => {
    expect(trailFinish.strengths).toHaveLength(4);
    expect(trailFinish.route.map((r) => r.years)).toEqual([
      '2011 – 2015',
      '2016 – 2018',
      '2018 – 2022',
      '2022 – 2025',
      '2025 – now'
    ]);
    expect(trailFinish.route[0].title).toBe('B.E. Computer Science');
    expect(trailFinish.route[0].org).toContain('Rishiraj Institute of Technology');
    expect(trailFinish.route[0].org).toContain('Indore');
    expect(trailFinish.also).toContain('Svelte & SvelteKit webinar');
    expect(trailFinish.also).toContain('UINXT 2021');
    expect(trailFinish.backToStart).toBe('Back to the start');
  });

  it('never publishes a phone number or resume file reference', () => {
    const everything = JSON.stringify({
      trailHero,
      trailChapters,
      skillBranches,
      skillTreeCopy,
      trailFinish,
      trailStops
    });
    const withoutUrls = everything.replace(/https?:\/\/\S+/g, '');
    expect(withoutUrls).not.toMatch(/\+?\d[\d\s-]{8,}\d/);
    expect(everything).not.toMatch(/hbilaiya2@gmail\.com|9907539616/i);
  });
});
