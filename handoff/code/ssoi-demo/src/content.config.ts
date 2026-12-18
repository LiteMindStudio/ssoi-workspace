// Content collections: folders of Markdown files read at build time.
// The CMS (/admin) writes to these same folders. Field names here must match public/admin/config.yml.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string().default('Deep foundation testing'),
    icon: z.string().default('dynamic'),
    order: z.number().default(99),
    image: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    client: z.string().optional(),
    location: z.string().optional(),
    service: z.string().optional(),
    year: z.number().optional(),
    image: z.string().optional(),
    art: z.string().default('dynamic'),
    featured: z.boolean().default(true),
    sample: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

export const collections = { services, projects };
