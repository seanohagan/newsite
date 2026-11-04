import {defineCollection, reference} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';

const authors = defineCollection({
    loader: glob({pattern: '**/*.{md,mdx}', base: './src/content/authors'}),
    schema: z.object({
        name: z.string(),
        avatar: z.string().optional(),
        occupation: z.string().optional(),
        company: z.string().optional(),
        email: z.string().email(),
        twitter: z.string().url().optional(),
        linkedin: z.string().url().optional(),
        github: z.string().url().optional(),
        layout: z.string().url().optional(),
    }),
});

const blog = defineCollection({
    loader: glob({pattern: '**/*.{md,mdx}', base: './src/content/blog'}),
    schema: z.object({
        title: z.string(),
        date: z.coerce.date(),
        tags: z.array(reference('tags')).prefault(['default']),
        lastmod: z.coerce.date().optional(),
        draft: z.boolean().default(false),
        summary: z.string().optional(),
        images: z.string().optional(),
        authors: z.array(reference('authors')).prefault(['default']),
        // TODO: Add support for tags-and-list layout
        layout: z.enum(['list', 'tags-and-list']).default('list'),
        bibliography: z.string().optional(),
        canonicalUrl: z.string().optional(), // Maybe remove later, as Astro provide a better solution for canonical urls
        // Add related posts
        related: z.array(reference('blog')).default([]),
    }),
});

const tags = defineCollection({
    loader: glob({pattern: '**/*.{md,mdx}', base: './src/content/tags'}),
    schema: z.object({
        name: z.string(),
        description: z.string().optional(),
        // TODO: Add support for images and layout
        // image: z.string().optional(),
        // layout: z.string().optional(),
    }),
});

export const collections = {blog, authors, tags};
