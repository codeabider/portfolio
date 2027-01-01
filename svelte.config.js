import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  compilerOptions: {
    runes: true
  },
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: '404.html',
      precompress: false,
      strict: true
    }),
    paths: {
      base: process.env.BASE_PATH || ''
    },
    prerender: {
      handleHttpError: ({ path, referrer, message }) => {
        if (path.startsWith('/videos/projects/')) return;
        throw new Error(message);
      }
    },
    alias: {
      $content: '../content'
    }
  }
};

export default config;
