import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hihemade.com',
  build: { inlineStylesheets: 'never', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
});
