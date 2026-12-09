'use client'

import { useState } from 'react'

const stages = [
  {
    n: '01',
    title: 'Extract & Codify Domain Truth',
    pain: 'The rules live in a partner’s head, not in a document.',
    body: 'We map unwritten tribal knowledge, historical edge cases, and task rubrics into your shared Company Brain, or build your domain playbook from scratch if undocumented.',
    artifact: 'company-brain / domain-playbook.md',
  },
  {
    n: '02',
    title: 'Task-Specific Agent Minting',
    pain: 'Every new role starts from a blank prompt and a guess at permissions.',
    body: 'The Agent Factory compiles role-specific SKILL.md instructions, verification rules, and MCP tool permissions tailored to one high-leverage workflow.',
    artifact: 'skills / task-rubric.md',
  },
  {
    n: '03',
    title: 'Human-in-the-Loop (HITL) Approval Gates',
    pain: 'Approvals happen in email or chat and vanish.',
    body: 'High-stakes drafts pause in Slack or Telegram with clickable source and bounding-box citations for one-click Approve, Edit, or Reject.',
    artifact: 'approvals / slack-telegram-card.md',
  },
  {
    n: '04',
    title: 'Continuous Feedback Loop',
    pain: 'The same mistake returns next week because nobody captured the fix.',
    body: 'Every human edit, exception flag, and edge-case override is captured back into the agent evaluation suite and SKILL.md, so accuracy compounds automatically over time.',
    artifact: 'evals / golden-set.jsonl',
  },
] as const

export function CalibrationLoop({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0)
  const stage = stages[active]

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Domain training and HITL calibration loop">
        {stages.map((s, i) => (
          <div key={s.n} className="flex items-center gap-2">
            <button type="button" role="tab" aria-selected={active === i} aria-controls={`calibration-${s.n}`} onClick={() => setActive(i)} className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${active === i ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-900'}`}>{s.n} · {s.title}</button>
            {i < stages.length - 1 && <span aria-hidden="true" className="text-slate-400">→</span>}
          </div>
        ))}
        <span aria-hidden="true" className="text-slate-400">↺</span>
      </div>
      <div id={`calibration-${stage.n}`} role="tabpanel" className="mt-4 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_280px]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Stage {stage.n}</p>
          <h3 className="mt-1 text-lg font-semibold">{stage.title}</h3>
          <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-slate-600">The pain: {stage.pain}</p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{stage.body}</p>
          {!compact && <p className="mt-3 text-[12.5px] leading-relaxed text-slate-500">Every loop ends with the same question: did a human have to correct it? If yes, the correction becomes training data, not lost context.</p>}
        </div>
        <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[11.5px] leading-relaxed text-slate-700">{`artifact:
  ${stage.artifact}

loop:
  run -> verify -> HITL gate
  edit/approve/reject
  -> capture
  -> SKILL.md + eval set
  -> next run is sharper`}</pre>
      </div>
    </div>
  )
}
