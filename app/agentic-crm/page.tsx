import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { SlackApprovalCard } from '@/components/agentic-crm/slack-approval-card'
import { BOOKING_URL, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Agentic CRM | ${BRAND.name}`,
  'Agentic CRM in 5 days on Attio, Twenty CRM, or Comp AI CRM. Zero-entry revenue capture, account intelligence, priced SOW drafting, Slack approval gates, $2,500 fixed deployment, optional FinOps Care.',
  '/agentic-crm',
)

const problems = [
  {
    title: 'Dead Pipeline Data',
    body: 'Critical buying signals stay trapped inside call recordings. Deal stages go untouched for weeks, turning your weekly forecast into pure fiction.',
  },
  {
    title: 'The Post-Call Tax',
    body: 'Your highest-paid closers burn 5-10 hours a week after scoping calls summarizing notes, researching prospects, and formatting SOWs from scratch.',
  },
  {
    title: 'Amnesia Between Deals',
    body: 'Winning proposals, pricing boundaries, and objection handling sit buried in scattered docs instead of automatically powering the next close.',
  },
]

const crms = [
  {
    name: 'Attio',
    badge: 'CLOUD SPEED · FASTEST LAUNCH',
    tagline: 'The modern, programmable relational CRM for fast-moving teams.',
    bestFor: 'Agencies, consultancies, and PE/VC deal teams that want zero server maintenance and instant team adoption.',
    wired: 'Custom object schema, automated email & calendar sync, Fireflies/Gong transcript ingestion, MCP tool connectors, and real-time Slack deal alerts.',
  },
  {
    name: 'Twenty CRM',
    badge: 'OPEN-SOURCE · ZERO SEAT FEES',
    tagline: 'The #1 open-source Salesforce alternative, deployed on your own cloud.',
    bestFor: 'Growing teams tired of paying $100+/user/month who want full ownership of their customer database and custom pipelines.',
    wired: 'Private Docker/VPS deployment with automated backups, custom deal & company pipelines, webhook triggers, and governed AI enrichment workflows.',
  },
  {
    name: 'Comp AI CRM (trycrm)',
    badge: 'AGENT-NATIVE · AUTONOMOUS OPS',
    tagline: 'The open-source CRM engineered from day one for durable background agents.',
    bestFor: 'AI-native operators and compliance-focused firms wanting self-healing records, autonomous inbox reading, and self-scheduled follow-ups.',
    wired: 'Full monorepo & worker deployment on your infrastructure, token-capped research queues, inbox auto-enrichment, and Slack approval gates.',
  },
]

const ships = [
  {
    n: '01',
    title: 'Zero-Touch Call & Inbox Capture',
    body: 'Every inbound email, calendar booking, and scoping call transcript (Fireflies, Meet, Zoom) automatically creates and updates the company, contact, and deal record, with cited call notes attached.',
  },
  {
    n: '02',
    title: 'Pre-Call Account Intelligence Briefs',
    body: '60 minutes before every discovery call, an agent researches the prospect’s website, leadership, hiring signals, and past email history, delivering a sharp 1-page dossier straight to Slack.',
  },
  {
    n: '03',
    title: '1-Click Priced SOW & MSA Drafting',
    body: 'Post-call transcripts trigger a tailored, priced SOW/MSA draft using your firm’s real rate card and past winning scopes, paused at a Slack approval card (Approve · Edit · Reject) before syncing to e-signature.',
  },
  {
    n: '04',
    title: 'Pipeline Hygiene & Stale-Deal Watchdog',
    body: 'Autonomous checks flag stalled deals, detect scope-creep risks in client threads, and draft context-aware follow-ups so no qualified prospect ever slips through the cracks.',
  },
]

const faqs = [
  {
    q: 'We already use Attio (or another CRM). Do we have to start over?',
    a: 'No. If you already run Attio, we build directly on top of your existing workspace, configuring your data model, wiring transcript ingestion, and connecting Slack approval gates without disrupting active deals.',
  },
  {
    q: 'How do we choose between Attio, Twenty CRM, and Comp AI CRM?',
    a: 'We help you pick on our 15-minute scoping call. Choose Attio if you want instant cloud simplicity; choose self-hosted Twenty CRM or Comp AI CRM if you want zero per-seat SaaS fees or strict data sovereignty on your own server.',
  },
  {
    q: 'Can the AI send SOWs or emails to prospects on its own?',
    a: 'Never without human sign-off. Every SOW, proposal, and external email pauses at a Slack approval card showing exact citations from your call transcript; nothing goes out until you click Approve.',
  },
  {
    q: 'Why is FinOps Care optional?',
    a: 'You own 100% of the code, workflows, and infrastructure from day one. If you have an internal engineer to maintain prompts, API keys, and model routing, you don’t need a retainer. If you want us managing token costs and shipping monthly upgrades, FinOps Care is $500/month.',
  },
]

const bookingUrl = BOOKING_URL || 'https://cal.com'

export default function AgenticCrmPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="agentic-crm-h">
        <span className="section-eyebrow">BEACHHEAD DEPLOYMENT · AGENTIC CRM IN 5 DAYS</span>
        <h1 id="agentic-crm-h" className="mt-3 max-w-4xl text-3xl font-bold tracking-tight md:text-5xl">Stop paying senior closers to update CRM fields. Deploy an Agentic CRM in 5 days.</h1>
        <p className="mt-6 max-w-3xl text-base text-slate-600 md:text-lg">We turn Attio, Twenty CRM, or Comp AI CRM into a zero-entry revenue engine, automatically capturing scoping calls, enriching every account, drafting priced SOWs, and gating high-stakes actions in Slack.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={bookingUrl} className="glass-button glass-button--primary">Book 15-Min Scoping Call</Link>
          <Link href="/" className="glass-button">Explore Full Company Harness →</Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Trust">
          {['Live in 5 Days', '$2,500 Fixed Deployment', 'Zero Manual Data Entry', '100% Client-Owned Stack'].map((item) => <span key={item} className="glass-chip rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600">{item}</span>)}
        </div>
      </header>

      <section className="py-16 px-6" aria-labelledby="approval-demo-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Interactive Slack Approval Card</span>
          <h2 id="approval-demo-h" className="mt-3">Post-call SOW + CRM update, ready for one-click approval.</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">Real post-call SOW and CRM update preview with clickable source citations. Approve & Send, Edit Draft, or Reject.</p>
          <SlackApprovalCard />
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="problem-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">THE REVENUE LEAKAGE PROBLEM</span>
          <h2 id="problem-h" className="mt-3">Your CRM is an expensive database nobody updates.</h2>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Buying more seats doesn’t fix pipeline blindness. When partners and reps have to log notes manually, three things break every week:</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {problems.map((p) => <article key={p.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-lg font-semibold">Card {problems.indexOf(p) + 1}: {p.title}</h3><p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{p.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="crms-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">CHOOSE YOUR CRM FOUNDATION</span>
          <h2 id="crms-h" className="mt-3">Three best-in-class CRM architectures. One governed agentic layer.</h2>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Whether you want cloud speed or 100% sovereign self-hosting with zero per-seat fees, we deploy the exact CRM foundation your firm needs:</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {crms.map((crm) => (
              <article key={crm.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{crm.badge}</span>
                <h3 className="mt-4 text-lg font-semibold">{crm.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{crm.tagline}</p>
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Best For</p><p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{crm.bestFor}</p></div>
                <div className="mt-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">What We Wire Up</p><p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{crm.wired}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="ships-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">5-DAY FIXED-SCOPE DEPLOYMENT</span>
          <h2 id="ships-h" className="mt-3">Four autonomous revenue workflows. Installed and live this week.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {ships.map((s) => <article key={s.n} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><p className="font-mono text-[12px] text-slate-500">{s.n}</p><h3 className="mt-2 text-lg font-semibold">{s.title}</h3><p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{s.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="pricing-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">TRANSPARENT PRICING</span>
          <h2 id="pricing-h" className="mt-3">Start with revenue. Scale to your entire company.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">5-Day Agentic CRM Deployment ($2,500 one-time)</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">Complete end-to-end setup in your stack. Yours to own forever.</p>
              <ul className="mt-5 space-y-2 text-[14px] leading-relaxed text-muted-foreground">
                <li>Full setup or migration on Attio, Twenty CRM, or Comp AI CRM</li>
                <li>Automated email, calendar &amp; call transcript ingestion</li>
                <li>Pre-call research agent + post-call SOW/proposal drafting workflow</li>
                <li>Monochrome Slack approval cards with clickable source citations</li>
                <li>Full documentation, team walkthrough &amp; 14-day launch support</li>
              </ul>
              <Link href={bookingUrl} className="glass-button glass-button--primary mt-6 w-full">Deploy My Agentic CRM ($2,500) →</Link>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">FinOps Care ($500/month · Optional)</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">Keep token costs tight, connectors healthy, and skills improving. Optional FinOps Care retainer.</p>
              <ul className="mt-5 space-y-2 text-[14px] leading-relaxed text-muted-foreground">
                <li>LLM token &amp; compute FinOps optimization (zero runaway API bills)</li>
                <li>24/7 monitoring of CRM webhooks, MCP servers &amp; transcript pipelines</li>
                <li>Monthly prompt/SKILL.md tuning as your pricing and offers evolve</li>
                <li>1 new custom CRM automation or enrichment workflow added every month</li>
              </ul>
              <Link href={bookingUrl} className="glass-button mt-6 w-full">Add FinOps Care ($500/mo) →</Link>
            </article>
          </div>
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-lg font-semibold">100% Credit Toward Your Full Company Harness</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Your Agentic CRM becomes the live data foundation for your Company Brain. Upgrade to a multi-department Company Harness within 60 days and we credit 100% of your $2,500 setup fee toward your deployment.</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="faq-h">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">FAQ</span>
          <h2 id="faq-h" className="mt-3">Four sharp questions.</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((f) => <details key={f.q} className="rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary><p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="final-h">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg md:p-10">
          <h2 id="final-h" className="mx-auto max-w-2xl">Turn your pipeline into a self-updating revenue machine in 5 days.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Book a 15-minute scoping call. Bring your current sales process, we’ll map your Attio, Twenty, or Comp AI CRM architecture on the spot.</p>
          <Link href={bookingUrl} className="glass-button glass-button--primary mt-7">Book 15-Min Scoping Call</Link>
        </div>
      </section>
    </ContentShell>
  )
}
