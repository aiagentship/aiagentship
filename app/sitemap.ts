import type { MetadataRoute } from 'next'
import { PUBLIC_PAGES, SITE_UPDATED, absoluteUrl } from '@/lib/site-discovery'

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: ('modifiedAt' in page ? (page as { modifiedAt?: string }).modifiedAt : SITE_UPDATED) as string,
    changeFrequency: 'monthly' as const,
    priority: page.path === '/' ? 1 : page.path === '/agents' ? 0.4 : page.path.startsWith('/guides/') ? 0.7 : 0.8,
  }))
}
