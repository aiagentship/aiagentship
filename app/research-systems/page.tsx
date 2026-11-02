import { ContentShell } from '@/components/content-shell'
import { DepartmentsSection } from '@/components/departments-section'
import { metadataForPage } from '@/lib/seo'
import { absoluteUrl, serializeJsonLd } from '@/lib/site-discovery'

export const metadata = metadataForPage('Research Systems by Team | AI Agentship', 'Explore illustrative research questions, approved inputs, outputs, and reviewers for agentic research systems across teams.', '/research-systems')

export default function ResearchSystemsPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', url: absoluteUrl('/research-systems'), name: 'Research Systems', description: 'Illustrative research workflows by team, with questions, inputs, outputs, and reviewers.', isPartOf: { '@type': 'WebSite', '@id': absoluteUrl('/#website') } }
  return <ContentShell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} /><DepartmentsSection /><div className="glass-inset p-6 mt-10"><p className="font-semibold">Start with one recurring question.</p><p className="text-muted-foreground mt-2">Define its sources, output, and named reviewer before configuring agents.</p><a href="/#pricing" className="glass-button mt-5">Explore research systems</a></div></ContentShell>
}
