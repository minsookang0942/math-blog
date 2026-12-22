import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { latexMacros } from './src/config/latex-macros';
import { remarkMathBlocks } from './src/plugins/remark-math-blocks';

const site = process.env.SITE_URL || 'https://example.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
    remarkPlugins: [remarkMath, remarkMathBlocks],
    rehypePlugins: [
      [
        rehypeKatex,
        {
          macros: latexMacros,
          strict: false,
          trust: true,
        },
      ],
    ],
  },
});
