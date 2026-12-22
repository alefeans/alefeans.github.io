# alefeans

A minimalist personal blog built with [Astro](https://astro.build): static HTML, no client framework, no third-party scripts, fonts or trackers.

Light and dark themes follow the system and the toggle remembers your pick. Code is highlighted with Shiki, maths is rendered at build time with KaTeX, and images stored beside a post are optimized to WebP.

## Write

Each post is one folder with one Markdown file:

```
src/content/posts/<slug>/index.md
```

Scaffold a draft (the first argument is the title, the rest are tags):

```sh
npm run new -- "My new post" software security
```

Front matter, all checked at build time (a missing, misspelled or wrongly typed field fails the build):

```yaml
---
title: My new post
description: One sentence for the feed, search results and link previews.
date: 2026-12-22        # newest first on the home page
tags: [software, security]
draft: true             # true = hidden from the published site
cover: ./cover.png      # optional, an image beside the post
coverAlt: Short description of the cover   # optional
---
```

Put images next to `index.md` and reference them as `![alt text](./picture.png)`.
Use `$...$` for inline maths and `$$...$$` for display maths. Fenced code blocks take a language: ` ```ts `.

## Preview

```sh
npm ci          # first time only
npm run dev     # http://localhost:4321, drafts are visible here
```

`npm run build && npm run preview` serves the production build exactly as published; drafts are excluded.

## Publish

1. Set `draft: false` and fill in `description`.
2. Commit and push to `main`.

The workflow in `.github/workflows/deploy.yml` runs `npm ci`, builds the site and deploys `dist/` to GitHub Pages. Pull requests run the same build as a check. The site address is set in `astro.config.mjs` (`site`).

## Security

- Content-Security-Policy is a `<meta>` tag with a hash for each script; there are no third-party origins.
- `package-lock.json` is committed and CI installs with `npm ci`.
- Dependabot (`.github/dependabot.yml`) opens weekly updates for npm packages and GitHub Actions.
- Styles allow `'unsafe-inline'` only because Shiki (code colours) and KaTeX (maths layout) write inline `style` attributes.

## Layout

| Path | Purpose |
| --- | --- |
| `src/content.config.ts` | Front matter schema |
| `src/lib/posts.ts` | Sorting, drafts, tags, reading time, page size (10) |
| `src/pages/` | Home (paginated), tags, post, about, 404, RSS |
| `src/styles/global.css` | All styling and theme colours |
| `scripts/new-post.mjs` | The `npm run new` scaffolder |
