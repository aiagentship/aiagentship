import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Domain Fine-Tuning | ${BRAND.name}`,
  'Domain fine-tuning for expert agents: tune open-weight models on industry terminology, schemas, and edge cases, then pair them with a live Company Brain and 8-Layer Company Harness. Slack and Telegram HITL edits become new training examples.',
  '/what-we-ship/fine-tuning',
)

const why = [
  {
    title: 'Weights alone go stale',
    body: 'A fine-tuned model learns the language of your domain once. Your pricing, clients, policies, and edge cases keep changing. Without a live Company Brain, the model confidently answers from an old snapshot.',
  },
  {
    title: 'Context alone has limits',
    body: 'A Company Brain gives every agent your current truth, but a general model still has to interpret dense industry language, odd table structures, and firm-specific shorthand. Fine-tuning teaches that language.',
  },
  {
    title: 'Together they compound',
    body: 'Fine-tuned models handle domain structure and phrasing. The Company Brain supplies current facts, permissions, and evidence. The Harness enforces tools, verification, approval, and cost control.',
  },
]

const steps = [
  ['01. Collect', 'Real tasks, documents, inputs, and the corrections your experts already make in Slack or Telegram.'],
  ['02. Fine-Tune', 'Train open-weight models on your terminology, schemas, classification rules, and edge cases with held-out evaluation.'],
  ['03. Pair', 'Connect the tuned model to your Company Brain, SKILL.md playbooks, MCP tools, and deterministic verification.'],
  ['04. Calibrate', 'Every approval, edit, rejection, and exception becomes a new example for both the Brain and the model evaluation loop.'],
]

const comparison = [
  { approach: 'Generic AI Wrapper', model: 'Untuned model', brain: 'No Company Brain', ops: 'Manual copy-paste' },
  { approach: 'Model-Only Fine-Tuning', model: 'Tuned weights', brain: 'Static or stale context', ops: 'No workflow governance' },
  { approach: 'AI Agentship Stack', model: 'Domain-tuned models', brain: 'Live Company Brain', ops: '8-Layer Company Harness + HITL Loops = Machine-Speed Delivery' },
]

export default function FineTuningPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="fine-tuning-h">
        <span className="section-eyebrow">CAPABILITY · DOMAIN FINE-TUNING</span>
        <h1 id="fine-tuning-h" className="mt-3 max-w-4xl">Fine-Tune the Model and the Company Brain Together.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Domain fine-tuning teaches a model your industry terminology, schemas, formats, and edge cases. Company Brain and Harness tuning keeps it current, permissioned, tool-connected, and human-approved. Neither works reliably alone in high-stakes work.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/audits/company-brain" className="glass-button glass-button--primary">Map Your Company Brain (60s) →</Link>
          <Link href="/audits/company-harness" className="glass-button">Scope Your Harness (60s)</Link>
        </div>
      </header>

      <section className="py-16 px-6" aria-labelledby="why-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Why Fine-Tuning Alone Is Not Enough</span>
          <h2 id="why-h" className="mt-3">Model tuning plus a live Company Brain beats either one.</h2>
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
  -> cited draft + verified numbers
  -> Slack / Telegram approval card
  -> approve / edit / reject
  -> correction captured
  -> SKILL.md + Company Brain update
  -> golden eval set update
  -> model + brain calibration`}</pre>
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
          <p className="mt-4 text-[13px] leading-relaxed text-slate-500">Service-as-Software means turning manual expertise into software-speed delivery without linear headcount. The stack is the delivery mechanism: fine-tuned models, live knowledge, governed workflow, and human approval.</p>
        </div>
      </section>

      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Start with the knowledge, then tune the model.</h2><p className="mt-3 text-muted-foreground">Forward Deployed Operators map what your experts know, what the documents prove, and where the model needs domain training.</p><Link href="/audits/company-brain" className="glass-button glass-button--primary mt-6">Map Your Company Brain (60s) →</Link></div></section>
    </ContentShell>
  )
}
