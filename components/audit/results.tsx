'use client'

import { useEffect, useState } from 'react'
import { AuditReport, CheckResult } from '@/lib/audit/types'
import { CTAS } from '@/lib/offer'

const STATUS_LABEL: Record<CheckResult['status'], string> = {
  pass: 'Pass',
  warning: 'Warning',
  fail: 'Fail',
  'not-applicable': 'N/A',
}
const STATUS_CLASS: Record<CheckResult['status'], string> = {
  pass: 'status-pill--pass',
  warning: 'status-pill--warn',
  fail: 'status-pill--fail',
  'not-applicable': 'status-pill--na',
}

const storageKey = (domain: string) => `audit-unlocked:${domain}`

function ScoreRing({ score }: { score: number }) {
  const radius = 72
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  return (
    <div className="score-ring">
      <svg viewBox="0 0 168 168" aria-hidden="true">
        <circle className="ring-track" cx="84" cy="84" r={radius} />
        <circle
          className="ring-value"
          cx="84"
          cy="84"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="text-center">
        <div className="score-number">{score}</div>
        <div className="score-caption">out of 100</div>
      </div>
    </div>
  )
}

function CategoryBar({ label, value, note }: { label: string; value: number; note?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[14px] font-semibold">
          {label}
          {note ? <span className="ml-2 text-[11px] font-medium text-text-dim">{note}</span> : null}
        </p>
        <p className="text-[14px] font-semibold">{value}/100</p>
      </div>
      <div className="cat-bar mt-2">
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function CodeSnippet({ code }: { code: { language: string; label: string; snippet: string } }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] font-semibold tracking-wide text-text-dim">{code.label}</p>
        <button
          type="button"
          className="glass-chip hover:bg-white/50"
          onClick={() => {
            navigator.clipboard?.writeText(code.snippet)
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="code-snip mt-2">{code.snippet}</pre>
    </div>
  )
}

/**
 * Lead gate: name + email unlocks the full check-by-check report.
 * The server records the lead, tracks the event in Plunk, and emails the
 * full report + tips through Plunk (when PLUNK_SECRET_KEY is configured).
 */
function UnlockGate({ domain, onUnlocked }: { domain: string; onUnlocked: (emailSent: boolean, email: string) => void }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    const email = String(data.email ?? '')
    setStatus('sending')
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          website: data.website || domain,
          source: 'audit',
          domain,
          goal: '',
        }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'Could not save your request. Please try again.')
      onUnlocked(Boolean(body.emailSent), email)
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <section className="glass-panel glass-strong p-8 md:p-10" id="unlock-report">
      <span className="section-eyebrow">Full report</span>
      <h2 className="mt-3 !text-2xl">Unlock the full report and fix list.</h2>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        Your score and category breakdown above stay free. Add your name and email and we unlock everything
        below, plus email you a copy with tips for your site.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {[
          'Every check with pass/fail, why it matters, and copy-ready fix code',
          'The prioritized fix list, what to fix first, second, third',
          'Concrete tips for your site, emailed to your inbox',
          'A shareable report link you can send to your team',
        ].map((item) => (
          <li key={item} className="deliverable">
            <span className="deliverable-check" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-[14.5px]">{item}</span>
          </li>
        ))}
      </ul>
      <form onSubmit={onSubmit} className="mt-7 grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="unlock-name" className="block text-[13px] font-semibold">
            Name
          </label>
          <input
            id="unlock-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]"
            placeholder="Jordan Lee"
          />
        </div>
        <div>
          <label htmlFor="unlock-email" className="block text-[13px] font-semibold">
            Work email
          </label>
          <input
            id="unlock-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]"
            placeholder="you@company.com"
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="unlock-website" className="block text-[13px] font-semibold">
            Company website
          </label>
          <input
            id="unlock-website"
            name="website"
            type="text"
            defaultValue={domain}
            className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]"
          />
        </div>
        {status === 'error' && (
          <p role="alert" className="md:col-span-2 text-[13px]" style={{ color: 'var(--destructive)' }}>
            {error}
          </p>
        )}
        <div className="md:col-span-2">
          <button type="submit" disabled={status === 'sending'} className="glass-button glass-button--primary w-full">
            {status === 'sending' ? 'Unlocking…' : 'Unlock my full report'}
          </button>
          <p className="mt-3 text-[12px] text-text-dim">
            Free, no credit card. We use your details only to send the report and follow up on your audit, and
            we delete audit data on request.
          </p>
        </div>
      </form>
    </section>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div>
      <dt className="text-[12px] font-semibold uppercase tracking-wide text-text-dim">{label}</dt>
      <dd className="mt-1 break-words text-[14.5px]">{value}</dd>
    </div>
  )
}

