import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const pages = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

const sitePages = defineCollection({
  loader: glob({
    pattern: "**/*.yaml",
    base: "./src/content/fixed-pages",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    lede: z.string(),
    email: z.string().optional(),
    note: z.string().optional(),
    items: z
      .array(
        z.object({
          title: z.string(),
          text: z.string(),
        }),
      )
      .default([]),
    donateEmbedUrl: z.string().optional(),
    donateUrl: z.string().optional(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/team" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(["executive", "regional"]),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    initials: z.string().optional(),
    order: z.number().default(0),
  }),
});

const chapters = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/chapters" }),
  schema: z.object({
    name: z.string(),
    location: z.string(),
    type: z.string(),
    photo: z.string(),
    photoAlt: z.string(),
    order: z.number().default(0),
  }),
});

const faqs = defineCollection({
  loader: glob({
    pattern: "**/index.mdx",
    base: "./src/content/faqs",
  }),
  schema: z.object({
    question: z.string(),
    order: z.number().default(0),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    details: z.string().optional(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    location: z.string().optional(),
    registrationUrl: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, sitePages, team, chapters, faqs, events };
