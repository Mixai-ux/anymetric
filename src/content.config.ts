import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.strictObject({ q: z.string(), a: z.string() }));
const stats = z.array(z.strictObject({ value: z.string(), label: z.string() }));
// draft = page works by its address but is noindex and absent from hreflang, sitemap and llms.txt.
const status = z.enum(['published', 'draft']).default('published');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const pages = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/pages' }),
  schema: z.strictObject({
    title: z.string().max(56),
    description: z.string().min(50).max(160),
    nav: z.string(),
    crumb: z.string().optional(),
    parent: z.string().optional(), // middle breadcrumb
    h1: z.string(),
    sub: z.string(),
    service: z.strictObject({ name: z.string(), type: z.string() }).optional(),
    form: z.enum(['audit', 'playbook']).default('audit'),
    stats: stats.default([]),
    status,
    updated: date,
    source: z.string().optional(), // hash of the EN file this translation was made from
    faq,
    related: z.array(z.strictObject({ page: z.string(), label: z.string().optional(), note: z.string() })),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/legal' }),
  schema: z.strictObject({ title: z.string(), date: z.string() }),
});

// UI strings and homepages: every language must have the same keys (checked by `npm run i18n`).
const ui = defineCollection({ loader: glob({ pattern: '*.yaml', base: './src/content/ui' }), schema: z.any() });
const home = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/home' }),
  schema: z.looseObject({ title: z.string().max(65), description: z.string().max(160), updated: date, status }),
});

// Insights: every article exists in every language (scripts/check.mjs). Strings of the section itself are in insights/<lang>.yaml.
const articles = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/articles' }),
  schema: z.strictObject({
    title: z.string().max(56),
    description: z.string().min(50).max(160),
    h1: z.string(),
    sub: z.string(),
    published: date,
    updated: date,
    status,
    related: z.array(z.strictObject({ page: z.string(), note: z.string() })),
  }),
});
const insights = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/insights' }),
  schema: z.strictObject({ nav: z.string(), title: z.string().max(56), description: z.string().min(50).max(160), h1: z.string(), sub: z.string(), published: z.string(), related: z.string(), status }),
});

export const collections = { articles, insights, pages, legal, ui, home };
