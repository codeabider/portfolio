import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, type Project } from '../src/lib/types';
import { caseStudies, categoryCounts, getProject, profile, projects, relatedProjects } from '../src/lib/content';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');

describe('projects', () => {
  it('has at least the 8 curated projects with unique slugs', () => {
    expect(projects.length).toBeGreaterThanOrEqual(8);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const slug of [
      'magical-companion', 'local-ai-observer', 'workout-buddy', 'magic-wand',
      'ai-agent-tutorial', 'workout-tracker', 'birthday-card', 'thank-you-note-threejs'
    ]) {
      expect(getProject(slug), slug).toBeDefined();
    }
  });

  it('every project has required fields non-empty', () => {
    for (const p of projects as Project[]) {
      expect(p.title.trim(), p.slug).not.toBe('');
      expect(p.tagline.trim(), p.slug).not.toBe('');
      expect(p.description.trim(), p.slug).not.toBe('');
      expect(p.body.trim().length, p.slug).toBeGreaterThan(200);
      expect(p.features.length, p.slug).toBeGreaterThanOrEqual(3);
      expect(p.architecture.layers.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.dataFlow.length, p.slug).toBeGreaterThanOrEqual(3);
      expect(p.decisions.length, p.slug).toBeGreaterThanOrEqual(1);
      expect(p.challenges.length, p.slug).toBeGreaterThanOrEqual(1);
      expect(p.lessons.length, p.slug).toBeGreaterThanOrEqual(1);
      expect(p.gallery.length, p.slug).toBeGreaterThanOrEqual(1);
      expect(p.tags.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.stack.length, p.slug).toBeGreaterThanOrEqual(1);
    }
  });

  it('categories are valid and featured set is the expected four', () => {
    for (const p of projects) {
      expect(p.categories.length).toBeGreaterThanOrEqual(1);
      for (const c of p.categories) expect(CATEGORIES).toContain(c);
    }
    const featured = projects.filter((p) => p.featured).map((p) => p.slug);
    // Home featured gallery: 2 frontend-forward (workout-tracker, birthday-card)
    // + 2 applied-AI (magical-companion, local-ai-observer).
    expect(featured).toHaveLength(4);
    for (const slug of ['local-ai-observer', 'magical-companion', 'workout-tracker', 'birthday-card']) {
      expect(featured).toContain(slug);
    }
  });

  it('related slugs exist', () => {
    for (const p of projects) {
      for (const slug of p.related ?? []) expect(getProject(slug), `${p.slug} -> ${slug}`).toBeDefined();
      const related = relatedProjects(p);
      expect(related.length).toBeGreaterThan(0);
      expect(related.every((r) => r.slug !== p.slug)).toBe(true);
    }
  });

  it('gallery assets exist under static/, illustrations are labelled', () => {
    for (const p of projects) {
      for (const item of p.gallery) {
        expect(existsSync(resolve(root, 'static', item.src.replace(/^\//, ''))), item.src).toBe(true);
        if (item.srcSmall) expect(existsSync(resolve(root, 'static', item.srcSmall.replace(/^\//, ''))), item.srcSmall).toBe(true);
        expect(item.alt.trim()).not.toBe('');
        expect(item.caption.trim()).not.toBe('');
        if (item.kind === 'illustration') {
          expect(/illustrat/i.test(item.alt + ' ' + item.caption), p.slug).toBe(true);
          expect(item.src.endsWith('.svg')).toBe(true);
        }
      }
    }
  });

  it('public links are honest: local projects have no fabricated repo URLs', () => {
    for (const p of projects) {
      if (p.repoUrl) expect(p.repoUrl).toMatch(/^https:\/\/github\.com\/codeabider\//);
      if (p.demoUrl) expect(p.demoUrl).toMatch(/^https:\/\//);
      if (!p.repoUrl && !p.demoUrl) expect(p.linksNote?.trim()).toBeTruthy();
    }
  });

  it('category counts cover all projects', () => {
    const total = categoryCounts().reduce((sum, c) => sum + c.count, 0);
    // Categories overlap, so total >= project count.
    expect(total).toBeGreaterThanOrEqual(projects.length);
  });
});

describe('case studies', () => {
  it('has at least the 4 curated roles, sorted newest-first', () => {
    expect(caseStudies.length).toBeGreaterThanOrEqual(4);
    for (const slug of [
      'ubs-knowledge-graph-tooling',
      'nagarro-bfs-angular-platform',
      'globant-react-micro-frontends',
      'cognizant-accessibility-component-library'
    ]) {
      expect(caseStudies.some((c) => c.slug === slug), slug).toBe(true);
    }
    const sorted = [...caseStudies].sort((a, b) => b.startSort.localeCompare(a.startSort));
    expect(caseStudies.map((c) => c.slug)).toEqual(sorted.map((c) => c.slug));
    for (const c of caseStudies) {
      expect(typeof c.needsReview).toBe('boolean');
      expect(c.company.trim()).not.toBe('');
      expect(c.role.trim()).not.toBe('');
      expect(c.body.length).toBeGreaterThan(250);
      expect(c.bullets.length).toBeGreaterThanOrEqual(3);
      expect(c.technologies.length).toBeGreaterThanOrEqual(2);
      expect(c.outcomes?.length).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('profile & privacy', () => {
  it('profile links are well-formed and identity fields present', () => {
    expect(profile.name).toBe('Harshdeep Bilaiya');
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(profile.github).toBe('https://github.com/codeabider');
    expect(profile.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\//);
    expect(profile.siteUrl).toBe('https://codeabider.github.io/portfolio');
    expect(profile.strengths).toHaveLength(4);
    expect(profile.strengths.map((s) => s.title)).toEqual([
      'Data & AI-adjacent UI Development',
      'Cross-functional collaboration',
      'Frontend Performance & Architecture',
      'Innovation & Code Quality'
    ]);
    const strengthCopy = profile.strengths.map((s) => s.body).join(' ');
    for (const phrase of [
      'explainability',
      'architectural discussions',
      'infinite scroll',
      'lazy loading',
      'separation of concerns',
      'SOLID principles',
      'mentor peers'
    ]) {
      expect(strengthCopy, phrase).toContain(phrase);
    }
    expect(profile.writing).toHaveLength(5);
  });

  it('writing and talks link to public sources', () => {
    expect(profile.writing.length).toBeGreaterThanOrEqual(5);
    for (const item of profile.writing) {
      expect(item.title.trim(), 'writing title').not.toBe('');
      expect(item.href, item.title).toMatch(/^https:\/\//);
    }
    expect(profile.talks.length).toBeGreaterThanOrEqual(1);
    for (const talk of profile.talks) {
      expect(talk.title.trim(), 'talk title').not.toBe('');
      expect(talk.href, talk.title).toMatch(/^https:\/\//);
    }
  });

  it('no phone number or placeholder text in published content', () => {
    const everything = [
      JSON.stringify(profile),
      ...projects.map((p) => JSON.stringify(p)),
      ...caseStudies.map((c) => JSON.stringify(c))
    ].join('\n');
    expect(everything).not.toMatch(/TODO|lorem ipsum/i);
    // Phone numbers: 10+ consecutive digits (allowing separators) outside URLs.
    const withoutUrls = everything.replace(/https?:\/\/\S+/g, '');
    expect(withoutUrls).not.toMatch(/\+?\d[\d\s-]{8,}\d/);
    // Resume PDF is intentionally published now (see profile.resumeUrl); strip it
    // before checking for accidental .pdf references.
    const withoutResume = everything.replace(profile.resumeUrl ?? '', '');
    expect(withoutResume).not.toMatch(/\.pdf/i);
  });

  it('static assets exist', () => {
    expect(existsSync(resolve(root, 'static/favicon.svg'))).toBe(true);
    expect(existsSync(resolve(root, 'static/og-image.png'))).toBe(true);
    expect(existsSync(resolve(root, 'static/.nojekyll'))).toBe(true);
    expect(existsSync(resolve(root, 'static/resume.pdf'))).toBe(true);
  });

  it('og-image is 1200x630 (PNG header check)', () => {
    const buf = readFileSync(resolve(root, 'static/og-image.png'));
    expect(buf.readUInt32BE(16)).toBe(1200);
    expect(buf.readUInt32BE(20)).toBe(630);
  });
});
