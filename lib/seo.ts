import type { Metadata } from 'next'
import { absoluteUrl, SITE_UPDATED } from './site-discovery'
export function metadataForPage(title: string, description: string, path = '/', article = false, dates?: { published: string; modified: string }): Metadata {
  return {
    title, description, metadataBase: new URL(absoluteUrl()),
    alternates: { canonical: absoluteUrl(path), types: path === '/search' ? undefined : { 'text/markdown': path === '/' ? absoluteUrl('/index.md') : path.startsWith('/guides/') ? absoluteUrl(path + '.md') : absoluteUrl(path) } },
    openGraph: { title, description, url: absoluteUrl(path), siteName: 'AI Agentship', locale: 'en_US', type: article ? 'article' : 'website', ...(article ? { publishedTime: dates?.published || '2026-10-14', modifiedTime: dates?.modified || SITE_UPDATED } : {}), images: [{ url: absoluteUrl('/opengraph-image'), width: 1200, height: 630, alt: 'AI Agentship — Forward-Deployed Operators and AI-native operations' }] },
    twitter: { card: 'summary_large_image', title, description, images: [absoluteUrl('/opengraph-image')] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  }
}
