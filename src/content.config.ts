import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string().min(1),
        // Drafts are scaffolded with an empty description; published posts need one for the feed and meta tags.
        description: z.string(),
        // A bare YAML date (2026-12-18) parses to a Date; z.date() rejects strings like "soon" instead of coercing to Invalid Date.
        date: z.date(),
        tags: z.array(z.string().min(1)).min(1),
        draft: z.boolean(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
      })
      .refine((p) => p.draft || p.description.trim().length > 0, {
        message: 'description is required once draft is false',
        path: ['description'],
      }),
});

export const collections = { posts };
