// @ts-check
import { defineConfig } from 'astro/config';

// Static output: Astro turns everything into plain HTML/CSS at build time.
export default defineConfig({
  site: 'https://www.ssoi.co.in',
  // Inline small CSS files straight into the HTML (saves a request on first load).
  build: { inlineStylesheets: 'auto' },
});
