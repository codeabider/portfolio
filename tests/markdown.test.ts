import { describe, expect, it } from 'vitest';
import { prefixBase } from '../src/lib/markdown';

describe('prefixBase', () => {
  it('prefixes root-relative href/src with an explicit base', () => {
    expect(prefixBase('<a href="/projects/x/">x</a>', '/portfolio')).toBe(
      '<a href="/portfolio/projects/x/">x</a>'
    );
    expect(prefixBase('<img src="/images/a.png">', '/portfolio')).toBe(
      '<img src="/portfolio/images/a.png">'
    );
  });

  it('prefixes the bare root "/"', () => {
    expect(prefixBase('<a href="/">home</a>', '/portfolio')).toBe('<a href="/portfolio/">home</a>');
  });

  it('leaves external, protocol-relative and fragment URLs untouched', () => {
    expect(prefixBase('<a href="https://example.com/x">x</a>', '/portfolio')).toBe(
      '<a href="https://example.com/x">x</a>'
    );
    expect(prefixBase('<img src="//cdn.example.com/a.png">', '/portfolio')).toBe(
      '<img src="//cdn.example.com/a.png">'
    );
    expect(prefixBase('<a href="#anchor">a</a>', '/portfolio')).toBe('<a href="#anchor">a</a>');
  });

  it('is a no-op when the base is empty (local dev / root build)', () => {
    expect(prefixBase('<a href="/projects/x/">x</a>', '')).toBe('<a href="/projects/x/">x</a>');
    // Default base under Vitest is ''.
    expect(prefixBase('<a href="/projects/x/">x</a>')).toBe('<a href="/projects/x/">x</a>');
  });
});
