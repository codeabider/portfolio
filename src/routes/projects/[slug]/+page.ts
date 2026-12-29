import { error } from '@sveltejs/kit';
import { getProject, projects } from '$lib/content';

export function entries() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function load({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) error(404, `Project "${params.slug}" not found`);
  return { project };
}
