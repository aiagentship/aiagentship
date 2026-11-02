import { ContentShell } from '@/components/content-shell'
import { DepartmentsSection } from '@/components/departments-section'
import { metadataForPage } from '@/lib/seo'
import { absoluteUrl, serializeJsonLd } from '@/lib/site-discovery'
import { SITE_DEPARTMENTS } from '@/lib/site-content'

const pageTitle = 'Business Research Workflows for Agencies | AI Agentship'
const pageDescription = 'AI business research systems for agencies, consultancies, and recruitment firms: account, buyer, competitor, market, client, proposal, campaign, partner, and talent research.'

export const metadata = metadataForPage(pageTitle, pageDescription, '/research-systems')

export default function ResearchSystemsPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', url: absoluteUrl('/research-systems'), name: pageTitle, description: pageDescription, isPartOf: { '@type': 'WebSite', '@id': absoluteUrl('/#website') }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl() }, { '@type': 'ListItem', position: 2, name: 'Business Research Systems', item: absoluteUrl('/research-systems') }] }, mainEntity: { '@type': 'ItemList', name: 'Illustrative business research workflows', description: 'Examples of possible research workflows, not client case studies or deployed systems.', itemListElement: SITE_DEPARTMENTS.map((item, index) => ({ '@type': 'ListItem', position: index + 1, item: { '@type': 'CreativeWork', name: item.name, description: `${item.question} Inputs: ${item.inputs}. Illustrative output: ${item.output}. Reviewer: ${item.reviewer}.` } })) } }
  return <ContentShell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} /><DepartmentsSection /><div className="glass-inset p-6 mt-10"><p className="font-semibold">Start with account research.</p><p className="text-muted-foreground mt-2">Turn a lead list into sourced, reviewed briefs your team can use before outreach, discovery calls, and proposals.</p><a href="/#pricing" className="glass-button mt-5">Explore research system offers</a></div></ContentShell>
}
