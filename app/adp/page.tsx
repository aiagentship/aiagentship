import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AdpQuoteWidget } from '@/components/adp-quote-widget'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Agentic Document Processing (ADP) | ${BRAND.name}`,
  'Agentic Document Processing (ADP): AI agents that triage files, cross-check financials, and route approvals automatically. Done-for-you infrastructure with visually-grounded bounding-box citations, multi-model vision parsing, and human approval gates.',
  '/adp',
)

const PRINCIPLES = [
  {
    title: 'ADP is not one OCR call',
    body: 'A receipt model that runs once is automated extraction. Agentic document processing has explicit steps, tools, state, and a reason to take another action when the first result is incomplete. Tools perform bounded document actions; orchestration decides what runs next; checks determine whether the result is complete enough to continue, needs another pass, or goes to a person.',
  },
  {
    title: 'Tools, orchestration, checks',
    body: 'The three things an agentic document workflow combines. Tools do bounded work (parse, classify, split, extract, edit). Orchestration decides the next action. Checks enforce completeness, totals, required fields, dates, and identifiers before anything ships.',
  },
  {
    title: 'Traceability is non-negotiable',
    body: 'Every important field connects to the page and source region. Granular confidence separates uncertainty in parsing the source from uncertainty in selecting the requested value. That gives an agent a useful escalation signal instead of one generic score.',
  },
  {
    title: 'Deterministic rules, not LLM judgment',
    body: 'A language model should not silently decide whether a payment is approved, a claim is denied, or a compliance obligation is satisfied. Policy and financial controls stay explicit. The agent gathers evidence and proposes an action; the application enforces permissions, thresholds, and review requirements.',
  },
  {
    title: 'Recovery and control',
    body: 'Production systems detect missing sections, failed pages, and malformed output. Teams pin configurations, limit retries, and inspect logs. The difficult long tail is where parsing and extraction prove themselves, not the clean pages.',
  },
  {
    title: 'Human approval on anything that leaves',
    body: 'Agents propose. Humans approve. Payments, emails, and record changes never complete without explicit authenticated approval. The interface shows what the agent accessed and what it wants to do.',
  },
]

const ARCHITECTURE = [
  { n: '01', title: 'Multi-format ingestion', body: 'Dropzone, VDR sync, API, or email and mailhook. Every file lands in one place, regardless of format.' },
  { n: '02', title: 'Vision and layout parsing', body: 'Multi-model vision routing preserves tables, handwriting, and exact page coordinates. Source citations with page, bounding box, and supporting text.' },
  { n: '03', title: 'Deterministic validation rules', body: 'Cross-checks numbers across separate files. Totals, required fields, dates, identifiers. Flags anomalies before a human sees them.' },
  { n: '04', title: 'Human approval gates', body: 'Slack and email review cards with side-by-side PDF bounding-box proof before final sync to your system of record.' },
]

export default function AdpPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0">
        <span className="section-eyebrow">Agentic Document Processing</span>
        <h1 className="mt-3">Agentic Document Processing (ADP): Route Your Documents From Humans to Harness.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          ADP is the use of AI agents to autonomously handle document-centric workflows without constant human oversight.
          We build and deploy the production infrastructure: tools, orchestration, and checks that triage files,
          cross-check financials, and route approvals automatically, with visually-grounded bounding-box citations on
          every field.
        </p>
      </header>

      <section className="!py-12">
        <h2>The thesis</h2>
        <div className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-muted-foreground">
          <p>
            Traditional intelligent document processing runs one fixed OCR call and hopes. When the document type varies,
            when sections need different schemas, when a packet has to be split, classified, recovered, and verified, a
            single pass breaks. Agentic document processing exists for exactly that gap: an agent that can identify the
            document type, divide a packet, recover difficult regions, verify required fields, and preserve evidence for
            review, taking another action when the first result is incomplete.
          </p>
          <p>
            ADP is not a synonym for every document AI product. A receipt model that runs once is automated extraction.
            An agentic workflow has explicit steps, tools, state, and a reason to take another action. That distinction is
            the difference between a demo and a production system your finance team trusts.
          </p>
          <p>
            We operate as service-as-software infrastructure ourselves, and we install that exact agentic document and
            workflow infrastructure inside your firm, so your delivery scales like software, not payroll. ADP is also the
            on-ramp to an AI-native organization: the same company brain, guardrails, and human approval gates that run
            your documents also run your service.
          </p>
        </div>
      </section>

      <section className="!py-12">
        <h2>Principles</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="glass-panel p-7">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <h2>How our production ADP harness works</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE.map((step) => (
            <div key={step.n} className="glass-panel p-6">
              <span className="process-num mb-3" aria-hidden="true">{step.n}</span>
              <h3 className="text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <h2>How to evaluate an agentic document system</h2>
        <div className="glass-panel p-8">
          <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Traceability:</strong> can every important field be connected to the page and source region?</li>
            <li><strong className="text-foreground">Recovery:</strong> does the workflow detect missing sections, failed pages, and malformed output?</li>
            <li><strong className="text-foreground">Control:</strong> can teams pin configurations, limit retries, and inspect logs?</li>
            <li><strong className="text-foreground">Tool quality:</strong> do parsing and extraction work on the difficult long tail, not only clean pages?</li>
            <li><strong className="text-foreground">Operational cost:</strong> how many calls, retries, and human corrections does a completed document require?</li>
          </ul>
        </div>
      </section>

      <section className="!py-12" id="document-workflow-audit">
        <h2>Run the audit on your firm</h2>
        <AdpQuoteWidget />
      </section>

      <section className="!py-12">
        <div className="glass-panel glass-strong p-10 text-center">
          <h2>Want this pipeline running on your real files?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Send us 1 sample batch and get a verified deliverable. Or scope the full pipeline with the document workflow audit below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="#document-workflow-audit" className="glass-button glass-button--primary">Run the document workflow audit →</Link>
            <Link href="/diagnostics/ai-native-ops" className="glass-button">Audit Your Service-as-Software Potential →</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
