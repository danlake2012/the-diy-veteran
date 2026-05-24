import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('DIY Veteran'),
    featured: z.boolean().default(false),
    featuredImage: z.string(),
    category: z.string(),
    youtubeId: z.string().optional(),
    tools: z.array(z.string()).default([]),
    affiliateLinks: z.array(z.object({
      text: z.string(),
      url: z.string(),
      platform: z.enum(['amazon', 'other']).default('amazon'),
    })).default([]),
    seoKeywords: z.array(z.string()).default([]),
    relatedPosts: z.array(z.string()).default([]),
  }),
});

const toolsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    description: z.string(),
    image: z.string(),
    affiliateUrl: z.string(),
    platform: z.enum(['amazon', 'other']).default('amazon'),
    price: z.string().optional(),
    rating: z.number().min(0).max(5).optional(),
    featured: z.boolean().default(false),
    category: z.string(),
    relatedBlogPosts: z.array(z.string()).default([]),
  }),
});

const categoriesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

export const collections = {
  blog: blogCollection,
  tools: toolsCollection,
  categories: categoriesCollection,
};
