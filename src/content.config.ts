import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const httpsUrl = z.url().refine((value) => value.startsWith('https://'), 'Must use HTTPS');
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1), summary: z.string().min(1),
    category: z.enum(['AI / Research', 'Systems', 'Applications']),
    kind: z.enum(['personal', 'research', 'coursework', 'team', 'prototype']),
    technologies: z.array(z.string()).min(1),
    status: z.enum(['completed', 'in-progress', 'prototype', 'archived']),
    featured: z.number().optional(), date: z.coerce.date().optional(),
    playable: z.boolean().default(false),
    repository: httpsUrl.optional(),
    publications: z.array(z.object({ title: z.string(), url: httpsUrl })).optional(),
    demo: z.object({ url: httpsUrl, status: z.enum(['available', 'paused', 'planned']), checked: z.coerce.date().optional() }).optional(),
    cover: z.object({ src: z.string().startsWith('/'), alt: z.string().min(1), caption: z.string().min(1), credit: z.string().min(1) }).optional(),
    stageImage: z.string().startsWith('/').optional(),
    architectureDetail: z.object({ src: z.string().startsWith('/'), alt: z.string().min(1), caption: z.string().min(1), credit: z.string().min(1) }).optional(),
    draft: z.boolean().default(true), verification: z.enum(['verified', 'limited']).default('limited'),
  }),
});
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1), description: z.string().min(1), pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(), tags: z.array(z.string()).default([]),
    type: z.enum(['note', 'deep-dive', 'build-log']), relatedProjects: z.array(z.string()).default([]),
    cover: z.object({ src: z.string().startsWith('/'), alt: z.string().min(1), caption: z.string().min(1), credit: z.string().min(1) }).optional(),
    draft: z.boolean().default(true),
  }),
});
export const collections = { projects, blog };
