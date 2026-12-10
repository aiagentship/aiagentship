'use client'

import { useState } from 'react'

type FileEntry = { path: string; name: string; depth: number; kind: 'folder' | 'file'; color?: string; content?: string }

const FILES: FileEntry[] = [
  { path: 'company-brain', name: 'company-brain/', depth: 0, kind: 'folder', color: '#9AD9A8' },
  { path: 'company-brain/README.md', name: 'README.md', depth: 1, kind: 'file' },
  { path: 'company-brain/pricing-guardrails.md', name: 'pricing-guardrails.md', depth: 1, kind: 'file' },
  { path: 'harnesses', name: 'harnesses/', depth: 0, kind: 'folder', color: '#C9A6E8' },
  { path: 'harnesses/approval-policy.yaml', name: 'approval-policy.yaml', depth: 1, kind: 'file' },
  { path: 'agents', name: 'agents/', depth: 0, kind: 'folder', color: '#8FB8DC' },
  { path: 'agents/project-ops/SKILL.md', name: 'project-ops/SKILL.md', depth: 1, kind: 'file' },
  { path: 'audits', name: 'audits/', depth: 0, kind: 'folder', color: '#F0B7A6' },
  { path: 'audits/2026-12-08-company-brain.md', name: '2026-12-08-company-brain.md', depth: 1, kind: 'file' },
]

const CONTENT: Record<string, string> = {
  'company-brain/README.md': `# Company Brain

Shared, permissioned memory for every agent.

## Sources
- Google Drive / SharePoint
- Notion / Confluence
- Slack / Telegram
- Call transcripts
- PDFs and financial spreadsheets

## Rules
- Cite the source path for every claim.
- Never invent a total.
- High-stakes actions pause for approval.`,
  'company-brain/pricing-guardrails.md': `# Pricing Guardrails

published_rate_card: source_of_truth
discount_ceiling: requires_approval
invented_totals: forbidden
reconcile_against: source_documents

## Escalate when
- The total cannot be reconciled.
- A client asks for a new commitment.
- The discount exceeds the ceiling.`,
  'harnesses/approval-policy.yaml': `audit_type: company-harness
organization_stage: Growth Business
approval_gate:
  channels: [slack, telegram]
  required: true
  on_edit: capture_to_skill_md
  on_reject: capture_to_eval_set
verification:
  math_checks: true
  citation_checks: true
  bounding_boxes: true
finops:
  per_task_cost_tracking: true
  token_budget: enforced`,
  'agents/project-ops/SKILL.md': `---
name: project-ops
description: SOW tracking, scope-creep detection, client status briefs
---

# Project Ops Expert

## Inputs
- Signed SOW and pricing guardrails
- Kickoff transcript and project threads

## Guardrails
- Cite the SOW clause behind every scope alert.
- Flag unbilled work before delivery.
- Pause in Slack or Telegram before client contact.

## Output
- Milestone tracker
- Cited scope-creep alert
- Change-order draft
- Weekly client status brief`,
  'audits/2026-12-08-company-brain.md': `# Company Brain Audit

organization_stage: Growth Business
sources_connected: 7
readiness_score: 78 / 100
rollout: Two weeks

## Priority connectors
1. Google Drive
2. Slack / Telegram
3. Call transcripts

## Permission schema
department_level_silos: approved
deal_confidentiality: enforced

## Next
- Structure 100 core SOPs.
- Wire 5 MCP integrations.
- Calibrate with HITL edits.`,
}

const lineClass = (line: string) => {
  if (/^\s*#/.test(line)) return 'text-[#0D4A36] font-semibold'
  if (/^\s*---\s*$/.test(line)) return 'text-slate-400'
  if (/^\s*-\s/.test(line)) return 'text-[#1D1D1F]'
  if (/^[\w.-]+:/.test(line)) return 'text-[#0D4A36]'
  if (/^\s+[\w.-]+:/.test(line)) return 'text-[#0D4A36]'
  return 'text-[#3F3F46]'
}

export function EngineeringWindow() {
  const [active, setActive] = useState('company-brain/README.md')
  const content = CONTENT[active] ?? ''

  return (
    <div className="overflow-hidden rounded-[20px] border border-[rgba(0,0,0,.08)] bg-white shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(0,0,0,.06)] bg-[#FAFAFA] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5EA]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5EA]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5EA]" />
          <span className="ml-2 font-tech text-[11px] text-slate-500">~/company-brain</span>
        </div>
        <span className="font-tech flex items-center gap-1.5 text-[10px] text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-[#0D4A36]" />SYS.READY</span>
      </div>
      <div className="grid min-h-[360px] md:grid-cols-[240px_1fr]">
        <div className="border-b border-[rgba(0,0,0,.06)] bg-[#F5F5F7] p-3 md:border-b-0 md:border-r">
          <p className="font-tech px-2 text-[10px] text-slate-500">file system</p>
          <div className="mt-2">
            {FILES.map((entry) => entry.kind === 'folder' ? (
              <p key={entry.path} className="font-tech flex items-center gap-2 rounded-md px-2 py-1 text-[11px] text-slate-600" style={{ paddingLeft: `${8 + entry.depth * 12}px` }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: entry.color }} />
                {entry.name}
              </p>
            ) : (
              <button key={entry.path} type="button" onClick={() => setActive(entry.path)} aria-pressed={active === entry.path} className={`font-tech block w-full truncate rounded-md px-2 py-1 text-left text-[11px] ${active === entry.path ? 'bg-white text-[#0D4A36] shadow-sm' : 'text-slate-500 hover:bg-white/70 hover:text-slate-800'}`} style={{ paddingLeft: `${8 + entry.depth * 12}px` }}>
                {entry.name}
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0 bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-[rgba(0,0,0,.06)] px-4 py-2.5">
            <p className="font-tech truncate text-[10.5px] text-slate-500">{active}</p>
            <span className="font-tech rounded-full border border-[rgba(0,0,0,.08)] px-2 py-0.5 text-[9px] text-slate-500">READ-ONLY</span>
          </div>
          <pre className="max-h-[320px] overflow-auto p-4 font-mono text-[11.5px] leading-relaxed">
            {content.split('\n').map((line, index) => (
              <div key={index} className={lineClass(line)}>
                <span className="mr-3 inline-block w-5 select-none text-right text-slate-300">{index + 1}</span>
                {line || ' '}
              </div>
            ))}
          </pre>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(0,0,0,.06)] bg-[#FAFAFA] px-4 py-2.5">
        <p className="font-tech text-[10px] text-slate-500">DOCS -&gt; AGENT -&gt; EXECUTION</p>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {['#8FB8DC', '#C9A6E8', '#B7A6E8', '#9AD9A8', '#8FD9C0', '#F0B7A6'].map((color) => <span key={color} className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />)}
          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#0D4A36]" />
        </div>
      </div>
    </div>
  )
}
