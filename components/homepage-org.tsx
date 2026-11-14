import Link from 'next/link'
import { BRAND, CTAS, WORKFORCE_KIT_URL, ORG_AUDIT_SECTION, ORG_BUILD_URL } from '@/lib/offer'

export function HomepageOrg() {
  return (
    <main id="main-content" tabIndex={-1}>
      {/* 1. Hero */}
      <section className="hero-section">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div className="hero-copy">
              <span className="layer-tag">
                <span className="layer-dot" />
                {BRAND.heroEyebrow}
              </span>

              <h1 className="hero-title mt-5">
                <span className="hero-title__line">Turn your scattered</span>
                <span className="hero-title__line">company knowledge into</span>
                <span className="hero-title__line">a working AI agent team.</span>
              </h1>

              <p className="hero-lede mt-5">{BRAND.subheadline}</p>
              <p className="hero-example mt-4">
                Example: turn 4 hours of manual RFP/proposal prep into a 10-minute agent workflow trained on your past
                case studies.
              </p>

              <p className="mt-5 text-[13.5px]">
                <Link href="/ai-native-org-audit/sample" className="hero-text-link">
                  See a sample blueprint
                </Link>
              </p>

              <div className="glass-panel glass-inset hero-form mt-7">
                <form action="/ai-native-org-audit/calibrate" method="get" className="hero-form__row">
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
                    className="glass-input hero-form__input"
                  />
                  <button
                    type="submit"
                    data-cta="primary"
                    className="glass-button glass-button--primary hero-form__submit"
                  >
                    {ORG_AUDIT_SECTION.button}
                  </button>
                </form>
                <p className="hero-form__micro">{ORG_AUDIT_SECTION.heroMicrocopy}</p>
              </div>

              <p className="hero-proof mt-6">{BRAND.proofLine}</p>
            </div>

            <div className="hero-visual-wrap">
              <CompanyBrainVisual />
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

type BrainNode = { x: number; y: number; r: number; label: string; primary?: boolean }

const BRAIN_NODES: BrainNode[] = [
  { x: 168, y: 128, r: 16, label: 'Services', primary: true },
  { x: 312, y: 96, r: 13, label: 'Past work' },
  { x: 438, y: 132, r: 14, label: 'Processes', primary: true },
  { x: 548, y: 210, r: 12, label: 'Voice' },
  { x: 560, y: 330, r: 14, label: 'Pricing', primary: true },
  { x: 470, y: 418, r: 13, label: 'Ops' },
  { x: 300, y: 440, r: 12, label: 'Proof' },
  { x: 160, y: 360, r: 14, label: 'Team', primary: true },
  { x: 120, y: 230, r: 11, label: 'Data' },
]

const BRAIN_EDGES: Array<{ a: number; b: number; accent?: boolean }> = [
  { a: 0, b: 1 }, { a: 1, b: 2, accent: true }, { a: 2, b: 3 }, { a: 3, b: 4, accent: true },
  { a: 4, b: 5 }, { a: 5, b: 6, accent: true }, { a: 6, b: 7 }, { a: 7, b: 8 }, { a: 8, b: 0, accent: true },
  { a: 0, b: 4, accent: true }, { a: 2, b: 6, accent: true }, { a: 1, b: 5 }, { a: 3, b: 7 }, { a: 8, b: 5 },
  { a: -1, b: 0, accent: true }, { a: -1, b: 2, accent: true }, { a: -1, b: 4, accent: true },
  { a: -1, b: 6, accent: true }, { a: -1, b: 8 },
]

function CompanyBrainVisual() {
  const hub = { x: 340, y: 270 }
  const point = (index: number): { x: number; y: number } =>
    index === -1 ? hub : BRAIN_NODES[index]

  return (
    <div className="hero-visual">
      <div className="glass-panel glass-strong glass-interactive hero-visual__panel">
        <div className="hero-visual__chrome">
          <span className="layer-tag">
            <span className="layer-dot" />
            Company brain
          </span>
          <span className="hero-visual__meta">Agent network · Live blueprint</span>
        </div>

        <div className="hero-visual__stage">
          <svg
            viewBox="0 0 680 520"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Company brain connected to service, process, pricing and agent knowledge nodes"
            className="hero-visual__svg"
          >
            <defs>
              <linearGradient id="brainHub" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c15f3c" />
                <stop offset="100%" stopColor="#e0a682" />
              </linearGradient>
              <radialGradient id="brainWash" cx="50%" cy="48%" r="55%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#f7f1e8" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#efe6da" stopOpacity="0.35" />
              </radialGradient>
              <filter id="brainGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <filter id="brainSoft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="18" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <rect width="680" height="520" fill="url(#brainWash)" />
            <circle cx="120" cy="90" r="150" fill="#e8dccf" opacity="0.35" />
            <circle cx="560" cy="430" r="170" fill="#f0d5c4" opacity="0.28" />
            <circle cx={hub.x} cy={hub.y} r="150" fill="#c15f3c" opacity="0.05" />

            <circle
              cx={hub.x}
              cy={hub.y}
              r="175"
              fill="none"
              stroke="rgba(92,68,49,.12)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
            <circle
              cx={hub.x}
              cy={hub.y}
              r="118"
              fill="none"
              stroke="rgba(193,95,60,.14)"
              strokeWidth="1"
            />

            {BRAIN_EDGES.map((edge, i) => {
              const from = point(edge.a)
              const to = point(edge.b)
              return (
                <line
                  key={`e-${i}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={edge.accent ? 'rgba(193,95,60,.72)' : 'rgba(92,68,49,.28)'}
                  strokeWidth={edge.accent ? 2.4 : 1.4}
                  strokeLinecap="round"
                />
              )
            })}

            {BRAIN_NODES.map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r + 6}
                  fill={node.primary ? 'rgba(193,95,60,.12)' : 'rgba(255,253,248,.7)'}
                  stroke={node.primary ? 'rgba(193,95,60,.28)' : 'rgba(255,255,255,.9)'}
                  strokeWidth="1"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={node.primary ? 'url(#brainHub)' : '#b1ada1'}
                  filter={node.primary ? 'url(#brainGlow)' : undefined}
                />
                <circle
                  cx={node.x - node.r * 0.25}
                  cy={node.y - node.r * 0.3}
                  r={node.r * 0.28}
                  fill="#fff"
                  opacity="0.35"
                />
                <text
                  x={node.x}
                  y={node.y + node.r + 18}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#565149"
                >
                  {node.label}
                </text>
              </g>
            ))}

            <circle cx={hub.x} cy={hub.y} r="54" fill="rgba(193,95,60,.14)" filter="url(#brainSoft)" />
            <circle cx={hub.x} cy={hub.y} r="40" fill="url(#brainHub)" filter="url(#brainGlow)" />
            <circle cx={hub.x - 10} cy={hub.y - 12} r="12" fill="#fff" opacity="0.28" />
            <circle cx={hub.x} cy={hub.y} r="14" fill="#fffdf8" opacity="0.92" />
            <text
              x={hub.x}
              y={hub.y + 68}
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="#492419"
              letterSpacing="0.04em"
            >
              COMPANY BRAIN
            </text>
          </svg>
        </div>

        <div className="hero-visual__footer" aria-hidden="true">
          <span className="glass-chip">Services</span>
          <span className="glass-chip">Past work</span>
          <span className="glass-chip">Processes</span>
          <span className="glass-chip">Pricing</span>
          <span className="glass-chip glass-chip--accent">Agents ready</span>
        </div>
      </div>
    </div>
  )
}
