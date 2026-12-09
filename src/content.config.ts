import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localized = z.object({
  title: z.string(),
  body: z.string(),
  date: z.string(),
  image: z.string().nullish(),
  category: z.enum(['achievement', 'notice', 'event']).default('achievement'),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/news' }),
  schema: z.object({ 'zh-hk': localized, 'zh-cn': localized, en: localized }),
});

export const collections = { news };
