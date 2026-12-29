import js from '@eslint/js';
import ts from 'typescript-eslint';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

export default ts.config(
  js.configs.recommended,
  ...ts.configs.recommended,
  svelte.configs['flat/recommended'],
  prettier,
  svelte.configs['flat/prettier'],
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // Internal links intentionally use withBase() ($app/paths base) so the
      // static build works under /portfolio; resolve() is not used for that.
      'svelte/no-navigation-without-resolve': 'off',
      // Markdown is authored locally in this repo (trusted), rendered at
      // prerender time — no untrusted input reaches {@html}.
      'svelte/no-at-html-tags': 'off',
      // Each blocks iterate over small, stable content arrays.
      'svelte/require-each-key': 'off'
    }
  },
  {
    files: ['**/*.svelte'],
    languageOptions: {
      parserOptions: {
        parser: ts.parser,
        extraFileExtensions: ['.svelte']
      }
    }
  },
  {
    ignores: ['build/', '.svelte-kit/', 'node_modules/', 'resume/']
  }
);
