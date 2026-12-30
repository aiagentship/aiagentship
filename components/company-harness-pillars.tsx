'use client'

import Link from 'next/link'
import { useState } from 'react'

const pillars = [
  {
    id: 'brain',
    n: 'What they know',
    title: 'Company Brain (Shared Knowledge Layer)',
    pain: 'Agents guess because your truth is scattered across Drive, Notion, Slack, and people’s heads.',
    body: 'One governed memory layer accessed by every agent. Zero forced migration off Drive, Notion, or Slack.',
    href: '/what-we-ship/company-brain',
    cta: 'Explore Company Brain →',
    preview: `company-brain/
  frameworks/
    sales-playbook.md
    proposal-rubric.md
  pricing-rules.md
  call-transcripts/
    2026-12-06-discovery.md
  sop-vault/
    onboarding.md
    approval-policy.md`,
  },
  {
    id: 'factory',
    n: 'Where they work',
    title: 'Company Harness & Agent Factory (Execution & Minting Layer)',
    pain: 'Work runs without permissions, approvals, or a record of what changed.',
    body: 'Long-running agent computers paired with an internal Agent Factory that spins up, evaluates, governs, and continuously retrains departmental Domain-Trained Expert Agents from HITL feedback loops.',
    href: '/what-we-ship/company-harness',
    cta: 'Explore Company Harness →',
    preview: `SKILL.md + Company Brain
  -> Agent Factory
  -> Test + Version + Rubric
  -> Sandboxed Compute
  -> MCP Tool Mesh
  -> Slack & Telegram Approval Gate
  -> Deployed Analyst`,
  },
  {
    id: 'adp',
    n: 'How they read',
    title: 'Agentic Document Processing (Document Layer)',
    pain: 'Your most expensive people still read the PDFs, and a wrong cell becomes a wrong decision.',
    body: 'The visual intelligence layer where agents read contracts, invoices, and 500-page data rooms like humans, so downstream workflows never break.',
    href: '/what-we-ship/document-processing',
    cta: 'Explore Document Processing →',
    preview: `PDF page 142
  table row / column header retained
  [bbox: 142, 310, 480, 355]
  -> extracted cell
  -> deterministic tie-out
  -> Verified Tie-Out`,
  },
  {
    id: 'approval',
    n: 'How they are supervised',
    title: 'Human Approval Gates (Slack & Telegram)',
    pain: 'External actions happen without a human record, or every action waits on one person.',
    body: 'Approve, Edit, Reject cards with citations. Agents draft and route; people decide what leaves the firm, and every edit sharpens the next run.',
    href: '/what-we-ship/company-harness',
    cta: 'See the approval model →',
    preview: `agent draft
  -> verified numbers + citations
  -> Slack / Telegram card
  -> Approve | Edit | Reject
  -> human edit captured
  -> SKILL.md + eval set
  -> next run is sharper`,
  },
] as const

export function CompanyHarnessPillars() {
  const [active, setActive] = useState<string>('brain')
  const pillar = pillars.find((p) => p.id === active) ?? pillars[0]

  return (
    <section className="py-20 px-6" aria-labelledby="pillars-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow">What We Ship</span>
        <h2 id="pillars-h" className="mt-3">Service Apps do the work. Partners make the calls.</h2>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">Your Service App is staffed by domain-trained Agent Jobs that use your tools, read your documents and run the repeatable work. Your partners set policy, approve what leaves the firm and keep the client relationship.</p>
        <div className="mt-8 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Pillars and fine-tuning capability">
          {pillars.map((p) => (
            <button key={p.id} type="button" role="tab" aria-selected={active === p.id} aria-controls={`pillar-${p.id}`} onClick={() => setActive(p.id)} className={`flex h-full flex-col rounded-xl border p-5 text-left shadow-sm transition-colors ${active === p.id ? 'border-slate-900 bg-white' : 'border-slate-200 bg-white hover:border-slate-900 hover:bg-slate-50'}`}>
              <span className="font-tech text-[11px] uppercase tracking-wide text-slate-500">{p.n}</span>
              <span className="mt-2 block text-base font-semibold leading-snug text-slate-900 break-words">{p.title}</span>
              <span className="mt-2 block flex-1 text-[13px] leading-relaxed text-muted-foreground">{p.body}</span>
            </button>
          ))}
        </div>
        <div id={`pillar-${pillar.id}`} role="tabpanel" className="mt-5 grid gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:grid-cols-2">
          <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] leading-relaxed text-slate-700">{pillar.preview}</pre>
          <div><h3 className="text-lg font-semibold">{pillar.title}</h3><p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[12.5px] font-semibold leading-relaxed text-slate-600">The pain: {pillar.pain}</p><p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{pillar.body}</p><Link href={pillar.href} className="mt-4 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">{pillar.cta}</Link></div>
        </div>
      </div>
    </section>
  )
}
