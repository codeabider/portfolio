import { describe, expect, it } from 'vitest';
import { prefixBase } from '../src/lib/markdown';

describe('prefixBase', () => {
  it('is a no-op when base is empty (local dev / root build)', () => {
    // $app/paths base is '' under vitest, so output must be unchanged.
    expect(prefixBase('<a href="/projects/x/">x</a>')).toBe('<a href="/projects/x/">x</a>');
  });

  it('leaves external and protocol-relative URLs untouched', () => {
    expect(prefixBase('<a href="https://example.com/x">x</a>')).toBe('<a href="https://example.com/x">x</a>');
    expect(prefixBase('<img src="//cdn.example.com/a.png">')).toBe('<img src="//cdn.example.com/a.png">');
    expect(prefixBase('<a href="#anchor">a</a>')).toBe('<a href="#anchor">a</a>');
  });
});
