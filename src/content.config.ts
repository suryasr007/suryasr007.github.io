import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*/index.md' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    tags: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]),
    draft: z.boolean().default(true),
    cover: image().optional(),
    coverAlt: z.string().optional(),
  }).refine(data => !data.cover || Boolean(data.coverAlt?.trim()), {
    message: 'A cover image requires descriptive coverAlt text.',
    path: ['coverAlt'],
  }),
});
export const collections = { blog };
