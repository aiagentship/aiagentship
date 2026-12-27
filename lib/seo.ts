import type { Metadata } from 'next'
import { absoluteUrl, SITE_UPDATED } from './site-discovery'

const MARKDOWN_ALTERNATES: Record<string, string> = {
  '/': '/index.md',
  '/services': '/services.md',
  '/pricing': '/pricing.md',
  '/faq': '/faq.md',
  '/about': '/company.md',
  '/security': '/security.md',
}

export function metadataForPage(
  title: string,
  description: string,
  path = '/',
  article = false,
  dates?: { published: string; modified: string },
): Metadata {
  const markdownPath = MARKDOWN_ALTERNATES[path]
  return {
    title,
    description,
    metadataBase: new URL(absoluteUrl()),
    alternates: {
      canonical: absoluteUrl(path),
      ...(markdownPath ? { types: { 'text/markdown': absoluteUrl(markdownPath) } } : {}),
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: 'AI Agentship',
      locale: 'en_US',
      type: article ? 'article' : 'website',
      ...(article
        ? { publishedTime: dates?.published || '2026-02-14', modifiedTime: dates?.modified || SITE_UPDATED }
        : {}),
      images: [
        {
          url: absoluteUrl('/opengraph-image'),
          width: 1200,
          height: 630,
          alt: 'AI Agentship: Forward-Deployed AI-Native Systems Design Firm practicing Throughput Engineering. Company Brain, Company Harness, Agent Factory, and governed Agent Jobs deployed inside your infrastructure.',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@aiagentship',
      creator: '@aiagentship',
      title,
      description,
      images: [{ url: absoluteUrl('/opengraph-image'), alt: 'AI Agentship: Company Brain, Company Harness and Agent Factory, and Agentic Document Processing.' }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
  }
}
