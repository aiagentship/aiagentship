import Link from 'next/link'
import { BRAND, CTAS, WORKFORCE_KIT_URL, ORG_AUDIT_SECTION, ORG_BUILD_URL } from '@/lib/offer'
import { JotformAgent } from '@/components/jotform-agent'

export function HomepageOrg() {
  return (
    <main id="main-content" tabIndex={-1}>
      {/* 1. Hero */}
      <section className="hero-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="max-w-3xl">
            <span className="layer-tag">
              <span className="layer-dot" />
              AI-Native Organizations
            </span>
            <h1 className="hero-title mt-6">{BRAND.headline}</h1>
            <p className="mt-7 max-w-xl text-lg text-muted-foreground">{BRAND.subheadline}</p>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-text-dim">
              Example: turn 4 hours of manual RFP/proposal prep into a 10-minute agent workflow trained on your past
              case studies.
            </p>

            <p className="mt-4 text-[13px]">
              <Link href="/ai-native-org-audit/sample" className="underline text-text-dim hover:text-foreground">
                See a sample blueprint
              </Link>
            </p>

            <div className="glass-panel glass-inset mt-8 max-w-xl p-5">
              <form action="/ai-native-org-audit/calibrate" method="get" className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label htmlFor="hero-audit-url" className="sr-only">
                  {ORG_AUDIT_SECTION.inputLabel}
                </label>
                <input
                  id="hero-audit-url"
                  name="url"
                  type="text"
                  inputMode="url"
                  required
                  placeholder={ORG_AUDIT_SECTION.placeholder}
                  className="glass-input min-w-0 flex-1 px-4 py-3 text-[15px] w-full"
                />
                <button type="submit" className="glass-button glass-button--primary whitespace-nowrap w-full sm:w-auto">
                  {ORG_AUDIT_SECTION.button}
                </button>
              </form>
              <p className="mt-3 text-[13px] text-text-dim">{ORG_AUDIT_SECTION.heroMicrocopy}</p>
            </div>

            <p className="mt-7 max-w-xl text-[13.5px] leading-relaxed text-text-dim">{BRAND.proofLine}</p>
          </div>
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              <svg
                className="w-full h-full drop-shadow-lg"
                viewBox="0 0 600 600"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Company brain and agent network"
              >
                <defs>
                  <linearGradient id="brandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c15f3c" />
                    <stop offset="100%" stopColor="#e8835a" />
                  </linearGradient>
                  <linearGradient id="slateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#64748b" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="12" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                {/* Background mesh */}
                <circle cx="120" cy="180" r="140" fill="#f1f5f9" opacity="0.6" />
                <circle cx="480" cy="420" r="160" fill="#f1f5f9" opacity="0.5" />
                <circle cx="300" cy="300" r="100" fill="#c15f3c" opacity="0.08" />
                {/* Connection lines */}
                <line x1="100" y1="100" x2="220" y2="200" stroke="#94a3b8" strokeWidth="2" />
                <line x1="100" y1="100" x2="200" y2="140" stroke="#94a3b8" strokeWidth="2" />
                <line x1="220" y1="200" x2="340" y2="160" stroke="#94a3b8" strokeWidth="2" />
                <line x1="200" y1="140" x2="320" y2="240" stroke="#94a3b8" strokeWidth="2" />
                <line x1="340" y1="160" x2="460" y2="220" stroke="#c15f3c" strokeWidth="3" />
                <line x1="320" y1="240" x2="440" y2="340" stroke="#c15f3c" strokeWidth="3" />
                <line x1="460" y1="220" x2="500" y2="380" stroke="#94a3b8" strokeWidth="2" />
                <line x1="440" y1="340" x2="520" y2="460" stroke="#94a3b8" strokeWidth="2" />
                <line x1="500" y1="380" x2="420" y2="480" stroke="#94a3b8" strokeWidth="2" />
                <line x1="520" y1="460" x2="380" y2="520" stroke="#c15f3c" strokeWidth="3" />
                <line x1="420" y1="480" x2="260" y2="440" stroke="#94a3b8" strokeWidth="2" />
                <line x1="380" y1="520" x2="140" y2="480" stroke="#94a3b8" strokeWidth="2" />
                <line x1="260" y1="440" x2="80" y2="340" stroke="#c15f3c" strokeWidth="3" />
                <line x1="140" y1="480" x2="60" y2="260" stroke="#94a3b8" strokeWidth="2" />
                <line x1="80" y1="340" x2="140" y2="220" stroke="#94a3b8" strokeWidth="2" />
                <line x1="60" y1="260" x2="100" y2="100" stroke="#94a3b8" strokeWidth="2" />
                {/* Nodes */}
                <circle cx="100" cy="100" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="220" cy="200" r="12" fill="#64748b" />
                <circle cx="200" cy="140" r="10" fill="#64748b" />
                <circle cx="340" cy="160" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="320" cy="240" r="12" fill="#64748b" />
                <circle cx="460" cy="220" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="440" cy="340" r="12" fill="#64748b" />
                <circle cx="500" cy="380" r="10" fill="#64748b" />
                <circle cx="520" cy="460" r="12" fill="#64748b" />
                <circle cx="420" cy="480" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="380" cy="520" r="10" fill="#64748b" />
                <circle cx="260" cy="440" r="12" fill="#64748b" />
                <circle cx="140" cy="480" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="60" cy="260" r="10" fill="#64748b" />
                <circle cx="140" cy="220" r="12" fill="#64748b" />
                {/* Central hub */}
                <circle cx="300" cy="300" r="18" fill="url(#brandGrad)" filter="url(#glow)" />
                <circle cx="300" cy="300" r="6" fill="#ffffff" />
              </svg>
              <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[11px] text-text-dim uppercase tracking-wider">
                Agent network · Company brain
              </p>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 2. What you get */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">What you get</span>
            <h2>Three deliverables from your AI-Native Org Audit.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Company Brain map',
                body: 'The knowledge AI agents would need about your business, and what is missing. Services, past work, processes, voice, pricing.',
              },
              {
                title: 'Agent workforce',
                body: '5-8 recommended agents with their jobs and review steps. Each one does a real job with the brain.',
              },
              {
                title: 'Start-here plan',
                body: 'The first agent to build and the minimum brain it needs. A clear sequence, not a 40-page deck.',
              },
            ].map((card) => (
              <div key={card.title} className="glass-panel p-7">
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How it works */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">How it works</span>
            <h2>Three steps. No call required.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { n: '01', title: 'Enter your domain', body: 'Paste your website URL. That is all we need to start.' },
              { n: '02', title: 'We read your public pages', body: 'We read what is already public and map the knowledge your agents would need.' },
              { n: '03', title: 'You receive your blueprint by email', body: 'A plan for your company brain and agent workforce, with a clear start-here recommendation.' },
            ].map((step) => (
              <div key={step.n} className="glass-panel p-7">
                <span className="process-num mb-4" aria-hidden="true">
                  {step.n}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why a company brain */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <div className="section-head">
            <span className="section-eyebrow">Why a company brain</span>
            <h2>Your knowledge is scattered. AI gives generic answers.</h2>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Your services, past work, processes, pricing, and voice live in decks, PDFs, and people's heads. So AI tools
            answer generically, agents cannot act, and every new hire relearns from scratch. Organize it once and agents
            can work from it.
          </p>
        </div>
      </section>

      {/* 5. What we build */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">What we build</span>
            <h2>AI-Native Org Foundation Build</h2>
            <p className="mt-4 text-lg text-muted-foreground">$2,500 one time · Delivered in 14 days</p>
            <p className="mt-2 text-[15px] text-muted-foreground">Your company brain plus your first production operator agent, wired directly into your existing tools, owned 100% by your team.</p>
          </div>
          <div className="mt-8 glass-panel p-8">
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                'Version-controlled Company Brain (Markdown repo) in your own GitHub, Notion, or Claude Code workspace',
                '1 Production Operator Agent (live and wired) with skill.md files and MCP/API connectors',
                'Human-in-the-loop approval gates with Slack/email review checkpoints',
                '5-Agent expansion roadmap with tool dependencies and build order',
                '90-minute team handoff and maintenance SOP',
                '100% owned infrastructure, zero monthly lock-in',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <span aria-hidden="true" style={{ color: 'var(--success)', marginTop: 2 }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-text-dim">
              Deploys inside your existing stack (GitHub/Markdown, Claude Code, Notion, or Slack). No proprietary lock-in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={CTAS.booking.url} className="glass-button glass-button--primary">
                Book a call
              </Link>
              <a href={ORG_BUILD_URL} target="_blank" rel="noopener noreferrer" className="glass-button">
                Buy the Org Build
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Start free */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Start free</span>
            <h2>Two free audits. Pick one.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="glass-panel p-7">
              <h3 className="text-lg font-semibold">AI-Native Org Audit</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                A plan for the company brain and agent workforce your business needs.
              </p>
              <Link href="/ai-native-org-audit" className="glass-button glass-button--primary mt-5 w-full sm:w-auto">
                Get my AI-Native Org Audit
              </Link>
            </div>
            <div className="glass-panel p-7">
              <h3 className="text-lg font-semibold">Agent-Ready Audit</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                See how AI assistants read your website and what to fix first.
              </p>
              <Link href="/audit" className="glass-button mt-5 w-full sm:w-auto">
                Run Agent-Ready Audit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <div className="section-head">
            <span className="section-eyebrow">FAQ</span>
            <h2>Questions, answered.</h2>
          </div>
          <div className="mt-8 space-y-3">
            {[
              { q: 'What do I get?', a: 'A plan for your company brain and agent workforce: the knowledge AI agents would need, 5-8 recommended agents with their jobs, and a clear start-here recommendation. Delivered by email.' },
              { q: 'Is it free?', a: 'Yes. The AI-Native Org Audit is free. We email you the results. No account needed.' },
              { q: 'What do you read from my site?', a: 'We read your public pages (such as homepage, services, about, pricing, case studies, blog, careers and team pages) and run a few public web searches about your company. We store role titles and counts, not personal details about individuals. We never access anything behind a login.' },
              { q: 'Do you guarantee results?', a: 'Delivered in 14 days with full team handoff, or we keep working until your first agent runs.' },
              { q: 'How long does the build take?', a: 'The AI-Native Org Build is delivered in about two weeks, including a training session and an update process.' },
            ].map((faq) => (
              <details key={faq.q} className="glass-faq-item">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                  <span className="font-semibold">{faq.q}</span>
                  <span aria-hidden="true" className="text-text-dim">+</span>
                </summary>
                <div className="px-5 pb-5 text-[14.5px] leading-relaxed text-muted-foreground">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer CTA with Whop link */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2>Ready to build your company brain?</h2>
          <p className="mt-4 text-muted-foreground">Start with a free AI-Native Org Audit. Or talk to us.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/ai-native-org-audit" className="glass-button glass-button--primary">
              Get my AI-Native Org Audit
            </Link>
            <Link href={CTAS.booking.url} className="glass-button">
              Book a call
            </Link>
          </div>
          <p className="mt-5 text-[13px]">
            <Link href="/ai-native-org-audit/sample" className="underline text-text-dim hover:text-foreground">
              See a sample blueprint
            </Link>
          </p>
          <p className="mt-6 text-[12.5px] text-text-dim">
            Prefer to build it yourself?{' '}
            <a href={WORKFORCE_KIT_URL} className="underline" target="_blank" rel="noopener noreferrer">
              Get the Agent Workforce Kit ($350)
            </a>
            .
          </p>
          <p className="mt-4 text-[12px] text-text-dim">
            Audits and blueprints are guidance, not guaranteed outcomes.
          </p>
        </div>
      </section>
    </main>
  )
}
