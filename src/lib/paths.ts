import { base } from '$app/paths';
import { profile } from '../../content/profile';

/** Prefix a root-relative path with the configured base path (e.g. /portfolio). */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return `${base}/${path}`;
  return `${base}${path}`;
}

/** Absolute canonical URL. Origin is the single source in content/profile.ts. */
export function canonical(path: string): string {
  return `${profile.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
