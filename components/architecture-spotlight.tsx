import type { CSSProperties } from 'react'

const stages = [
  {
    n: '01 / INGEST',
    title: 'Unstructured Company Docs',
    body: 'PDFs, scans, contracts, invoices, transcripts, email, Slack and Telegram threads, and the spreadsheets your team actually works from.',
  },
  {
    n: '02 / STRUCTURE',
    title: 'Agentic File System (.md)',
    body: 'A permissioned Company Brain of Markdown and graph memory, SKILL.md playbooks, pricing guardrails, and source-linked evidence.',
  },
  {
    n: '03 / EXECUTE',
    title: 'Autonomous Execution',
    body: 'The Agent Factory mints expert agents, sandboxed compute runs the work, deterministic checks verify it, and Slack or Telegram gates the action.',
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

export function ArchitectureSpotlight() {
  return (
    <section className="dark-spotlight" aria-labelledby="architecture-spotlight-h" data-no-reveal>
      <div className="mx-auto max-w-7xl">
        <span className="section-eyebrow font-tech">[ 02 // AGENTIC INFRASTRUCTURE ]</span>
        <h2 id="architecture-spotlight-h" className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-4xl">From unstructured documents to autonomous execution.</h2>
        <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-white/65">The Harness does not replace your stack. It reads it, structures it, and executes inside it, with a human at every high-stakes gate.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {stages.map((stage) => (
            <article key={stage.n} className="dark-spotlight__stage">
              <p className="font-tech text-[11px] text-white/45">{stage.n}</p>
              <h3 className="mt-2 text-[19px] font-semibold">{stage.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/60">{stage.body}</p>
            </article>
          ))}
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
