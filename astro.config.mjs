import { defineConfig } from 'astro/config';
import { target } from './src/lib/locales.mjs';

export default defineConfig({
  site: target.site,
  outDir: target.outDir,
  build: { format: 'preserve', inlineStylesheets: 'never' },
  // Same URLs as before: /product-audit, no trailing slash.
  trailingSlash: 'ignore',
  compressHTML: true,
  vite: { build: { assetsInlineLimit: 0 } },
});
