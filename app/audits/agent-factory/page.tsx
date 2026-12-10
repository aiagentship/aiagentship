import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AgentFactoryAuditQuiz } from '@/components/agent-factory-audit-quiz'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `60s Agent Factory Audit | ${BRAND.name}`,
  '60-Second Agent Factory Audit. Mint Domain-Trained Expert Agents across every department in two weeks. Map SKILL.md playbooks, Precision RAG vs Fine-Tuning, Slack & Telegram HITL calibration, and a direct Agent Factory scoping call.',
  '/audits/agent-factory',
)

export default function AgentFactoryAuditPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="agent-factory-audit-h">
        <span className="section-eyebrow">60-SECOND AGENT FACTORY AUDIT · DOMAIN-TRAINED EXPERT AGENTS</span>
        <h1 id="agent-factory-audit-h" className="mt-3">Mint Domain-Trained Expert Agents across every department in two weeks.</h1>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">Identify which manual workflows to turn into Domain-Trained Expert Agents, map your SKILL.md playbooks and Precision RAG vs. Fine-Tuning needs, and design your Slack &amp; Telegram HITL calibration loop.</p>
      </header>
      <section className="!py-8"><AgentFactoryAuditQuiz /></section>
    </ContentShell>
  )
}
