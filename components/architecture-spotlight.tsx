'use client'

import type { CSSProperties } from 'react'
import { useState } from 'react'

const stages = [
  {
    id: 'ingest',
    n: '01 / INGEST',
    title: 'Unstructured Company Docs',
    body: 'PDFs, scans, contracts, invoices, transcripts, email, Slack and Telegram threads, and the spreadsheets your team actually works from.',
    color: '#8FB8DC',
    code: `incoming/
  q4-board-pack.pdf        [scanned, 84 pages]
  vendor-msa-final.docx    [redlines, 12 pages]
  discovery-call.mp3       [transcript pending]
  bank-statements.xlsx     [3 entities]

status: 4 sources queued
parser: visual + OCR where needed
next: structure into the Company Brain`,
  },
  {
    id: 'structure',
    n: '02 / STRUCTURE',
    title: 'Agentic File System (.md)',
    body: 'A permissioned Company Brain of Markdown and graph memory, SKILL.md playbooks, pricing guardrails, and source-linked evidence.',
    color: '#9AD9A8',
    code: `# company-brain/pricing-guardrails.md

published_rate_card: source_of_truth
discount_ceiling: requires_approval
invented_totals: forbidden

## Rules
- Cite the source path.
- Reconcile the total.
- Escalate a new commitment.`,
  },
  {
    id: 'execute',
    n: '03 / EXECUTE',
    title: 'Autonomous Execution',
    body: 'The Agent Factory mints expert agents, sandboxed compute runs the work, deterministic checks verify it, and Slack or Telegram gates the action.',
    color: '#F0B7A6',
    code: `audit_type: company-harness
readiness_score: 82 / 100
agent: project-ops
sow_clause: 4.2
scope_flag: unbilled feature request
approval: slack / telegram
status: waiting_for_human

[ approve ] [ edit ] [ reject ]`,
  },
]

const nodes = [
  ['#8FB8DC', 'PROJECT_OPS'],
  ['#C9A6E8', 'ACCOUNTING'],
  ['#B7A6E8', 'PEOPLE_OPS'],
  ['#9AD9A8', 'OPERATIONS'],
  ['#8FD9C0', 'MARKETING'],
  ['#F0B7A6', 'SALES_OPS'],
]

const codeClass = (line: string) => {
  if (/^\s*#/.test(line)) return 'text-[#8FD9C0]'
  if (/^\s*\[/.test(line)) return 'text-[#F0B7A6]'
  if (/^[\w.-]+:/.test(line) || /^\s+[\w.-]+:/.test(line)) return 'text-[#9AD9A8]'
  if (/^\s*-/.test(line)) return 'text-white/70'
  return 'text-white/55'
}

export function ArchitectureSpotlight() {
  const [active, setActive] = useState('structure')
  const stage = stages.find((item) => item.id === active) ?? stages[1]

  return (
    <section className="dark-spotlight" aria-labelledby="architecture-spotlight-h" data-no-reveal>
      <div className="mx-auto max-w-7xl">
        <span className="section-eyebrow font-tech">[ 02 // AUDITABLE HARNESSES ]</span>
        <h2 id="architecture-spotlight-h" className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-4xl">From unstructured documents to auditable execution.</h2>
        <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-white/65">The Harness does not replace your stack. It reads it, structures it, and executes inside it, with a human at every high-stakes gate. Inspect the file system, the playbook, and the audit output.</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="space-y-2">
            {stages.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                aria-pressed={active === item.id}
                className={`w-full rounded-2xl border p-5 text-left transition-colors ${active === item.id ? 'border-[#0D4A36] bg-white/[.06]' : 'border-white/10 bg-white/[.02] hover:border-white/25'}`}
              >
                <p className="font-tech flex items-center gap-2 text-[10px] text-white/45"><span className="dark-spotlight__dot" style={{ '--node-color': item.color } as CSSProperties} />{item.n}</p>
                <h3 className="mt-2 text-[18px] font-semibold">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/55">{item.body}</p>
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080A09]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <p className="font-tech text-[10.5px] text-white/50">{stage.n.toLowerCase().replace(/ /g, '_')}</p>
              <span className="font-tech rounded-full border border-[#0D4A36] px-2 py-0.5 text-[9px] text-[#8FD9C0]">HARNESS.STATUS // AUDITABLE</span>
            </div>
            <pre className="max-h-[430px] overflow-auto p-5 font-mono text-[12px] leading-relaxed">
              {stage.code.split('\n').map((line, index) => (
                <div key={index} className={codeClass(line)}>
                  <span className="mr-3 inline-block w-5 select-none text-right text-white/20">{index + 1}</span>
                  {line || ' '}
                </div>
              ))}
            </pre>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {nodes.map(([color, label]) => (
            <span key={label} className="dark-spotlight__node" style={{ '--node-color': color } as CSSProperties}>
              <span className="dark-spotlight__dot" />{label}
            </span>
          ))}
          <span className="dark-spotlight__node" style={{ '--node-color': '#0D4A36' } as CSSProperties}><span className="dark-spotlight__dot" />HUMAN_APPROVAL</span>
        </div>
      </div>
    </section>
  )
}
