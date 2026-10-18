import type { MetadataRoute } from 'next'
import { PUBLIC_PAGES, SITE_UPDATED, absoluteUrl } from '@/lib/site-discovery'
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map(page => ({ url: absoluteUrl(page.path), lastModified: 'modifiedAt' in page ? page.modifiedAt : SITE_UPDATED, changeFrequency: 'monthly', priority: page.path === '/' ? 1 : page.path === '/agents' ? 0.4 : 0.8 }))
}
