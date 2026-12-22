// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alefeans.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
      wrap: false,
    },
  },
  security: {
    csp: {
      // Scripts stay hash-locked; Shiki's per-token colours and KaTeX's layout need inline style attributes.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
      // Everything is served from the same origin; no third-party scripts, fonts or images.
      directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self' data:", "base-uri 'self'", "form-action 'self'"],
    },
  },
});
