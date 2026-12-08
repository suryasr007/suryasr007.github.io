import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iamsuryateja.dev',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  markdown: { shikiConfig: { theme: 'github-dark' } },
  build: { inlineStylesheets: 'auto' },
  vite: { build: { target: ['chrome90', 'edge90', 'firefox90', 'safari15'], cssTarget: ['chrome90', 'edge90', 'firefox90', 'safari15'] } },
});
