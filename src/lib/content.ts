import type { CaseStudy, Category, Project } from './types';
import { CATEGORIES } from './types';
import { profile } from '../../content/profile';

export { profile };

const projectModules = import.meta.glob('/content/projects/*.ts', { eager: true }) as Record<
  string,
  { default?: Project; project?: Project }
>;
const experienceModules = import.meta.glob('/content/experience/*.ts', { eager: true }) as Record<
  string,
  { default?: CaseStudy; caseStudy?: CaseStudy }
>;

function extract<T>(modules: Record<string, Record<string, T | undefined>>, kind: string): T[] {
  return Object.entries(modules).map(([path, mod]) => {
    const value = (mod.default ?? mod.project ?? mod.caseStudy) as T | undefined;
    if (!value) throw new Error(`Content module ${path} has no default export (${kind}).`);
    return value;
  });
}

function checkUnique<T extends { slug: string }>(items: T[], kind: string): T[] {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.slug) throw new Error(`${kind} entry is missing a slug.`);
    if (seen.has(item.slug)) throw new Error(`Duplicate ${kind} slug: ${item.slug}`);
    seen.add(item.slug);
  }
  return items;
}

export const projects: Project[] = checkUnique(
  extract<Project>(projectModules, 'project'),
  'project'
).sort(
  (a, b) =>
    Number(b.featured) - Number(a.featured) || a.order - b.order || a.title.localeCompare(b.title)
);

export const caseStudies: CaseStudy[] = checkUnique(
  extract<CaseStudy>(experienceModules, 'case study'),
  'case study'
).sort((a, b) => b.startSort.localeCompare(a.startSort));

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function categoryCounts(): Array<{ category: Category; count: number }> {
  return CATEGORIES.map((category) => ({
    category,
    count: projects.filter((p) => p.categories.includes(category)).length
  })).filter((c) => c.count > 0);
}

export function projectsByCategory(category: Category | 'All'): Project[] {
  return category === 'All' ? projects : projects.filter((p) => p.categories.includes(category));
}

export function relatedProjects(project: Project, limit = 3): Project[] {
  const explicit = (project.related ?? [])
    .map((slug) => getProject(slug))
    .filter((p): p is Project => Boolean(p) && p!.slug !== project.slug);
  const byCategory = projects
    .filter((p) => p.slug !== project.slug && !explicit.includes(p) && p.categories.some((c) => project.categories.includes(c)))
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
  return [...explicit, ...byCategory].slice(0, limit);
}
