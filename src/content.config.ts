import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({
    pattern: ["**/*.md", "**/*.mdx"],
    base: "./src/content/blog",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    readTime: z.string(),
    hero: z.string(),
    heroAlt: z.string().optional(),
    ogImage: z.string().optional(),
    ogDescription: z.string().optional(),
    sample: z.boolean().default(false),
    draft: z.boolean().default(false),
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
    studyGrade: z.number().int().min(1).max(12).optional(),
    lessonOrder: z.number().int().optional(),
    lang: z.enum(["en", "vi"]).default("en"),
    unlisted: z.boolean().default(false),
    redirectTo: z.string().optional(),
  }),
});

export const collections = { blog };
