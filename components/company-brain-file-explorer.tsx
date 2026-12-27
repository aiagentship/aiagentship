'use client'

import { useState } from 'react'

const files = {
  'pricing-guardrails.md': `# Pricing Guardrails

- Published rate card is source of truth.
- Discount ceiling requires approval.
- Do not invent totals; reconcile against source.
- Every proposal cites past winning scope.`,
  'fit-qualification.md': `# Client Fit Qualification

- Right-fit client profile and poor-fit signals.
- Buying signals, stage, owners, confidentiality.
- Required evidence before proposal.
- Escalate exceptions to human approval.`,
  'board-kpis.md': `# Board KPIs

- Revenue, pipeline, cycle time, win rate.
- Retention, margin, forecast confidence.
- Source system and freshness.
- Two-page decision draft format.`,
  'past-winning-rfps.md': `# Past Winning RFPs

- Winning scope language.
- Proposal structure and objection handling.
- Evaluation rubric.
- Cited prior deals and approvals.`,
} as const

type FileName = keyof typeof files

export function CompanyBrainFileExplorer() {
  const [active, setActive] = useState<FileName>('pricing-guardrails.md')
  const names = Object.keys(files) as FileName[]

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-[260px_1fr]">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3" role="list" aria-label="Sample Company Brain files">
        {names.map((name) => <button key={name} type="button" role="listitem" onClick={() => setActive(name)} aria-pressed={active === name} className={`block w-full rounded-lg border px-3 py-2 text-left font-mono text-[12px] break-words ${active === name ? 'border-slate-900 bg-white font-semibold' : 'border-transparent hover:border-slate-200 hover:bg-white'}`}>{name}</button>)}
      </div>
      <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-white p-4 font-mono text-[12.5px] leading-relaxed text-slate-700">{files[active]}</pre>
    </div>
  )
}
