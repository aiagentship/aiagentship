'use client'

import { useState } from 'react'

const initialDraft = `SOW Priced Draft

Client: Northstar Labs
Scope: 6-week Company Harness deployment
Pricing: $5,000 fixed setup + optional FinOps Care $500/month
CRM update: Move deal to Proposal Sent; attach cited scoping notes

Sources: call transcript, firm rate card, prior winning SOW`

export function SlackApprovalCard() {
  const [draft, setDraft] = useState(initialDraft)
  const [editing, setEditing] = useState(false)
  const [decision, setDecision] = useState<'idle' | 'approved' | 'rejected' | 'editing'>('idle')

  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6" aria-label="Interactive Slack approval card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div><p className="text-sm font-semibold">Slack · #sales-approvals</p><p className="text-[12px] text-slate-500">Post-call SOW + CRM update</p></div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Example</span>
        </div>
        {editing ? (
          <label className="mt-4 block text-[13px] font-semibold" htmlFor="slack-draft">Edit Draft<textarea id="slack-draft" name="draft" value={draft} onChange={(e) => setDraft(e.target.value)} rows={10} className="glass-input mt-2 w-full font-mono text-[13px]" spellCheck={false} /></label>
        ) : (
          <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12.5px] leading-relaxed text-slate-700">{draft}</pre>
        )}
        <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
          <a href="#citation-transcript" className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700 hover:border-slate-900">Source: call transcript</a>
          <a href="#citation-rate-card" className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700 hover:border-slate-900">Source: firm rate card</a>
          <a href="#citation-prior-scope" className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700 hover:border-slate-900">Source: prior winning SOW</a>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" className="glass-button glass-button--primary" onClick={() => { setDecision('approved'); setEditing(false) }}>Approve &amp; Send</button>
          <button type="button" className="glass-button" onClick={() => { setDecision('editing'); setEditing(true) }}>Edit Draft</button>
          <button type="button" className="glass-button" onClick={() => { setDecision('rejected'); setEditing(false) }}>Reject</button>
        </div>
        <p className="mt-4 text-[12.5px] font-semibold text-slate-600" aria-live="polite">
          {decision === 'approved' ? 'Approved. Nothing sends before this click.' : decision === 'rejected' ? 'Rejected. No external action taken.' : decision === 'editing' ? 'Editing draft. Nothing sends before Approve & Send.' : 'Waiting for human approval. Nothing sends automatically.'}
        </p>
      </article>
      <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div id="citation-transcript" className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="text-[13px] font-semibold">Citation 1 · Call transcript</h3><p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">Scoping call notes, objections, pricing boundaries, owners, and next steps.</p></div>
        <div id="citation-rate-card" className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="text-[13px] font-semibold">Citation 2 · Firm rate card</h3><p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">Your real pricing, rate card, SOW template, and approval rules.</p></div>
        <div id="citation-prior-scope" className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="text-[13px] font-semibold">Citation 3 · Prior winning SOW</h3><p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">Past proposals and winning scope language power the next close.</p></div>
      </aside>
    </div>
  )
}
