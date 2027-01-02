import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { ProblemOutcome } from '@/components/problem-outcome'
import { FinalCta } from '@/components/home/conversion'
import { BOOKING_URL, BRAND, absoluteUrl } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { serializeJsonLd } from '@/lib/site-discovery'

export const metadata: Metadata = metadataForPage(
  `Delivery OS | ${BRAND.name}`,
  'Agent-led delivery for professional services firms: Onboarding, Delivery and Handoff modules run by domain-trained agents on your Company Brain, with human approval. You own the stack.',
  '/delivery-os',
)

const modules = [
  {
    name: 'Bottleneck 01: Stalled Intake',
    tag: 'AGENT JOB · INPUT RECOVERY ANALYST',
    body: 'Every new client request becomes one tracked record with an owner, a deadline and a billing line. Missing documents, approvals and credentials are chased automatically so work starts immediately.',
    agents: ['Input Recovery Analyst', 'Document Triage', 'Client Request Recovery', 'Kickoff Brief', 'Billing-Line Tagger'],
  },
  {
    name: 'Bottleneck 02: Partner Routing & Scope Drift',
    tag: 'AGENT JOB · SCOPE-GUARD ASSOCIATE',
    body: 'Scope is checked against the signed SOW, milestones and dependencies are tracked, status briefs write themselves, and quality routes to the right reviewer.',
    agents: ['Scope-Guard Associate', 'Project Coordinator', 'Status Reporter', 'QA Router', 'Deadline Risk', 'Capacity'],
  },
  {
    name: 'Bottleneck 03: Unbilled Work & Slow Cash',
    tag: 'AGENT JOB · BILLING READINESS OFFICER',
    body: 'Time is reconciled against delivered artifacts, invoice evidence is assembled with citations, invoices are checked before they go out, and collections follow up.',
    agents: ['Billing Readiness Officer', 'Time Reconciliation', 'Billing Evidence', 'Invoice QA', 'Collections', 'Closeout'],
  },
]

const steps = [
  ['Diagnose', 'Run the free AI-Native Ops Diagnostics. It scores your internal systems and client-facing operation, names the weaker half, and points to the first Agent Job to deploy.'],
  ['Map', 'We agree on the baseline: where work stalls, what repeats, what it costs, and which Agent Job fixes it first.'],
  ['Install', 'We deploy the Company Brain and Agent Factory in your environment and mint the first Agent Job at your bottleneck, with approval gates on every high-stakes action.'],
  ['Operate', 'You run it yourself, or we run your delivery as your Forward-Deployed Systems Design Firm—with an SLA and monthly capacity commitment.'],
]

const metrics = [
  ['Can we take on three more clients?', 'Concurrent projects, capacity by role, and the real ceiling before quality drops'],
  ['Where did the partner week go?', 'Senior-review hours per project, and how much moves back to judgment'],
  ['Why is margin down?', 'Rework rate, scope leakage and cost per completed task'],
  ['When does the invoice go out?', 'Signed SOW to project start, unbilled delivery time, days to invoice'],
  ['Why is cash slow?', 'Client-input collection time, invoice accuracy, collections follow-up'],
  ['Is the team actually more productive?', 'Revenue per delivery employee and projects per person'],
  ['Is this engagement worth it?', 'Cost per completed task, by client and by service line'],
]

const offers = [
  { name: '5-Day AI-Native Service Firm Sprint', price: '$25,000', note: '$12,500 Founding Firm rate (50% off · first 10 firms) · 2 payments of $6,250' },
  { name: 'Full AI-Native Firm', price: 'From $50,000', note: 'Custom scoped · milestone-based' },
  { name: 'Agentship Intel & Builder Engine', price: '$250/mo', note: 'via Whop · free trial available' },
]

