import { marked } from 'marked';

// Content is local and trusted (authored in this repo), so no sanitiser is
// required. Rendering is synchronous during prerendering.
marked.setOptions({ breaks: false, gfm: true });

export function renderMarkdown(source: string): string {
  return marked.parse(source, { async: false }) as string;
}
