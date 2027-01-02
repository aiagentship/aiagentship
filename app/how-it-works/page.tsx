import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { CalibrationLoop } from '@/components/calibration-loop'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `How It Works | ${BRAND.name}`,
  'AI-Native Systems Design and deployment: Forward-Deployed Architects embed in your firm, install an owned Company Brain, Company Harness, and Agent Factory, and mint governed Agent Jobs in 5 days. Slack & Telegram HITL calibration. Zero rip-and-replace.',
  '/how-it-works',
)

const phases = [
  ['Days 1-3', 'Embed & Extract', 'Operators shadow the work, map sources, connect Drive, Notion, Slack & Telegram, transcripts, PDFs, and spreadsheets, and capture the unwritten rules that never made it into docs.'],
  ['Days 4-6', 'Codify & Mint', 'We structure the Company Brain, write SKILL.md playbooks, set permissions, and mint the first task-specific Expert Agent with deterministic verification and MCP tools.'],
  ['Days 7-10', 'Calibrate & Hand Over', 'Run the HITL loop on real examples, capture edits into the eval set, wire Slack or Telegram approval gates, evaluate accuracy and cost per completed task, and hand over owned infrastructure.'],
]

const contrasts = [
  ['Traditional agency', 'Strategy deck and a project plan. You still have to implement it.'],
  ['Generic SaaS', 'Another seat, another dashboard, and your context stays fragmented.'],
  ['Forward-Deployed Architects at AI Agentship', 'Embedded specialists who identify your throughput bottleneck, build the Company Brain, mint Agent Jobs, wire the HITL loop, and leave you owning the infrastructure.'],
]

export default function HowItWorksPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="how-h">
        <span className="section-eyebrow">AI-NATIVE APP DEVELOPMENT · AI SYSTEMS DEPLOYMENT</span>
        <h1 id="how-h" className="mt-3">We embed, codify your domain, and ship AI-Native Apps inside your stack.</h1>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">Forward-Deployed Architects work inside your firm, not from a distance. We practice Service-as-Software: we find the operational constraint capping your capacity, install an owned Company Brain, Company Harness, and Agent Factory in your environment, and mint governed Agent Jobs to clear it. Zero rip-and-replace: keep Drive, Notion, Slack, Telegram, CRM, ERP, and the tools your team already trusts.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
          <Link href="/agent-factory" className="glass-button">Browse Expert Agent Use Cases →</Link>
        </div>
      </header>

      <section className="py-16 px-6" aria-labelledby="phases-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">The 5-Day AI-Native Service Firm Sprint</span>
          <h2 id="phases-h" className="mt-3">Embed, codify, calibrate, hand over.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{phases.map(([n, title, body]) => <article key={n} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><p className="font-mono text-[12px] text-slate-500">{n}</p><h3 className="mt-2 text-lg font-semibold">{title}</h3><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p></article>)}</div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="loop-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Task-and-Workflow Training Loops</span>
          <h2 id="loop-h" className="mt-3">We train agents on your existing domain knowledge, or build the knowledge architecture from scratch.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Every task is different. So the training corpus, rubrics, edge cases, and verification rules are tailored to the exact task and workflow, not a generic prompt template. Where the task needs it, we fine-tune open-weight models on your domain corpus, then pair them with the live Company Brain and Harness so the model knows your language and the Brain knows your current truth.</p>
          <CalibrationLoop />
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="contrast-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Why This Model</span>
          <h2 id="contrast-h" className="mt-3">Not an agency. Not another SaaS seat.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{contrasts.map(([left, right]) => <article key={left} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="text-[13px] font-semibold uppercase tracking-wide text-slate-500">{left}</h3><p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{right}</p></article>)}</div>
          <p className="mt-6 text-[14px] leading-relaxed text-muted-foreground">You own 100% of the code, SKILL.md files, Markdown Company Brain, and infrastructure. You connect your own model provider keys and pay raw rates. Zero LLM provider markup, with transparent Harness metering for the governance layer.</p>
        </div>
      </section>

      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Approve high-stakes actions in Slack or Telegram.</h2><p className="mt-3 text-muted-foreground">Cited drafts, verified tie-outs, confidence, cost, and risk. Approve, edit, or reject before any external action, and every edit improves the next run.</p></div></section>
    </ContentShell>
  )
}
