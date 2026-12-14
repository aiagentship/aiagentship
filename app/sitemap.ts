import type { MetadataRoute } from 'next'
import { PUBLIC_PAGES, SITE_UPDATED, absoluteUrl } from '@/lib/site-discovery'
import { RECIPES } from '@/lib/agent-cookbook/recipes'
import { ORG_DEMOS } from '@/lib/ai-native-org'
import { INDUSTRIES } from '@/lib/industries'
import { WORKFLOWS } from '@/content/workflows'
import { GUIDES } from '@/content/guides'
import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { getAllInsights } from '@/lib/insights'

export default function sitemap(): MetadataRoute.Sitemap {
  const extraPages = [
    '/what-we-ship/company-brain',
    '/what-we-ship/company-harness',
    '/what-we-ship/fine-tuning',
    '/what-we-ship/document-processing',
    '/what-we-ship/ai-native-websites',
    '/audits/company-brain',
    '/audits/company-harness',
    '/audits/agent-factory',
    '/audits/document-workflow',
    '/diagnostics/ai-native-website',
    '/workflows',
    '/workflows/guides',
    '/workflows/insights',
    '/how-it-works',
    '/agent-factory',
    '/ai-departments',
    '/diagnostics',
    ...REVENUE_AUDITS.map((audit) => `/audits/${audit.slug}`),
    '/glossary',
    '/privacy',
    '/terms',
    '/refund-policy',
  ]
  return [
    ...extraPages.map((path) => ({ url: absoluteUrl(path), lastModified: SITE_UPDATED, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...PUBLIC_PAGES.map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: ('modifiedAt' in page ? (page as { modifiedAt?: string }).modifiedAt : SITE_UPDATED) as string,
      changeFrequency: 'monthly' as const,
      priority: page.path === '/' ? 1 : page.path === '/agents' ? 0.4 : page.path.startsWith('/guides/') ? 0.7 : 0.8,
    })),
    ...RECIPES.map((recipe) => ({
      url: absoluteUrl(`/agent-cookbook/${recipe.slug}`),
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...ORG_DEMOS.map((demo) => ({
      url: absoluteUrl(`/ai-native-org/${demo.slug}`),
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...INDUSTRIES.map((v) => ({
      url: absoluteUrl(`/industries/${v.slug}`),
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...WORKFLOWS.map((workflow) => ({
      url: absoluteUrl(`/workflows/${workflow.slug}`),
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...getAllInsights().map((post) => ({
      url: absoluteUrl(`/workflows/insights/${post.slug}`),
      lastModified: post.updated || post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...GUIDES.map((guide) => ({
      url: absoluteUrl(`/workflows/guides/${guide.slug}`),
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
