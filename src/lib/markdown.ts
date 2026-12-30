import { marked } from 'marked';
import { base } from '$app/paths';

// Content is local and trusted (authored in this repo), so no sanitiser is
// required. Rendering is synchronous during prerendering.
marked.setOptions({ breaks: false, gfm: true });

/**
 * Prefix root-relative href/src (not protocol-relative //) with the base
 * path. Takes an explicit base for testability; defaults to `$app/paths`
 * base. Scope note: marked-generated output is lowercase, double-quoted —
 * raw-HTML single-quoted/uppercase attributes are out of scope.
 */
export function prefixBase(html: string, basePath: string = base): string {
  if (!basePath) return html;
  return html.replace(
    /\b(href|src)="(\/(?!\/)[^"]*)"/g,
    (_match, attr: string, url: string) => `${attr}="${basePath}${url}"`
  );
}

export function renderMarkdown(source: string): string {
  return prefixBase(marked.parse(source, { async: false }) as string);
}
