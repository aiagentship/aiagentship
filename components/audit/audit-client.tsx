'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AuditReport } from '@/lib/audit/types'
import { AuditResults } from '@/components/audit/results'
import { AUDIT_SECTION, CTAS } from '@/lib/offer'
import Link from 'next/link'

function AuditPageInner({ autoUrl }: { autoUrl?: string }) {
  const searchParams = useSearchParams()
  const [url, setUrl] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [state, setState] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [report, setReport] = useState<AuditReport | null>(null)
  const [error, setError] = useState('')
  const started = useRef(false)

  async function runAudit(target: string) {
    const normalized = /^https?:\/\//i.test(target) ? target : `https://${target}`
    setState('running')
    setError('')
    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: normalized, email: email.trim(), company_name: company.trim() }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'The audit could not run. Please try again.')
      setReport(body.report)
      setState('done')
      window.history.replaceState(null, '', body.shareUrl)
    } catch (err) {
      setState('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  useEffect(() => {
    const initial = searchParams.get('url')
    const auto = initial || autoUrl
    if (auto && !started.current) {
      started.current = true
      setUrl(auto)
      runAudit(auto)
    }
  }, [searchParams])

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">{AUDIT_SECTION.eyebrow}</span>
        <h1 className="mx-auto mt-3 max-w-3xl">{AUDIT_SECTION.h2}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{AUDIT_SECTION.body}</p>
      </header>

      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-2xl p-5 sm:p-8">
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (url.trim()) runAudit(url)
            }}
          >
            <label htmlFor="audit-url" className="block text-sm font-semibold">
              {AUDIT_SECTION.inputLabel}
            </label>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input
                id="audit-url"
                type="text"
                inputMode="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder={AUDIT_SECTION.placeholder}
                required
                className="glass-input min-w-0 px-4 py-3 text-[15px] w-full sm:col-span-2"
              />
              <input
                id="audit-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Work email for the full report"
                required
                className="glass-input min-w-0 px-4 py-3 text-[15px] w-full"
              />
              <input
                id="audit-company"
                type="text"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Firm name (optional)"
                className="glass-input min-w-0 px-4 py-3 text-[15px] w-full"
              />
              <button type="submit" disabled={state === 'running'} className="glass-button glass-button--primary whitespace-nowrap w-full sm:col-span-2">
                {state === 'running' ? 'Auditing…' : AUDIT_SECTION.button}
              </button>
            </div>
            <p className="mt-3 text-[13px] text-text-dim">We crawl your public pages, score them, and email the full report. {AUDIT_SECTION.microcopy}</p>
          </form>

          {state === 'running' && (
            <div className="mt-6" aria-live="polite">
              <div className="cat-bar">
                <span style={{ width: '65%' }} />
              </div>
              <p className="mt-3 text-[13.5px] text-text-dim">
                Crawling public pages, checking AI-crawler access, structured data, and agent readiness…
              </p>
            </div>
          )}
          {state === 'error' && (
            <p role="alert" className="mt-5 text-[14px]" style={{ color: 'var(--destructive)' }}>
              {error}
            </p>
          )}
        </div>
      </section>

      {report && state === 'done' && (
        <section className="!py-10">
          <AuditResults report={report} />
        </section>
      )}

      {state === 'done' && email && (
        <p className="mt-4 text-center text-[13px] text-text-dim">Full report requested for {email}.</p>
      )}

      {!report && state !== 'running' && (
        <section className="!py-10">
          <div className="glass-panel p-8">
            <h2 className="!text-2xl">What the audit checks</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: 'Discovery, 40%',
                  body: 'robots.txt, AI crawler access (GPTBot, ClaudeBot, Google-Extended, PerplexityBot), sitemaps, llms.txt, and whether pages work without JavaScript.',
                },
                {
                  title: 'Data Quality, 40%',
                  body: 'Titles, meta descriptions, canonical and OpenGraph tags, JSON-LD schema, heading hierarchy, image alt text, semantic landmarks, internal links, and content depth.',
                },
                {
                  title: 'Actionability, 20% (Advanced)',
                  body: 'Docs and API discoverability, MCP and WebMCP signals, SearchAction schema, conversion paths, and safe, permission-bounded agent actions.',
                },
              ].map((item) => (
                <div key={item.title} className="glass-inset p-5">
                  <h3 className="text-[15px] font-semibold">{item.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[12.5px] leading-relaxed text-text-dim">
              The score does not predict AI citations, rankings, traffic, leads, or revenue. Actionability is
              labeled Advanced because MCP/WebMCP adoption is still early.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={CTAS.website.url} className="glass-button">
                {CTAS.website.label}
              </Link>
              <Link href="/services" className="glass-button">
                See what a build includes
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export function AuditClient({ autoUrl }: { autoUrl?: string }) {
  return (
    <Suspense fallback={<div className="page-hero">Loading audit...</div>}>
      <AuditPageInner autoUrl={autoUrl} />
    </Suspense>
  )
}
