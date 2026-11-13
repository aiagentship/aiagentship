import Link from 'next/link'
import { BRAND, CTAS, WORKFORCE_KIT_URL, ORG_AUDIT_SECTION, ORG_BUILD_URL } from '@/lib/offer'
import { JotformAgent } from '@/components/jotform-agent'

export function HomepageOrg() {
  return (
    <main id="main-content" tabIndex={-1}>
      {/* 1. Hero */}
      <section className="hero-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="max-w-5xl">
            <span className="layer-tag">
              <span className="layer-dot" />
              AI-Native Organizations
            </span>
            <h1 className="hero-title mt-8 leading-tight">
              <span className="block text-[48px] lg:text-[60px] font-bold tracking-tight">Turn your scattered</span>
              <span className="block text-[48px] lg:text-[60px] font-bold tracking-tight">company knowledge into</span>
              <span className="block text-[48px] lg:text-[60px] font-bold tracking-tight">a working AI agent team.</span>
            </h1>
            <p className="mt-10 max-w-[560px] text-lg text-muted-foreground leading-relaxed">{BRAND.subheadline}</p>
            <p className="mt-6 max-w-[560px] text-[14px] leading-relaxed text-text-dim">
              Example: turn 4 hours of manual RFP/proposal prep into a 10-minute agent workflow trained on your past case studies.
            </p>

            <p className="mt-8 text-[13px]">
              <Link href="/ai-native-org-audit/sample" className="underline text-text-dim hover:text-foreground">
                See a sample blueprint
              </Link>
            </p>

            <div className="glass-panel glass-inset mt-12 max-w-[560px] p-6 sm:p-8">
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
                <button type="submit" className="glass-button glass-button--primary whitespace-nowrap px-6 py-3 text-sm sm:text-base">
                  {ORG_AUDIT_SECTION.button}
                </button>
              </form>
              <p className="mt-3 text-[13px] text-text-dim">{ORG_AUDIT_SECTION.heroMicrocopy}</p>
            </div>

            <p className="mt-12 max-w-[560px] text-[13.5px] leading-relaxed text-text-dim">{BRAND.proofLine}</p>
          </div>
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-80 h-80 lg:w-[640px] lg:h-[520px] max-w-full max-h-[600px]">
              <svg
                className="w-full h-full drop-shadow-2xl"
                viewBox="0 0 800 600"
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
                  <radialGradient id="meshGrad" cx="50%" cy="50%" r="70%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#f8fafc" />
                  </radialGradient>
                  <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="16" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="30" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Background mesh */}
                <rect width="800" height="600" fill="url(#meshGrad)" />
                <circle cx="100" cy="100" r="220" fill="#f1f5f9" opacity="0.35" />
                <circle cx="700" cy="520" r="280" fill="#f1f5f9" opacity="0.3" />
                <circle cx="400" cy="300" r="180" fill="#c15f3c" opacity="0.06" />

                {/* Subtle connection lines */}
                <line x1="120" y1="140" x2="280" y2="220" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="120" y1="140" x2="200" y2="180" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="280" y1="220" x2="420" y2="180" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="200" y1="180" x2="380" y2="260" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="420" y1="180" x2="560" y2="220" stroke="#c15f3c" strokeWidth="3" opacity="0.9" />
                <line x1="380" y1="260" x2="520" y2="340" stroke="#c15f3c" strokeWidth="3" opacity="0.9" />
                <line x1="560" y1="220" x2="620" y2="380" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="520" y1="340" x2="640" y2="460" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="620" y1="380" x2="540" y2="480" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="640" y1="460" x2="500" y2="520" stroke="#c15f3c" strokeWidth="3" opacity="0.9" />
                <line x1="540" y1="480" x2="420" y2="440" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="500" y1="520" x2="380" y2="540" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="420" y1="440" x2="300" y2="420" stroke="#c15f3c" strokeWidth="3" opacity="0.9" />
                <line x1="380" y1="540" x2="240" y2="500" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="300" y1="420" x2="160" y2="460" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="240" y1="500" x2="100" y2="440" stroke="#c15f3c" strokeWidth="3" opacity="0.9" />
                <line x1="160" y1="460" x2="80" y2="300" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="100" y1="440" x2="140" y2="280" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />
                <line x1="80" y1="300" x2="120" y2="140" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.5" />

                {/* Central hub connections */}
                <line x1="400" y1="300" x2="280" y2="220" stroke="#94a3b8" strokeWidth="1.5" opacity="0.3" />
                <line x1="400" y1="300" x2="420" y2="180" stroke="#94a3b8" strokeWidth="1.5" opacity="0.3" />
                <line x1="400" y1="300" x2="520" y2="340" stroke="#94a3b8" strokeWidth="1.5" opacity="0.3" />
                <line x1="400" y1="300" x2="420" y2="440" stroke="#94a3b8" strokeWidth="1.5" opacity="0.3" />
                <line x1="400" y1="300" x2="240" y2="500" stroke="#94a3b8" strokeWidth="1.5" opacity="0.3" />
                <line x1="400" y1="300" x2="140" y2="280" stroke="#94a3b8" strokeWidth="1.5" opacity="0.3" />

                {/* Outer ring nodes - brand accent */}
                <circle cx="120" cy="140" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="280" cy="220" r="11" fill="#64748b" />
                <circle cx="200" cy="180" r="9" fill="#64748b" />
                <circle cx="420" cy="180" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="380" cy="260" r="11" fill="#64748b" />
                <circle cx="560" cy="220" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="520" cy="340" r="11" fill="#64748b" />
                <circle cx="620" cy="380" r="9" fill="#64748b" />
                <circle cx="640" cy="460" r="11" fill="#64748b" />
                <circle cx="540" cy="480" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="420" cy="440" r="11" fill="#64748b" />
                <circle cx="380" cy="540" r="9" fill="#64748b" />
                <circle cx="300" cy="420" r="11" fill="#64748b" />
                <circle cx="240" cy="500" r="14" fill="#c15f3c" filter="url(#glow)" />
                <circle cx="160" cy="460" r="9" fill="#64748b" />
                <circle cx="100" cy="440" r="11" fill="#64748b" />
                <circle cx="140" cy="280" r="11" fill="#64748b" />
                <circle cx="80" cy="300" r="9" fill="#64748b" />

                {/* Central hub */}
                <circle cx="400" cy="300" r="26" fill="url(#brandGrad)" filter="url(#glow)" />
                <circle cx="400" cy="300" r="10" fill="#ffffff" filter="url(#softGlow)" />
              </svg>
              <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[11px] text-text-dim uppercase tracking-wider">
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
