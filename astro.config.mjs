import { defineConfig } from 'astro/config';
import remarkDirective from 'remark-directive';
import remarkBlocks from './src/plugins/remark-blocks.mjs';

// Repo: github.com/RhyshaKachari/fixed-that-for-you
// -> served at https://rhyshakachari.github.io/fixed-that-for-you/
const base = '/fixed-that-for-you';

export default defineConfig({
  site: 'https://rhyshakachari.github.io',
  base,
  markdown: {
    remarkPlugins: [remarkDirective, [remarkBlocks, { base }]],
  },
});
