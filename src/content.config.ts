import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), kicker: z.string(), year: z.number(),
    order: z.number().default(99),            // lower = shown first
    summary: z.string(), stack: z.array(z.string()),
    live: z.string().url().optional(), repo: z.string().url().optional(), pypi: z.string().url().optional(), docs: z.string().url().optional(), 
    status: z.enum(['shipped', 'building']).default('shipped'), // 'building' = shows under Currently building
    parts: z.array(z.string()).optional(),     // optional expandable checklist
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(), org: z.string(), kind: z.enum(['Internship', 'Open source', 'Program']),
    period: z.string(), location: z.string().default('Remote'),
    order: z.number().default(99), points: z.array(z.string()),
  }),
});

export const collections = { projects, experience };
