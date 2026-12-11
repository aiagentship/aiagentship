import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { CompanyBrainFileExplorer } from '@/components/company-brain-file-explorer'
import { ProblemOutcome } from '@/components/problem-outcome'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Company Brain | ${BRAND.name}`,
  'One Company Brain. Shared domain memory for every Domain-Trained Expert Agent. Forward Deployed Operators connect existing sources with zero migration, structure permissioned markdown, expose governed MCP, and calibrate with Slack & Telegram HITL. 60s Company Brain Audit.',
  '/what-we-ship/company-brain',
)

const steps = [
  ['Connect Existing Sources', 'Zero Migration. Keep Google Drive, SharePoint, Notion, Confluence, Slack, transcripts, PDFs, financial spreadsheets, and SOPs where they are.'],
  ['Structure & Permission', 'Turn silos into agent-ready markdown, graphs, schemas, version-controlled memory, owners, access rules, and department/client confidentiality boundaries.'],
  ['Expose via Governed MCP', 'Give Claude, ChatGPT, Slack & Telegram, your Agent Factory, and your Company Harness scoped tools, audit logs, and permissioned retrieval.'],
]

export default function CompanyBrainPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="company-brain-h">
        <span className="section-eyebrow">PILLAR 01 · SHARED MEMORY</span>
        <h1 id="company-brain-h" className="mt-3 max-w-4xl">One Company Brain. Shared Knowledge for Every Agent You Deploy.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">The shared domain memory used by every Domain-Trained Expert Agent in your firm. Forward Deployed Operators extract unwritten tribal knowledge and structure SOPs, call transcripts, pricing rules, past deals, and firm frameworks into a governed, permissioned, version-controlled layer with zero forced migration off existing tools. Every Slack or Telegram edit feeds back into it. Precision RAG keeps answers grounded in current truth, while Domain Fine-Tuning teaches a model your terminology and edge cases when the metrics justify it.</p>
      </header>
      <ProblemOutcome
        problemTitle="Your firm’s knowledge lives in people, inboxes, and five tools that do not agree."
        problemBody="Client truth is spread across Drive, Notion, Slack, Telegram, transcripts, and the heads of senior staff. Generic AI answers confidently from none of it, and every new agent starts over."
        problems={[
          'The same policy has three versions and no clear owner.',
          'Onboarding repeats what a partner already explained last quarter.',
          'Agents contradict pricing because they cannot see the guardrails.',
          'A departing specialist takes context no document ever captured.',
        ]}
        outcomeTitle="One governed memory every agent reads before it acts."
        outcomeBody="Forward Deployed Operators structure your domain into a permissioned Company Brain with source links, owners, and version control, then keep it current through Slack and Telegram HITL edits."
        outcomes={[
          'New agents start with firm truth, not a blank prompt.',
          'Answers cite the source path and the current version.',
          'Client and department boundaries are enforced, not implied.',
          'Precision RAG keeps facts current without retraining.',
        ]}
      />
      <section className="py-16 px-6" aria-labelledby="how-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">How It Works</span><h2 id="how-h" className="mt-3">3 steps. Zero forced migration.</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{steps.map(([title, body], i) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><p className="font-mono text-[12px] text-slate-500">0{i + 1}</p><h3 className="mt-2 text-lg font-semibold">{title}</h3><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p></article>)}</div></div></section>
      <section className="py-16 px-6" aria-labelledby="commercial-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Commercial Model</span><h2 id="commercial-h" className="mt-3">Forward-deployed integration, then managed runtime.</h2><p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">The Company Brain ships inside a Recovery Sprint from $25,000 or a Delivery Pilot from $30,000, after a credited Recovery Map or Capacity Map. The optional managed Harness runtime is $500/mo including 100M orchestrated tokens, with volume tiers beyond that. Client-owned Markdown, permissions, MCP, and infrastructure.</p><div className="mt-6 grid gap-4 md:grid-cols-3"><article className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="text-sm font-semibold">Days 1-3</h3><p className="mt-2 text-[13px] text-muted-foreground">Audit &amp; Connectors: map sources, scope access, connect Drive, Notion, Slack &amp; Telegram, transcripts, PDFs, spreadsheets.</p></article><article className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="text-sm font-semibold">Days 4-6</h3><p className="mt-2 text-[13px] text-muted-foreground">Markdown/Graph Structuring &amp; Permissions: SOPs, pricing, frameworks, past deals, owners, confidentiality, version control.</p></article><article className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="text-sm font-semibold">Days 7-10</h3><p className="mt-2 text-[13px] text-muted-foreground">MCP &amp; Slack/Telegram Live Rollout: governed tools, verified retrieval, audit logs, rollout handoff.</p></article></div></div></section>
      <section className="py-16 px-6" aria-labelledby="explorer-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Interactive File Explorer Preview</span><h2 id="explorer-h" className="mt-3">What a clean Company Brain looks like under the hood.</h2><CompanyBrainFileExplorer /></div></section>
      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Find out where your firm is losing billable hours.</h2><Link href="/diagnostics/billable-hour-leak" className="glass-button glass-button--primary mt-6">Get My Billable-Hour Leak Audit →</Link></div></section>
    </ContentShell>
  )
}
