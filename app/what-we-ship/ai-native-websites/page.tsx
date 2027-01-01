import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { ProblemOutcome } from '@/components/problem-outcome'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI-Native Websites | ${BRAND.name}`,
  'Agent-ready websites: discovery files, structured content, WebMCP actions and AI-native intake, so AI agents can find, understand and act on your site. Starts with a free AI-native website audit.',
  '/what-we-ship/ai-native-websites',
)

const includes = [
  ['Agent discovery files', 'llms.txt, agents.txt / agents.json and a clean, well-formed robots.txt so AI crawlers know what exists and what they may read.'],
  ['Structured content', 'Semantic HTML, unique titles and descriptions, Organization, Service and FAQ schema, and a sitemap that machines can follow.'],
  ['WebMCP actions', 'Agent-callable tools on your main conversion path: book, quote, request intake, with explicit permission boundaries and human approval on anything sensitive.'],
  ['AI-native intake', 'Forms that an agent can complete and a human can trust, with structured payloads landing in your workflow instead of an inbox.'],
  ['Diagnostics and analytics', 'The AI-native website audit, conversion tracking and a monthly readiness score so the site does not rot.'],
  ['Owned and portable', 'Your files, your domain, your stack. No proprietary builder holding your content hostage.'],
]

const steps = [
  ['Audit', 'Run the free AI-Native Website Audit. You get the score, the hosting fingerprint and the priority fix list instantly, plus the full report by email.'],
  ['Build', 'We implement the discovery files, structured content, WebMCP actions and intake for your highest-value funnel. Fixed scope, delivered in 5 business days.'],
  ['Verify', 'We re-run the audit, test each agent action, and hand over the files and the runbook. Your team owns it.'],
]

export default function AiNativeWebsitesPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="ai-native-websites-h">
        <span className="section-eyebrow">AI-NATIVE WEBSITES · THE AGENT INTERFACE</span>
        <h1 id="ai-native-websites-h" className="mt-3 max-w-4xl">A website your agents can actually use.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Your buyers increasingly send an agent first. If that agent cannot discover what you do, understand your pages or take the next step, the visit ends before a human ever sees it. We make the site legible and actionable for agents, without rebuilding it from scratch.</p>
      </header>

      <ProblemOutcome
        problemTitle="Your website was built for humans clicking, not for agents acting."
        problemBody="AI assistants and buyer-side agents arrive with no patience for JavaScript shells, missing structured data or forms they cannot complete."
        problems={[
          'Agents cannot tell what you offer because it only exists inside animations and images.',
          'No llms.txt, no agent files, no machine-readable map of what matters.',
          'Forms and booking flows require a human at the keyboard.',
          'The same question gets a different answer every time an assistant guesses.',
        ]}
        outcomeTitle="A site that answers, cites and acts - for humans and agents."
        outcomeBody="We audit what agents see, then implement the discovery, structure and action layer on top of your existing site."
        outcomes={[
          'AI crawlers get real HTML, clear titles and a sitemap they can follow.',
          'Assistants quote your exact services, prices and FAQs instead of guessing.',
          'Agents can book, request a quote or submit intake through bounded tools.',
          'Every action is logged and anything sensitive waits for human approval.',
        ]}
      />

      <section className="py-16 px-6" aria-labelledby="includes-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">What Ships</span>
          <h2 id="includes-h" className="mt-3">The agent interface, layer by layer.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {includes.map(([title, body]) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="process-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">How It Works</span>
          <h2 id="process-h" className="mt-3">Audit, build, verify.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map(([title, body], i) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="font-mono text-[12px] text-slate-500">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="commercial-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Commercial Model</span>
          <h2 id="commercial-h" className="mt-3">Two scopes: Launch and Full.</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Launch covers the discovery files, structured content and one WebMCP action on your main funnel. Full adds the multi-page pass, AI-native intake and the full action set. Both are fixed scope, delivered in 5 business days, and both start with the free audit. The audit report tells you which one you need.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/diagnostics/ai-native-website" className="glass-button glass-button--primary">Run the free AI-Native Website Audit →</Link>
            <Link href="/pricing" className="glass-button">See Pricing</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
