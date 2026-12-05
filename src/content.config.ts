import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const toneSchema = z.enum(["sand", "blush", "stone"]).optional();

const buttonSchema = z.object({
  label: z.string(),
  href: z.string(),
  style: z.enum(["primary", "ghost", "light", "link"]).default("primary"),
});

const bulletSchema = z.object({
  title: z.string().optional(),
  text: z.string(),
});

const cardSchema = z.object({
  title: z.string(),
  text: z.string(),
  href: z.string().optional(),
  linkLabel: z.string().optional(),
});

const sectionBase = {
  id: z.string().optional(),
  tone: toneSchema,
};

const sectionSchema = z.discriminatedUnion("type", [
  z.object({
    ...sectionBase,
    type: z.literal("hero"),
    heading: z.string(),
    lede: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    dotImage: z.string().optional(),
    dotAlt: z.string().optional(),
    badgeValue: z.string().optional(),
    badgeLabel: z.string().optional(),
    note: z.string().optional(),
    buttons: z.array(buttonSchema).default([]),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("pageHead"),
    heading: z.string(),
    lede: z.string(),
    buttons: z.array(buttonSchema).default([]),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("marquee"),
    items: z.array(z.string()).min(1),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("cards"),
    heading: z.string(),
    intro: z.string().optional(),
    items: z.array(cardSchema).min(1),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("split"),
    heading: z.string(),
    body: z.string().optional(),
    bullets: z.array(bulletSchema).default([]),
    note: z.string().optional(),
    buttons: z.array(buttonSchema).default([]),
    media: z.string().optional(),
    mediaAlt: z.string().optional(),
    caption: z.string().optional(),
    mediaPosition: z.enum(["left", "right"]).default("right"),
    mediaStyle: z.enum(["plain", "portrait", "landscape", "card"]).default("landscape"),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("columns"),
    heading: z.string(),
    intro: z.string().optional(),
    columns: z
      .array(
        z.object({
          heading: z.string().optional(),
          body: z.string().optional(),
          bullets: z.array(bulletSchema).default([]),
          buttons: z.array(buttonSchema).default([]),
          card: z.boolean().default(false),
        }),
      )
      .min(1)
      .max(3),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("quote"),
    quote: z.string(),
    attribution: z.string(),
    image: z.string(),
    imageAlt: z.string(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("stats"),
    heading: z.string(),
    intro: z.string().optional(),
    items: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
        }),
      )
      .min(1),
    listHeading: z.string().optional(),
    bullets: z.array(bulletSchema).default([]),
    aside: z
      .object({
        image: z.string(),
        alt: z.string(),
        caption: z.string(),
      })
      .optional(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("feature"),
    heading: z.string(),
    body: z.string().optional(),
    image: z.string(),
    imageAlt: z.string(),
    buttons: z.array(buttonSchema).default([]),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("steps"),
    heading: z.string(),
    intro: z.string().optional(),
    body: z.string().optional(),
    items: z
      .array(
        z.object({
          title: z.string(),
          text: z.string(),
        }),
      )
      .min(1),
    buttons: z.array(buttonSchema).default([]),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("units"),
    heading: z.string(),
    intro: z.string().optional(),
    items: z.array(z.string()).min(1),
    buttons: z.array(buttonSchema).default([]),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("chapterGrid"),
    heading: z.string(),
    intro: z.string().optional(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("brandPlaque"),
    image: z.string(),
    alt: z.string(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("ctaBand"),
    heading: z.string(),
    body: z.string().optional(),
    buttons: z.array(buttonSchema).min(1),
  }),
]);

const pages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    sections: z.array(sectionSchema).default([]),
  }),
});

const sitePages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/fixed-pages" }),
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
  loader: glob({ pattern: "**/*.md", base: "./src/content/team" }),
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
  loader: glob({ pattern: "**/*.md", base: "./src/content/chapters" }),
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
  loader: glob({ pattern: "**/*.md", base: "./src/content/faqs" }),
  schema: z.object({
    question: z.string(),
    order: z.number().default(0),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    location: z.string().optional(),
    registrationUrl: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, sitePages, team, chapters, faqs, events };
