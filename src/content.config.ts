import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  // Ignore files/dirs starting with _ (drafts, partials)
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    author: z.string().default('MBA Gallery Team'),
    category: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    // The <title> for search engines, when it should say more than the heading and the menu.
    seoTitle: z.string().optional(),
    description: z.string().optional(),
    group: z.string().default('General'),
    order: z.number().default(999),
    groupOrder: z.number().default(999),
    // Shown on the page: which plugin you need for it.
    plan: z.enum(['free', 'pro', 'both']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, docs };
