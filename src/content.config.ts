import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** "2024-07" or "2016" (month unknown). */
const yearMonth = z.string().regex(/^\d{4}(-\d{2})?$/, 'Use YYYY-MM or YYYY');

/**
 * Career history. Single source of truth for the home-page timeline and the
 * /resume page, so they can't drift apart. Must match the résumé PDF.
 */
const experience = defineCollection({
  loader: file('src/content/experience.yaml'),
  schema: z.object({
    org: z.string(),
    orgShort: z.string().optional(),
    title: z.string(),
    employmentType: z.enum(['full-time', 'contract', 'adjunct', 'internship']),
    location: z.string().optional(),
    start: yearMonth,
    end: yearMonth.nullable(), // null = present
    /** One line, shown collapsed in the timeline. */
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    /** Shown in the main timeline; false = behind "Show earlier roles". */
    featured: z.boolean().default(true),
    /** Included on /resume (mirrors the PDF). */
    onResume: z.boolean().default(true),
    /** Slug of a /work case study, if there is one. */
    caseStudy: z.string().optional(),
  }),
});

/** Case studies (Phase 5). */
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    role: z.string(),
    period: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

const post = defineCollection({
  loader: glob({ base: './src/content/post', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string(),
      publishDate: z.coerce.date(),
      updateDate: z.coerce.date().optional(),
      image: image().optional(),
      category: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { experience, work, post };
