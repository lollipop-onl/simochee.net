import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  profile: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/profile' }),
    schema: z.object({
      name: z.string(),
      role: z.string(),
      avatarUrl: z.string(),
    }),
  }),
  tools: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/tools' }),
    schema: z.object({
      published: z.boolean().optional(),
      title: z.string(),
      description: z.string().optional(),
    }),
  }),
};
