import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Precision RAG & Fine-Tuning | ${BRAND.name}`,
  'Precision RAG on live Company Brain truth, paired with custom model fine-tuning when industry terminology, edge cases, and house style demand it. Most clients start with RAG and layer in fine-tuning only where metrics prove it.',
  '/what-we-ship/fine-tuning',
)

const decision = [
  {
    approach: 'Precision Hybrid RAG (Included in Every Company Brain)',
    when: 'Live, changing facts: pricing guardrails, active deals, SOPs, recent call transcripts.',
    handles: 'Deterministic citation grounding. No retraining required when docs change.',
  },
  {
    approach: 'Domain Fine-Tuning (Targeted Calibration)',
    when: 'Deep mastery of specialized industry terminology, complex structured schemas, or recurring edge-case judgment learned from Slack/Telegram HITL edits.',
    handles: 'Calibrated model behavior, layered in only where evaluation metrics prove it boosts accuracy or cuts inference cost.',
  },
]

const why = [
  {
    title: 'Retrieval covers changing truth',
    body: 'Pricing, clients, policies, and active matters change constantly. Precision RAG reads the live Company Brain at answer time, so the agent does not need retraining when a document changes.',
  },
  {
    title: 'Fine-tuning teaches the language',
    body: 'A general model still has to interpret dense industry terminology, odd table structures, and firm shorthand. Domain fine-tuning teaches that language, format, and classification behavior.',
  },
  {
    title: 'Use the cheapest method that wins',
    body: 'Most clients start with Precision RAG on their Company Brain. We layer in Domain Fine-Tuning only where evaluation metrics prove it boosts accuracy or cuts inference cost.',
  },
]

const steps = [
  ['01. Collect', 'Real tasks, documents, inputs, and the corrections your experts already make in Slack or Telegram.'],
  ['02. Retrieve', 'Ground answers in the live Company Brain with permissions, hybrid retrieval, and deterministic citations.'],
  ['03. Fine-Tune', 'Only if needed: train open-weight models on terminology, schemas, classification rules, and edge cases with held-out evaluation.'],
  ['04. Calibrate', 'Every approval, edit, rejection, and exception becomes a new example for both the Brain and the model evaluation loop.'],
]

const comparison = [
  { approach: 'Generic AI Wrapper', model: 'Untuned model', brain: 'No Company Brain', ops: 'Manual copy-paste' },
  { approach: 'Model-Only Fine-Tuning', model: 'Tuned weights', brain: 'Static or stale context', ops: 'No workflow governance' },
  { approach: 'AI Agentship Stack', model: 'Domain-tuned models when justified', brain: 'Live Company Brain + Precision RAG', ops: '8-Layer Company Harness + HITL Loops = Machine-Speed Delivery' },
]

export default function FineTuningPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="fine-tuning-h">
        <span className="section-eyebrow">CAPABILITY · PRECISION RAG + FINE-TUNING</span>
        <h1 id="fine-tuning-h" className="mt-3 max-w-4xl">Precision RAG on Your Company Brain, Fine-Tuning Only Where It Pays.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Hybrid RAG on live Company Brain truth, paired with custom model fine-tuning when industry terminology, edge cases, and house style demand it. Not every workflow requires fine-tuning weights, so we deploy the right combination for each task.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/diagnostics/billable-hour-leak" className="glass-button glass-button--primary">Get My Billable-Hour Leak Audit →</Link>
          <Link href="/diagnostics/billable-hour-leak" className="glass-button">Scope Your Harness (60s)</Link>
        </div>
      </header>

      <section className="py-16 px-6" aria-labelledby="decision-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Decision Guide</span>
          <h2 id="decision-h" className="mt-3">When We Use Precision RAG vs. Domain Fine-Tuning</h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] text-left text-[13.5px]">
              <thead><tr className="border-b border-slate-200 bg-slate-50"><th className="p-3">Approach</th><th className="p-3">When we use it</th><th className="p-3">What it handles</th></tr></thead>
              <tbody>{decision.map((row) => <tr key={row.approach} className="border-b border-slate-200 last:border-0"><td className="p-3 font-semibold">{row.approach}</td><td className="p-3 text-muted-foreground">{row.when}</td><td className="p-3 text-muted-foreground">{row.handles}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[14px] leading-relaxed text-slate-700">Most clients start with Precision RAG on their Company Brain and layer in Domain Fine-Tuning only where evaluation metrics prove it boosts accuracy or cuts inference cost.</p>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="why-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Why We Pair Them</span>
          <h2 id="why-h" className="mt-3">Retrieval for truth. Fine-tuning for language and judgment.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {why.map((item) => <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{item.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="loop-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">How Human Edits Become Training Examples</span>
          <h2 id="loop-h" className="mt-3">The Slack and Telegram feedback loop.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, body]) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="text-base font-semibold">{title}</h3><p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p></article>)}
          </div>
          <pre className="mt-6 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] leading-relaxed text-slate-700">{`agent run
  -> retrieve from live Company Brain
  -> cited draft + verified numbers
  -> Slack / Telegram approval card
  -> approve / edit / reject
  -> correction captured
  -> SKILL.md + Company Brain update
  -> golden eval set update
  -> fine-tune only if metrics justify it`}</pre>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="compare-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Service-as-Software Comparison</span>
          <h2 id="compare-h" className="mt-3">Generic wrapper vs model-only tuning vs the AI Agentship stack.</h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] text-left text-[13.5px]">
              <thead><tr className="border-b border-slate-200 bg-slate-50"><th className="p-3">Approach</th><th className="p-3">Model</th><th className="p-3">Knowledge</th><th className="p-3">Governance</th></tr></thead>
              <tbody>{comparison.map((row) => <tr key={row.approach} className="border-b border-slate-200 last:border-0"><td className="p-3 font-semibold">{row.approach}</td><td className="p-3 text-muted-foreground">{row.model}</td><td className="p-3 text-muted-foreground">{row.brain}</td><td className="p-3 text-muted-foreground">{row.ops}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-slate-500">Service-as-Software means turning manual expertise into software-speed delivery without linear headcount. The stack is the delivery mechanism: precise retrieval, fine-tuned models only where justified, live knowledge, governed workflow, and human approval.</p>
        </div>
      </section>

      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Start with the knowledge, then decide on fine-tuning.</h2><p className="mt-3 text-muted-foreground">Forward Deployed Operators map what your experts know, what the documents prove, and whether the task needs retrieval alone or targeted calibration.</p><Link href="/diagnostics/billable-hour-leak" className="glass-button glass-button--primary mt-6">Get My Billable-Hour Leak Audit →</Link></div></section>
    </ContentShell>
  )
}