export function AuditResults({ report }: { report: AuditReport }) {
  const groups: { key: CheckResult['category']; label: string }[] = [
    { key: 'discovery', label: 'Discovery, can AI crawlers and agents find the site?' },
    { key: 'data-quality', label: 'Data Quality, can AI systems understand the site?' },
    { key: 'actionability', label: 'Actionability, can an agent act on the site? (Advanced)' },
  ]

  const [unlocked, setUnlocked] = useState(false)
  const [unlockNote, setUnlockNote] = useState<{ emailSent: boolean; email: string } | null>(null)

  useEffect(() => {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('unlocked') === '1'
      const fromSession = sessionStorage.getItem(storageKey(report.domain)) === '1'
      if (fromUrl || fromSession) setUnlocked(true)
    } catch {
      // Storage unavailable, the gate simply stays closed until submitted.
    }
  }, [report.domain])

  const handleUnlocked = (emailSent: boolean, email: string) => {
    try {
      sessionStorage.setItem(storageKey(report.domain), '1')
    } catch {
      // Ignore storage failures; the in-memory state still unlocks this view.
    }
    setUnlockNote({ emailSent, email })
    setUnlocked(true)
  }

  const topPriorities = report.fixList.slice(0, 3)

  return (
    <div className="space-y-10">
      {/* 1. Overall score */}
      <section className="glass-panel glass-strong p-8 md:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <ScoreRing score={report.score} />
          <div>
            <h2 className="!text-3xl">AI-Readiness Score: {report.score}/100</h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              This score measures how clearly your site communicates to humans, AI assistants, developers, and
              agents across Discovery, Data Quality, and Actionability. It does not predict AI citations,
              rankings, traffic, leads, or revenue.
            </p>
            <p className="mt-3 text-[13px] text-text-dim">
              Audited {new Date(report.createdAt).toLocaleDateString()} · {report.pagesCrawled.length} page
              {report.pagesCrawled.length === 1 ? '' : 's'} crawled · {report.domain}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="glass-button" onClick={() => window.print()}>
                Export PDF (print)
              </button>
              <a className="glass-button" href={`/audit/${report.domain}`}>
                Copy shareable link
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category breakdown */}
      <section className="glass-panel p-8">
        <h2 className="!text-2xl">Category breakdown</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <CategoryBar label="Discovery" value={report.categories.discovery} note="weight 40%" />
          <CategoryBar label="Data Quality" value={report.categories['data-quality']} note="weight 40%" />
          <CategoryBar label="Actionability" value={report.categories.actionability} note="weight 20% · Advanced" />
        </div>
      </section>

      {report.infrastructure && (
        <section className="glass-panel p-8">
          <h2 className="!text-2xl">What we found behind your site</h2>
          <p className="mt-2 text-[15px] text-muted-foreground">
            Infrastructure fingerprint from public signals: where the site is served from and what it runs on.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoRow label="Hosting / CDN" value={report.infrastructure.hosting.join(', ')} />
            <InfoRow label="DNS provider" value={report.infrastructure.dns_provider ?? ''} />
            <InfoRow label="Nameservers" value={report.infrastructure.nameservers.join(', ')} />
            <InfoRow label="IP addresses" value={report.infrastructure.ip_addresses.join(', ')} />
            <InfoRow label="TLS certificate" value={report.infrastructure.tls_issuer ?? ''} />
            <InfoRow label="Server" value={report.infrastructure.server ?? ''} />
            <InfoRow label="Powered by" value={report.infrastructure.powered_by ?? ''} />
            <InfoRow label="Detected tech" value={report.infrastructure.detected_tech.join(', ')} />
            <InfoRow label="Analytics" value={report.infrastructure.analytics.join(', ')} />
          </dl>
        </section>
      )}

      {!unlocked && (
        <>
          {/* 3. Teaser: top priorities, titles only */}
          <section className="glass-panel p-8">
            <h2 className="!text-2xl">Your top priorities</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">
              The three fixes with the highest impact on AI discovery and comprehension. The full list, with
              details and copy-ready code, unlocks below.
            </p>
            <div className="mt-6 space-y-3">
              {topPriorities.map((item, index) => (
                <div key={index} className="deliverable">
                  <span className="process-num !h-8 !w-8 !rounded-lg text-[12px]" aria-hidden="true">
                    P{item.priority}
                  </span>
                  <p className="text-[15px] font-semibold">{item.title}</p>
                </div>
              ))}
              {topPriorities.length === 0 && (
                <p className="text-[15px] text-muted-foreground">
                  No failing or warning checks, open the full report to review every check that passed.
                </p>
              )}
            </div>
          </section>

          {/* 4. Name + email gate */}
          <UnlockGate domain={report.domain} onUnlocked={handleUnlocked} />

          <p className="text-[12.5px] text-text-dim">
            The score, category breakdown, and top priorities above are free and public. Want this audit deleted?
            Email us with the domain and we remove stored audit data, or call{' '}
            <code style={{ fontFamily: 'var(--font-geist-mono)' }}>DELETE /api/audit/{report.domain}</code>.
          </p>
        </>
      )}

      {unlocked && (
        <>
          {unlockNote && (
            <section
              className="rounded-2xl p-5"
              style={{ background: 'rgba(53,101,75,.10)', border: '1px solid rgba(53,101,75,.18)' }}
              role="status"
            >
              <p className="text-[15px] font-semibold" style={{ color: '#2c5741' }}>
                Full report unlocked.
              </p>
              <p className="mt-1 text-[14px] text-muted-foreground">
                {unlockNote.emailSent
                  ? `A copy with fixes and tips is on its way to ${unlockNote.email}.`
                  : 'Your report is below, bookmark or share this page link to open it again anytime.'}
              </p>
            </section>
          )}

          {/* 3-4. Checks with status + explanations */}
          {groups.map((group) => (
            <section key={group.key} className="glass-panel p-8">
              <h2 className="!text-2xl">{group.label}</h2>
              <div className="mt-6 space-y-4">
                {report.checks
                  .filter((item) => item.category === group.key)
                  .map((item) => (
                    <details key={item.id} className="rounded-2xl" style={{ background: 'rgba(255,253,248,.35)', border: '1px solid var(--hairline)' }}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                        <span className="text-[15px] font-semibold">{item.title}</span>
                        <span className={`status-pill ${STATUS_CLASS[item.status]}`}>{STATUS_LABEL[item.status]}</span>
                      </summary>
                      <div className="px-5 pb-5">
                        <p className="text-[14.5px] leading-relaxed text-muted-foreground">{item.explanation}</p>
                        {/* 5. Business impact */}
                        <p className="mt-3 rounded-xl p-3 text-[13.5px] leading-relaxed" style={{ background: 'rgba(232,163,23,.12)', color: '#6B4A1A' }}>
                          <strong>Why it matters:</strong> {item.businessImpact}
                        </p>
                        {item.fix && (
                          <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                            <strong>Fix:</strong> {item.fix}
                          </p>
                        )}
                        {item.code && <CodeSnippet code={item.code} />}
                        {item.evidence && (
                          <p className="mt-3 text-[12px] text-text-dim">
                            Evidence: <span style={{ fontFamily: 'var(--font-geist-mono)' }}>{item.evidence}</span>
                          </p>
                        )}
                      </div>
                    </details>
                  ))}
              </div>
            </section>
          ))}

          {/* 6. Prioritized fix list */}
          <section className="glass-panel p-8">
            <h2 className="!text-2xl">Prioritized fix list</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">
              Start at the top. Priority 1 items block AI discovery or comprehension; priority 3 items refine it.
            </p>
            <div className="mt-6 space-y-3">
              {report.fixList.map((item, index) => (
                <div key={index} className="deliverable">
                  <span className="process-num !h-8 !w-8 !rounded-lg text-[12px]" aria-hidden="true">
                    P{item.priority}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold">{item.title}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              ))}
              {report.fixList.length === 0 && (
                <p className="text-[15px] text-muted-foreground">No failing or warning checks, strong foundation.</p>
              )}
            </div>
          </section>

          {/* 7. CTA panels */}
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="glass-panel glass-strong p-8">
              <h2 className="!text-2xl">Want this fixed for you?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                The AI-Native Website designs, writes, and builds the fix: the agent interface for AI
                assistants and agents, plus premium design for human buyers. Scopes are quoted in writing, and pricing is on the Pricing page.
              </p>
              <a href="/services#ai-native-website" className="glass-button glass-button--primary mt-6 w-full">
                Explore AI-Native Websites
              </a>
              <p className="mt-4 text-[12px] text-text-dim">
                We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.
              </p>
            </div>
            <div className="glass-panel p-8">
              <h2 className="!text-2xl">Talk through your results</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Bring your score to a free 15-minute AI-Native Website call. We review the fix list together, tell
                you what is worth doing in-house, and scope the rest, with pricing in writing.
              </p>
              <a href={CTAS.website.url} className="glass-button mt-6 w-full">
                {CTAS.website.label}
              </a>
              <p className="mt-4 text-[12px] text-text-dim">No obligation. 15-minute website call.</p>
            </div>
          </section>

          {/* Data deletion */}
          <p className="text-[12.5px] text-text-dim">
            Want this audit deleted? Email us with the domain and we remove stored audit data, or call{' '}
            <code style={{ fontFamily: 'var(--font-geist-mono)' }}>DELETE /api/audit/{report.domain}</code>.
          </p>
        </>
      )}
    </div>
  )
}
