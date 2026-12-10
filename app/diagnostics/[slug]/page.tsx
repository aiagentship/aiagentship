import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RevenueAuditPage } from '@/components/revenue-audit-page'
import { REVENUE_AUDITS, getRevenueAudit } from '@/content/revenue-audits'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ firm_type?: string; agent_scope?: string; bottleneck?: string }> }

export const dynamicParams = false
export const generateStaticParams = () => REVENUE_AUDITS.map((audit) => ({ slug: audit.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const audit = getRevenueAudit(slug)
  if (!audit) return {}
  return metadataForPage(`${audit.name} | ${BRAND.name}`, `${audit.subheadline} Free 60-second diagnostic with an instant recovery plan preview, then book the AI Systems Recovery Plan call.`, `/diagnostics/${audit.slug}`)
}

export default async function RevenueAuditRoute({ params, searchParams }: Props) {
  const { slug } = await params
  const prefill = await searchParams
  const audit = getRevenueAudit(slug)
  if (!audit) notFound()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', name: audit.name, description: audit.subheadline, url: absoluteUrl(`/diagnostics/${audit.slug}`) },
      { '@type': 'Service', name: audit.name, serviceType: 'AI operations diagnostic for service firms', provider: { '@id': absoluteUrl('/#organization') } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Diagnostics', item: absoluteUrl('/diagnostics') }, { '@type': 'ListItem', position: 2, name: audit.name, item: absoluteUrl(`/diagnostics/${audit.slug}`) }] },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <RevenueAuditPage audit={audit} prefill={{ firmType: prefill.firm_type ?? '', agentScope: prefill.agent_scope ?? '', bottleneck: prefill.bottleneck ?? '' }} />
    </>
  )
}
