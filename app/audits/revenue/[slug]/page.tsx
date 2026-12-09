import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RevenueAuditPage } from '@/components/revenue-audit-page'
import { REVENUE_AUDITS, getRevenueAudit } from '@/content/revenue-audits'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => REVENUE_AUDITS.map((audit) => ({ slug: audit.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const audit = getRevenueAudit(slug)
  if (!audit) return {}
  return metadataForPage(`${audit.name} | ${BRAND.name}`, audit.subheadline, `/audits/revenue/${audit.slug}`)
}

export default async function RevenueAuditRoute({ params }: Props) {
  const { slug } = await params
  const audit = getRevenueAudit(slug)
  if (!audit) notFound()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', name: audit.name, description: audit.subheadline, url: absoluteUrl(`/audits/revenue/${audit.slug}`) },
      { '@type': 'Service', name: audit.name, serviceType: 'AI operations audit for service firms', provider: { '@id': absoluteUrl('/#organization') } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Audits', item: absoluteUrl('/audits') }, { '@type': 'ListItem', position: 2, name: audit.name, item: absoluteUrl(`/audits/revenue/${audit.slug}`) }] },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <RevenueAuditPage audit={audit} />
    </>
  )
}
