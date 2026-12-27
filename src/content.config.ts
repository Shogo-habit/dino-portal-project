import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const topicsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/topics" }),
  schema: z.object({
    id: z.string(),
    date: z.string(),
    updatedDate: z.string().optional(),
    category: z.string(),
    title: z.string(),
    summary: z.string(),
    image: z.string(),
    securityLevel: z.string().optional(),
    relatedSpecimens: z.array(z.string()).default([]),
    faqs: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).default([]),
  })
});

const dinosaursCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/dinosaurs" }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    kana: z.string(),
    aliases: z.array(z.string()).default([]),
    scientificName: z.string(),
    era: z.string(),
    region: z.string(),
    diet: z.string(),
    length: z.string(),
    weight: z.string(),
    image: z.string(),
    gallery: z.array(z.string()).default([]),
    group: z.string(),
    description: z.string(),
    bioTraits: z.array(z.object({
      trait: z.string(),
      value: z.string(),
      detail: z.string(),
    })).default([]),
    quickSpecs: z.object({
      toothLength: z.string().optional(),
      toothCount: z.string().optional(),
      dailyFood: z.string().optional(),
      speed: z.string().optional(),
      lifespan: z.string().optional(),
    }).optional(),
    customFaqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })).default([]),
    scienceUpdates: z.array(z.object({
      topic: z.string(),
      beforeLabel: z.string(),
      before: z.string(),
      afterLabel: z.string().default("最新の科学"),
      after: z.string(),
    })).default([]),
    compareIds: z.array(z.string()).default([]),
    cyberMetadata: z.object({
      bottomGap: z.number(),
      realHeight: z.number(),
      realLength: z.number(),
      contentHeightPx: z.number(),
      sourceRes: z.number(),
      dinoLeft: z.string().optional(),
      refRight: z.string().optional(),
      dinoOffsetY: z.union([z.string(), z.number()]).optional(),
      dinoTagOffsetX: z.union([z.string(), z.number()]).optional(),
      zoom: z.number(),
      refScale: z.number().optional(),
    }).optional(),
    references: z.array(z.object({
      title: z.string(),
      journal: z.string(),
      year: z.number(),
      url: z.string(),
    })).default([]),
  })
});

export const collections = {
  'topics': topicsCollection,
  'dinosaurs': dinosaursCollection,
};
