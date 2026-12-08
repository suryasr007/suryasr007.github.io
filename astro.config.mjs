import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://suryasr007.github.io',
  output: 'static',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  vite: { build: { target: ['chrome90', 'edge90', 'firefox90', 'safari15'], cssTarget: ['chrome90', 'edge90', 'firefox90', 'safari15'] } },
});
