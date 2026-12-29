import { base } from '$app/paths';

/** Prefix a root-relative path with the configured base path (e.g. /portfolio). */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return `${base}/${path}`;
  return `${base}${path}`;
}

export function canonical(path: string): string {
  const site = 'https://codeabider.github.io/portfolio';
  return `${site}${path.startsWith('/') ? path : `/${path}`}`;
}
