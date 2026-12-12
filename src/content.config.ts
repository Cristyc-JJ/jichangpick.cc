import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum(['机场推荐排行榜', '机场套餐消费决策', '品牌资料核验', '机场推荐使用场景']),
    cover: z.string(),
    coverAlt: z.string(),
    primaryKeyword: z.string(),
    answerFirst: z.string(),
    pubDate: z.string(),
    updatedDate: z.string(),
    relatedArticles: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    sources: z.string(),
  }),
});

export const collections = { articles };
