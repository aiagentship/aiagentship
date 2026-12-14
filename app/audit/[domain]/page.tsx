import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AuditResults } from '@/components/audit/results'
import { AuditClient } from '@/components/audit/audit-client'
import { getAudit } from '@/lib/audit/store'
import { metadataForPage } from '@/lib/seo'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ domain: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain } = await params
  return metadataForPage(
    `AI-Readiness Audit: ${domain} | AI Agentship`,
    `See how clearly ${domain} communicates to humans, AI assistants, developers, and agents. Free technical AI-readiness check.`,
    '/audit',
  )
}

export default async function AuditResultPage({ params }: Props) {
  const { domain } = await params
  const report = await getAudit(domain)

  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">AI-Native Website Audit</span>
        <h1 className="mt-3">AI-native website report for {report ? report.domain : domain}</h1>
      </header>

      {report ? (
        <AuditResults report={report} />
      ) : (
        <div className="space-y-8">
          <p className="text-[15px] text-muted-foreground">
            Generating a fresh report for this domain. The same checks run every time, so this URL stays
            shareable. <Link href="/audit" className="underline">Audit a different website</Link>.
          </p>
          <AuditClient autoUrl={domain} />
        </div>
      )}
    </ContentShell>
  )
}
