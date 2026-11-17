'use client'

// Landing form for the AI-Native Org Audit: domain + email + consent.
// Creates the run, then hands off to the flow page.

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { track } from '@vercel/analytics/react'
import { ORG_AUDIT_SECTION } from '@/lib/offer'

type Phase = 'idle' | 'submitting'

export function OrgAuditLanding({
  initialDomain = '',
  initialTeamSize,
  initialBottleneck,
  initialTools,
}: {
  initialDomain?: string
  initialTeamSize?: string
  initialBottleneck?: string
  initialTools?: string[]
} = {}) {
  const router = useRouter()
  const [phase, setPhase] = useState<Phase>('idle')
  const [domain, setDomain] = useState(initialDomain)
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [startedAt] = useState(() => Date.now())
  const [teamSize, setTeamSize] = useState<string | undefined>(initialTeamSize)
  const [bottleneck, setBottleneck] = useState<string | undefined>(initialBottleneck)
  const [tools, setTools] = useState<string[] | undefined>(initialTools)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (phase === 'submitting') return
    setError('')

    if (!domain.trim()) {
      setError('Enter your website URL, like yourcompany.com')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Enter a valid email address so we can send your blueprint.')
      return
    }
    if (!consent) {
      setError('Please confirm the privacy note before we start.')
      return
    }

    setPhase('submitting')
    try {
      const response = await fetch('/api/org-audit/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: domain.trim(),
          email: email.trim().toLowerCase(),
          consent: true,
          startedAt,
          ...(teamSize ? { team_size: teamSize } : {}),
          ...(bottleneck ? { primary_bottleneck: bottleneck } : {}),
          ...(tools?.length ? { tool_stack: tools } : {}),
        }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'We could not start the audit. Please try again.')
      track('org_audit_started', { location: 'org_audit_landing' })
      router.push(`/ai-native-org-audit/run?run=${encodeURIComponent(body.runId)}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setPhase('idle')
    }
  }

  const section = ORG_AUDIT_SECTION

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">{section.eyebrow}</span>
        <h1 className="mx-auto mt-3 max-w-3xl">{section.h2}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{section.body}</p>
        <p className="mx-auto mt-4 max-w-2xl text-[14px]">
          <a href="/ai-native-org-audit/sample" className="underline text-text-dim hover:text-foreground">
            See a sample blueprint
          </a>
        </p>
      </header>

      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-2xl p-5 sm:p-8">
          <form onSubmit={submit} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="org-domain" className="block text-sm font-semibold">
                  {section.inputLabel}
                </label>
                <input
                  id="org-domain"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  value={domain}
                  onChange={(event) => setDomain(event.target.value)}
                  placeholder={section.placeholder}
                  maxLength={400}
                  className="glass-input mt-3 w-full px-4 py-3 text-[15px]"
                />
              </div>
              <div>
                <label htmlFor="org-email" className="block text-sm font-semibold">
                  Your email address
                </label>
                <input
                  id="org-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@yourcompany.com"
                  maxLength={254}
                  className="glass-input mt-3 w-full px-4 py-3 text-[15px]"
                />
              </div>
            </div>

            <label htmlFor="org-consent" className="mt-5 flex items-start gap-3 text-[13.5px] leading-relaxed text-muted-foreground">
              <input
                id="org-consent"
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--brand,#2A8C82)]"
              />
              <span>
                I agree to the privacy note: we read your public pages (such as homepage, services, about, pricing,
                case studies, blog, careers and team pages) and run a few public web searches about your company.
                We store role titles and counts, not personal details about individuals. We never access anything
                behind a login. Nothing confidential should be entered, and the AI providers that process this audit
                handle the information entered. I can ask for deletion at any time.
              </span>
            </label>

            <button
              type="submit"
              disabled={phase === 'submitting'}
              className="glass-button glass-button--primary mt-5 w-full sm:w-auto"
            >
              {phase === 'submitting' ? 'Starting your audit…' : section.button}
            </button>

            <p className="mt-3 text-[13px] text-text-dim">{section.microcopy}</p>
            {error && (
              <p role="alert" className="mt-4 text-[14px]" style={{ color: 'var(--destructive)' }}>
                {error}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="!py-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: '1. We study your public footprint',
              body: 'Your site, your services, your proof and your hiring signals. Public pages only, capped and cached, with every fact carrying its source.',
            },
            {
              title: '2. You confirm and fill the gaps',
              body: 'You see exactly what we found, edit anything wrong, then answer a few short questions. Everything is optional.',
            },
            {
              title: '3. You get the blueprint',
              body: 'Readiness scores, a workflow map, your Company Brain map, a department map, a designed agent team with skills and tool suggestions, and a 14-day roadmap.',
            },
          ].map((step) => (
            <div key={step.title} className="glass-inset p-5">
              <h3 className="text-[15px] font-semibold">{step.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[12.5px] leading-relaxed text-text-dim">
          This audit is guidance based on public information and your answers. It does not guarantee outcomes.
        </p>
      </section>
    </>
  )
}
