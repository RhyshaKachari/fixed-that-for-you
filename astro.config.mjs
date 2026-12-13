import { defineConfig } from 'astro/config';
import remarkDirective from 'remark-directive';
import remarkBlocks from './src/plugins/remark-blocks.mjs';

// User site repo: github.com/RhyshaKachari/rhyshakachari.github.io
// -> served at https://rhyshakachari.github.io/ (no base path needed)
export default defineConfig({
  site: 'https://rhyshakachari.github.io',
  markdown: {
    remarkPlugins: [remarkDirective, remarkBlocks],
  },
});
