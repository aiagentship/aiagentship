'use client'

import { useState } from 'react'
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

function LeadCapture({ domain }: { domain: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, website: data.website || domain, goal: `Full audit report for ${domain}` }),
      })
      if (!response.ok) throw new Error('Could not save your request. Please try again.')
      setStatus('sent')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-2xl p-5" style={{ background: 'rgba(53,101,75,.10)', border: '1px solid rgba(53,101,75,.18)' }}>
        <p className="text-[15px] font-semibold" style={{ color: '#2c5741' }}>
          Request received.
        </p>
        <p className="mt-1 text-[14px] text-muted-foreground">
          We&apos;ll email the full report and prioritized fix list to your inbox.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="glass-panel p-6">
      <h3 className="text-lg font-semibold">Email me the full report and prioritized fix list.</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="report-email" className="block text-[13px] font-semibold">
            Work email
          </label>
          <input id="report-email" name="email" type="email" required className="glass-input mt-1.5 w-full px-4 py-2.5 text-[15px]" />
        </div>
        <div>
          <label htmlFor="report-website" className="block text-[13px] font-semibold">
            Company website
          </label>
          <input id="report-website" name="website" defaultValue={domain} className="glass-input mt-1.5 w-full px-4 py-2.5 text-[15px]" />
        </div>
      </div>
      <div className="mt-3">
        <label htmlFor="report-goal" className="block text-[13px] font-semibold">
          What are you trying to improve? <span className="font-normal text-text-dim">(optional)</span>
        </label>
        <input id="report-goal" name="goal" className="glass-input mt-1.5 w-full px-4 py-2.5 text-[15px]" />
      </div>
      {status === 'error' && (
        <p role="alert" className="mt-2 text-[13px]" style={{ color: 'var(--destructive)' }}>
          {error}
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="glass-button glass-button--primary mt-4 w-full">
        {status === 'sending' ? 'Sending…' : 'Email me the full report'}
      </button>
      <p className="mt-3 text-[12px] text-text-dim">
        Optional — the score and every check above stay free and public. We store only what the report needs and
        delete audit data on request.
      </p>
    </form>
  )
}

export function AuditResults({ report }: { report: AuditReport }) {
  const groups: { key: CheckResult['category']; label: string }[] = [
    { key: 'discovery', label: 'Discovery — can AI crawlers and agents find the site?' },
    { key: 'data-quality', label: 'Data Quality — can AI systems understand the site?' },
    { key: 'actionability', label: 'Actionability — can an agent act on the site? (Advanced)' },
  ]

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

      {/* 3–4. Checks with status + explanations */}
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
                    <p className="mt-3 rounded-xl p-3 text-[13.5px] leading-relaxed" style={{ background: 'rgba(193,95,60,.07)', color: '#6b4a1a' }}>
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
            <p className="text-[15px] text-muted-foreground">No failing or warning checks — strong foundation.</p>
          )}
        </div>
      </section>

      {/* 7. CTA + lead capture */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel glass-strong p-8">
          <h2 className="!text-2xl">Want this fixed for you?</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            The Agent-Ready Website Build designs, writes, and builds the fix: premium design for human buyers,
            structured context for AI assistants, and optional tool access for agents.
          </p>
          <a href={CTAS.sprint.url} className="glass-button glass-button--primary mt-6 w-full">
            {CTAS.sprint.label}
          </a>
          <p className="mt-4 text-[12px] text-text-dim">
            We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.
          </p>
        </div>
        <LeadCapture domain={report.domain} />
      </section>

      {/* Data deletion */}
      <p className="text-[12.5px] text-text-dim">
        Want this audit deleted? Email us with the domain and we remove stored audit data, or call{' '}
        <code style={{ fontFamily: 'var(--font-geist-mono)' }}>DELETE /api/audit/{report.domain}</code>.
      </p>
    </div>
  )
}
