import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const mathCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/math' }),
  schema: z.object({
    title: z.string(),
    course: z.string(),
    branch: z.enum(['algebra', 'analysis', 'probs-stats', 'topology-geometry']),
    chapter: z.number().optional(),
    order: z.number().default(1),
    summary: z.string().optional(),
    status: z.enum(['draft', 'studying', 'completed']).default('studying'),
    prerequisites: z.array(z.string()).default([]),
    references: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    updatedAt: z.coerce.date().optional(),
  }),
});

const aiCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ai' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    category: z.string().default('Deep Learning'),
    summary: z.string(),
    status: z.enum(['draft', 'studying', 'completed']).default('studying'),
    readingTime: z.string().optional(),
    references: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

export const collections = {
  math: mathCollection,
  ai: aiCollection,
};
