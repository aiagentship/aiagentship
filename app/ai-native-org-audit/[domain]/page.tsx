import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AuditResults } from '@/components/audit/results'
import { AuditClient } from '@/components/audit/audit-client'
import { getAudit } from '@/lib/audit/store'
import { ORG_AUDIT_SECTION, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ domain: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain } = await params
  return metadataForPage(
    `AI-Native Org Audit: ${domain} | AI Agentship`,
    `See what your AI-native organization would look like for ${domain}.`,
    '/ai-native-org-audit',
  )
}

export default async function OrgAuditResultPage({ params }: Props) {
  const { domain } = await params
  const report = await getAudit(domain)

  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">AI-Native Org Audit</span>
        <h1 className="mt-3">AI-native org plan for {report ? report.domain : domain}</h1>
      </header>

      {report ? (
        <AuditResults report={report} />
      ) : (
        <div className="space-y-8">
          <p className="text-[15px] text-muted-foreground">
            Generating a fresh plan for this domain. <Link href="/ai-native-org-audit" className="underline">Audit a different website</Link>.
          </p>
          <AuditClient autoUrl={domain} section={ORG_AUDIT_SECTION} apiUrl="/api/ai-native-org-audit" />
        </div>
      )}
    </ContentShell>
  )
}