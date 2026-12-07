'use client'

import { useState } from 'react'

const roles = ['Executive Intelligence Expert', 'Deal, RFP & Revenue Expert Agent', 'Financial Tie-Out & Diligence Expert', 'Market Intelligence Expert Agent', 'Operations & Scope Governance Expert'] as const
const pillars = ['Company Brain', 'SKILL.md', 'Model Router', 'MCP', 'Sandboxed Compute', 'Slack & Telegram Approval'] as const

export function AgentFactorySimulator() {
  const [role, setRole] = useState<string>(roles[0])
  const [channel, setChannel] = useState<'Slack' | 'Telegram'>('Slack')

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="text-sm font-semibold" htmlFor="agent-role">Mint role</label>
        <select id="agent-role" name="role" value={role} onChange={(e) => setRole(e.target.value)} className="glass-input mt-2 w-full px-3 py-3">{roles.map((r) => <option key={r} value={r}>{r}</option>)}</select>
        <label className="mt-4 block text-sm font-semibold" htmlFor="approval-channel">Approval channel</label>
        <select id="approval-channel" name="channel" value={channel} onChange={(e) => setChannel(e.target.value as 'Slack' | 'Telegram')} className="glass-input mt-2 w-full px-3 py-3"><option>Slack</option><option>Telegram</option></select>
        <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">Inputs: Company Brain + SKILL.md + Model Router + MCP. Output: minted analyst + tested rubric + approval card.</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-white p-4 font-mono text-[12px] leading-relaxed text-slate-700">{`SKILL.md + Company Brain
  -> Model Router + Precision RAG + Fine-Tuning
  -> Sandboxed Agent Computer
  -> Agent Factory mint + eval
  -> ${role}
  -> Governed MCP
  -> ${channel} approval card
  -> Approve / Edit / Reject`}</pre>
        <div className="mt-3 flex flex-wrap gap-1.5">{pillars.map((p) => <span key={p} className="rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-600">{p}</span>)}</div>
      </div>
    </div>
  )
}
