import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { LeadMagnetLibrary } from '@/components/lead-magnet-library'
import { LEAD_MAGNETS, leadMagnetMarkdown } from '@/lib/lead-magnets'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free SKILL.md Playbooks & Teardowns | ${BRAND.name}`,
  'Free SKILL.md playbooks and Service-as-Software blueprints for professional services firms. Copy any playbook into Claude Code, OpenCode or Cursor, or have your AI agent pull it from our live MCP endpoint.',
  '/skills',
)

export default function SkillsPage() {
  const magnets = LEAD_MAGNETS.map((magnet) => ({
    slug: magnet.slug,
    kind: magnet.kind,
    title: magnet.title,
    category: magnet.category,
    target_buyer: magnet.target_buyer,
    monetization_model: magnet.monetization_model,
    summary: magnet.summary,
    markdown: leadMagnetMarkdown(magnet),
  }))

  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow font-tech">AGENT-READY PLAYBOOKS & VERTICAL TEARDOWNS</span>
        <h1 className="mx-auto mt-3 max-w-4xl">Free SKILL.md playbooks &amp; Service-as-Software blueprints</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
          Copy any playbook straight into Claude Code, OpenCode, or Cursor - or have your AI agent pull it directly from our live MCP endpoint.
        </p>
      </header>

      <section className="py-8 px-6" aria-label="Lead magnet library">
        <div className="mx-auto max-w-7xl">
          <LeadMagnetLibrary magnets={magnets} />
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="library-cta-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-900 bg-[#0D4A36] p-6 text-white shadow-sm md:p-10">
          <span className="font-tech text-[10px] uppercase tracking-wide text-white/70">WANT THIS AS YOUR OWN PRODUCT?</span>
          <h2 id="library-cta-h" className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Want a custom, multi-tenant Service App instead?
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/80">
            We build the production version for your firm: Docling PDF parsing, Slack partner sign-off gates, and Whop subscriptions wired in.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="/pricing" className="glass-button glass-button--primary">Book a 21-Day Service App Sprint →</a>
            <a href="mailto:darla-agent@agentmail.to" className="glass-button !border-white/40 !bg-white/10 !text-white">Email darla-agent@agentmail.to</a>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}