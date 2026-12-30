import { marked } from 'marked';
import { base } from '$app/paths';

// Content is local and trusted (authored in this repo), so no sanitiser is
// required. Rendering is synchronous during prerendering.
marked.setOptions({ breaks: false, gfm: true });

/** Prefix root-relative href/src (not protocol-relative //) with the base path. */
export function prefixBase(html: string): string {
  if (!base) return html;
  return html.replace(
    /\b(href|src)="(\/[^/][^"]*)"/g,
    (_match, attr: string, url: string) => `${attr}="${base}${url}"`
  );
}

export function renderMarkdown(source: string): string {
  return prefixBase(marked.parse(source, { async: false }) as string);
}
