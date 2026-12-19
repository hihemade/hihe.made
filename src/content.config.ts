import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    code: z.string(),
    price: z.number(), // 0 = chưa có giá, hiện "Nhắn hihe báo giá"
    priceFrom: z.boolean().default(false),
    variants: z.array(z.object({ name: z.string(), price: z.number(), compareAtPrice: z.number().optional(), soldout: z.boolean().default(false), low: z.boolean().default(false) })).default([]),
    ribbon: z.string().optional(),
    compareAtPrice: z.number().optional(),
    category: z.string().default('Khác'),
    status: z.enum(['available', 'preorder', 'soldout']).default('available'),
    images: z.array(z.string()).min(1),
    summary: z.string().optional(),
    material: z.string().optional(),
    size: z.string().optional(),
    leadTime: z.string().optional(),
    batchSize: z.number().optional(),
    shopeeUrl: z.string().url().optional().or(z.literal('')),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    sample: z.boolean().default(false),
  }),
});

export const collections = { products };
