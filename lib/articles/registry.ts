import type { Article } from './types.ts'
import { BATCH_1 } from './batch-1.ts'
import { BATCH_2 } from './batch-2.ts'
import { BATCH_3 } from './batch-3.ts'
import { BATCH_4 } from './batch-4.ts'
import { BATCH_5 } from './batch-5.ts'
import { BATCH_6 } from './batch-6.ts'
import { BATCH_7 } from './batch-7.ts'
import { BATCH_8 } from './batch-8.ts'

export type { Article, ArticleSection, ArticleFaq, ArticleCategory } from './types.ts'
export { renderInline, articleToMarkdown } from './types.ts'

export const GUIDE_CATEGORIES = ['Foundations', 'Playbooks', 'Technical'] as const

// All published guides, newest first. Batches are merged here so pages,
// the sitemap, the markdown layer, and the RSS feed share one source.
const ALL: Article[] = [...BATCH_1, ...BATCH_2, ...BATCH_3, ...BATCH_4, ...BATCH_5, ...BATCH_6, ...BATCH_7, ...BATCH_8].sort((a, b) =>
  a.published === b.published ? a.title.localeCompare(b.title) : b.published.localeCompare(a.published),
)

export const ARTICLES: Article[] = ALL

export const getArticle = (slug: string): Article | undefined => ALL.find((article) => article.slug === slug)

export const articlesByCategory = (category: Article['category']): Article[] =>
  ALL.filter((article) => article.category === category)

export const relatedArticles = (article: Article): Article[] =>
  article.related
    .map((slug) => getArticle(slug))
    .filter((entry): entry is Article => entry !== undefined && entry.slug !== article.slug)

/** JSON-LD-safe slug for section anchors. */
export const headingId = (heading: string): string =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
