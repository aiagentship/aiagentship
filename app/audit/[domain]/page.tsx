import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AuditResults } from '@/components/audit/results'
import { getAudit } from '@/lib/audit/store'
import { AuditForm } from '@/components/audit-form'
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
        <span className="section-eyebrow">Agentic Funnel Audit</span>
        <h1 className="mt-3">AI-readiness report for {report ? report.domain : domain}</h1>
      </header>

      {report ? (
        <AuditResults report={report} />
      ) : (
        <div className="space-y-8">
          <div className="glass-panel p-8">
            <h2 className="!text-2xl">No stored report for this domain yet.</h2>
            <p className="mt-3 text-muted-foreground">
              Run a fresh audit to generate one. Results are saved and this URL becomes shareable.
            </p>
            <div className="mt-6">
              <AuditForm id="rerun" />
            </div>
          </div>
          <p className="text-[13px] text-text-dim">
            Looking for the tool itself? <Link href="/audit" className="underline">Start a free audit</Link>.
          </p>
        </div>
      )}
    </ContentShell>
  )
}