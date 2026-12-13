import { defineConfig } from 'astro/config';
import remarkDirective from 'remark-directive';
import remarkBlocks from './src/plugins/remark-blocks.mjs';

// Repo: github.com/RhyshaKachari/why-it-works
// -> served at https://rhyshakachari.github.io/why-it-works/
const base = '/why-it-works';

export default defineConfig({
  site: 'https://rhyshakachari.github.io',
  base,
  markdown: {
    remarkPlugins: [remarkDirective, [remarkBlocks, { base }]],
  },
});