const faqs = [
  { q: 'What is Service-as-Software?', a: 'Service-as-Software identifies the single operational bottleneck capping your firm’s capacity, then installs an owned Company Brain, Company Harness, and Agent Factory with governed Agent Jobs to accelerate that constraint.' },
  { q: 'Is it custom software?', a: 'No. It is one owned stack configured to your firm: Company Brain, Company Harness, Agent Factory, and SKILL.md playbooks. That is why it ships in weeks instead of quarters.' },
  { q: 'Do you replace our PSA, CRM or time system?', a: 'No. The stack reads and writes through governed MCP connectors to your existing stack. You keep your systems of record.' },
  { q: 'What does a human approve?', a: 'Anything external or high-stakes: sending a client email, issuing an invoice, changing a commitment. Agent Jobs draft, check and route; people approve, edit or reject in Slack or Telegram.' },
  { q: 'Who owns it?', a: 'You do. The Company Brain, SKILL.md playbooks and integration code live in your infrastructure. The managed runtime is optional.' },
  { q: 'What is an Agent Job?', a: 'A governed digital role minted by the Agent Factory—such as Input Recovery Analyst, Scope-Guard Associate, or Billing Readiness Officer—deployed directly at your throughput bottleneck.' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Service', name: 'Client Delivery OS', serviceType: 'Agent-led delivery operations', provider: { '@id': absoluteUrl('/#organization') }, url: absoluteUrl('/delivery-os') },
    { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') }, { '@type': 'ListItem', position: 2, name: 'Delivery OS', item: absoluteUrl('/delivery-os') }] },
  ],
}

export default function DeliveryOsPage() {
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="delivery-os-h">
        <span className="section-eyebrow">CLIENT DELIVERY OS · AGENT-LED DELIVERY &amp; FULFILLMENT</span>
        <h1 id="delivery-os-h" className="mt-3 max-w-4xl">Your delivery department, running on agents.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">The work between the client request and the cash, run by domain-trained agents: onboarding, delivery, handoff. On your Company Brain, inside your stack, with human approval on every high-stakes action.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">Book a scoping call →</a>
          <Link href="/pricing" className="glass-button">See pricing</Link>
        </div>
      </header>

      <ProblemOutcome
        problemTitle="Your GTM is faster than your delivery."
        problemBody="AI made acquisition cheap. Most firms still fulfill client work through senior people, manual coordination and tribal knowledge."
        problems={[
          'Partners review too many deliverables.',
          'Senior experts repeat the same research and analysis.',
          'Client inputs arrive incomplete or in the wrong format.',
          'Project coordination stays manual.',
          'Scope expands without being tracked or billed.',
          'Every increase in client volume needs another hire.',
        ]}
        outcomeTitle="A delivery department that scales without headcount at the same rate."
        outcomeBody="The Client Delivery OS runs the repeatable layer with agents and keeps experts on judgment, approval and client relationships."
        outcomes={[
          'More concurrent projects on the same team.',
          'Shorter cycle time from kickoff to deliverable.',
          'Less rework and fewer missed deadlines.',
          'Margin protected as fees compress.',
          'Partner time moved from coordination to judgment.',
          'You own the stack, the playbooks and the data.',
        ]}
      />

      <section className="py-16 px-6" aria-labelledby="modules-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow">The modules</span>
          <h2 id="modules-h" className="mt-3">Three modules. One department.</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">Each module is staffed by agents that share one Company Brain and one approval model. Start with one, or run all three.</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {modules.map((module) => (
              <article key={module.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{module.tag}</p>
                <h3 className="mt-2 text-xl font-semibold">{module.name}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{module.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {module.agents.map((agent) => (
                    <span key={agent} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{agent}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="steps-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">How it works</span>
          <h2 id="steps-h" className="mt-3">Diagnose. Map. Install. Operate.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, body], i) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="font-mono text-[12px] text-slate-500">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="metrics-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow">What you&apos;ll see</span>
          <h2 id="metrics-h" className="mt-3">The questions you already ask, finally answered.</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-[13.5px]">
              <thead><tr className="border-b border-slate-200 bg-slate-50"><th className="p-3">The question you ask</th><th className="p-3">What the OS shows you</th></tr></thead>
              <tbody>
                {metrics.map(([metric, meaning]) => (
                  <tr key={metric} className="border-b border-slate-200 last:border-0">
                    <td className="p-3 font-semibold">{metric}</td>
                    <td className="p-3 text-muted-foreground">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="offers-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-6 md:p-10">
          <span className="section-eyebrow">Start where the readiness gap is</span>
          <h2 id="offers-h" className="mt-3">Two ways to buy, plus the partnership.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {offers.map((offer) => (
              <article key={offer.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold">{offer.name}</h3>
                <p className="mt-2 text-2xl font-bold tracking-tight">{offer.price}</p>
                <p className="mt-1 text-[13px] text-slate-600">{offer.note}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/pricing" className="glass-button glass-button--primary">See the full pricing →</Link>
            <Link href="/diagnostics/ai-native-ops" className="glass-button">Run the free readiness diagnostic</Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="faq-h">
        <div className="mx-auto max-w-4xl">
          <span className="section-eyebrow">Before you decide</span>
          <h2 id="faq-h" className="mt-3">The questions partners ask us.</h2>
          <div className="mt-6 space-y-2">
            {faqs.map((faq) => (
              <details key={faq.q} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <summary className="cursor-pointer font-semibold text-slate-900">{faq.q}</summary>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </ContentShell>
  )
}
