import { ContentShell } from '@/components/content-shell'
import { DepartmentsSection } from '@/components/departments-section'
import { metadataForPage } from '@/lib/seo'
import { absoluteUrl, serializeJsonLd } from '@/lib/site-discovery'

export const metadata = metadataForPage('Business Research Systems | AI Agentship', 'Illustrative account, competitor, client, and market research workflows for agencies, consultancies, and recruitment firms.', '/research-systems')

export default function ResearchSystemsPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', url: absoluteUrl('/research-systems'), name: 'Business Research Systems', description: 'Illustrative account, competitor, client, and market research workflows for agencies, consultancies, and recruitment firms.', isPartOf: { '@type': 'WebSite', '@id': absoluteUrl('/#website') } }
  return <ContentShell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} /><DepartmentsSection /><div className="glass-inset p-6 mt-10"><p className="font-semibold">Start with account research.</p><p className="text-muted-foreground mt-2">Turn a lead list into sourced, reviewed briefs your team can use before outreach, discovery calls, and proposals.</p><a href="/#pricing" className="glass-button mt-5">Explore research system offers</a></div></ContentShell>
}
