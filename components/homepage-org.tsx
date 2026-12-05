import Link from 'next/link'
import { CTAS } from '@/lib/offer'
import { TrustBar } from '@/components/trust-bar'
import { CompanyHarnessAuditQuiz } from '@/components/company-harness-audit-quiz'
import { CompanyHarnessSections } from '@/components/company-harness-sections'

export function HomepageOrg() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero-section">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div className="hero-copy rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm md:p-10">
              <span className="layer-tag">
                <span className="layer-dot" />
                COMPANY HARNESS DEPLOYMENT · TURNING AI HABITS INTO OWNED SYSTEMS
              </span>

              <h1 className="hero-title mt-5 max-w-4xl">
                <span className="hero-title__line">Your Team Already Uses AI.</span>
                <span className="hero-title__line">We Deploy the Company Harness That Compounds.</span>
              </h1>

              <p className="hero-lede mt-5">
                Individual prompts in Claude, Codex, or Grok make people faster, but personal habits vanish when they close their laptop. In 7 days, we deploy a governed Company Harness inside your stack, unifying your Company Brain, Skills Packs, MCP tools, and Agent Computer so long-running agents run your operations 24/7 while your team only clicks Approve.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#harness-audit" className="glass-button glass-button--primary">
                  Take the 60s Company Harness Audit →
                </a>
                <Link href={CTAS.booking.url} className="glass-button">
                  Book 15-Min Scoping Call
                </Link>
              </div>

              <p className="hero-proof mt-6 text-[12.5px] text-text-dim">
                Deployed in 7 Days · Human-in-the-Loop One-Click Approval Gates · Owned Infrastructure · No Lock-In
              </p>
            </div>

            <div id="harness-audit" className="hero-visual-wrap scroll-mt-24">
              <CompanyHarnessAuditQuiz compact />
            </div>
          </div>
        </div>
      </section>

      <TrustBar />
      <CompanyHarnessSections />

      <section className="py-24 px-6 slack-watermark" id="how-it-works" aria-labelledby="how-it-works-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <span className="section-eyebrow">How it works</span>
          <h2 id="how-it-works-h" className="mt-3">Three steps. No call required.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['01', 'Enter your domain', 'Paste your website URL. We map your Company Brain sources and first high-value workflow.'],
              ['02', 'We read your public pages', 'We extract your frameworks, services, pricing, processes, and knowledge needs, then recommend an AI Strategy Analyst role.'],
              ['03', 'You receive your blueprint by email', 'A cited Company Harness and AI Strategy Analyst Blueprint with MCP tools, Skills Packs, evaluation rubric, cost estimate, and 7-day investment.'],
            ].map(([n, title, body]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="process-num mb-4" aria-hidden="true">{n}</span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6" id="faq" aria-labelledby="faq-h">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <span className="section-eyebrow">FAQ</span>
          <h2 id="faq-h" className="mt-3">Questions, answered.</h2>
          <div className="mt-8 space-y-3">
            {[
              ['What is Company Harness?', 'A company operating system for AI agents: owned Company Brain, role-specific Skills Packs, governed MCP tools, sandboxed execution, evaluation, audit logs, and human approval gates.'],
              ['What is an AI Strategy Analyst agent?', 'A role-specific agent that produces cited decision drafts, market intelligence, sales strategy, diligence, operations briefs, or expansion analysis with explicit evaluation criteria and approval controls.'],
              ['How are agents evaluated?', 'By job completion, numeric accuracy, citation quality, evidence completeness, calibration, rework, reviewer time, approval latency, escalation rate, and cost per completed task. Numbers in generated blueprints are estimates from your answers, not guarantees.'],
              ['Is it free?', 'The 60-Second Company Harness Audit is free. We email the result. No account needed. Deployment investment starts at $5,000 for the core 7-day harness; Private VPC and multi-department scope are quoted.'],
              ['What is Phase 2 ADP?', 'The specialized document-reconciliation module inside Company Harness. Add /adp or run the 60-second document workflow audit for PDF extraction, cross-document checks, bounding-box proof, and tie-outs.'],
            ].map(([q, a]) => (
              <details key={q} className="glass-faq-item">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4"><span className="font-semibold">{q}</span><span aria-hidden="true" className="text-text-dim">+</span></summary>
                <div className="px-5 pb-5 text-[14.5px] leading-relaxed text-muted-foreground">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
          <h2>Start with one high-value workflow. Scale to a company-wide knowledge workforce.</h2>
          <p className="mt-4 text-muted-foreground">One AI Strategy Analyst. One Company Harness. Owned infrastructure. No lock-in.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/harness-audit" className="glass-button glass-button--primary">Take the 60s Company Harness Audit →</Link>
            <Link href={CTAS.booking.url} className="glass-button">Book 15-Min Scoping Call</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
