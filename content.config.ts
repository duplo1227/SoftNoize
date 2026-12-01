import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const pageSchema = z.object({
  pageId: z.string(),
  title: z.string(),
  description: z.string(),
  h1: z.string(),
  noindex: z.boolean().optional(),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
})

export default defineContentConfig({
  collections: {
    pages_pl: defineCollection({ type: 'page', source: { include: 'pl/*.md', prefix: '' }, schema: pageSchema }),
    pages_ru: defineCollection({ type: 'page', source: { include: 'ru/*.md', prefix: '' }, schema: pageSchema }),
    pages_uk: defineCollection({ type: 'page', source: { include: 'uk/*.md', prefix: '' }, schema: pageSchema }),
    blog_pl: defineCollection({ type: 'page', source: { include: 'blog/pl/*.md', prefix: '' }, schema: blogSchema() }),
    blog_ru: defineCollection({ type: 'page', source: { include: 'blog/ru/*.md', prefix: '' }, schema: blogSchema() }),
    blog_uk: defineCollection({ type: 'page', source: { include: 'blog/uk/*.md', prefix: '' }, schema: blogSchema() }),
  },
})

function blogSchema() {
  return z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    slug: z.string(),
    translationKey: z.string(),
    relatedPage: z.string(),
    date: z.string(),
    readingMinutes: z.number().optional(),
    video: z.string().optional(),
    draft: z.boolean().default(true),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  })
}
