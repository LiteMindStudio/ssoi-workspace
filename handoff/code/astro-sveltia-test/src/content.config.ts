// Content collections = folders of Markdown files that Astro reads at build time.
// The CMS writes to these same folders, so whatever the client edits shows up here.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(99),
    image: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string().optional(),
    location: z.string().optional(),
    service: z.string().optional(),
    year: z.number().optional(),
    image: z.string().optional(),
  }),
});

export const collections = { services, projects };
