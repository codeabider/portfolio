import { error } from '@sveltejs/kit';
import { caseStudies, getCaseStudy } from '$lib/content';

export function entries() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function load({ params }: { params: { slug: string } }) {
  const study = getCaseStudy(params.slug);
  if (!study) error(404, `Case study "${params.slug}" not found`);
  return { study };
}
