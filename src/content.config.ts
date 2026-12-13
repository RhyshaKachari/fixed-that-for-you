import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    type: z.enum(['teardown', 'improvement', 'review']),
    area: z.string().optional(),
    date: z.coerce.date(),
    readTime: z.number().optional(),
    tldr: z.array(z.string()).optional(),
    metrics: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
