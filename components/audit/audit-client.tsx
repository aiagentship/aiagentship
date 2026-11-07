'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AuditReport } from '@/lib/audit/types'
import { AuditResults } from '@/components/audit/results'
import { AUDIT_SECTION, ORG_AUDIT_SECTION, CTAS } from '@/lib/offer'
import Link from 'next/link'

type AuditSectionType = { eyebrow: string; h2: string; body: string; inputLabel: string; placeholder: string; button: string; heroMicrocopy?: string; microcopy: string }
function AuditPageInner({ autoUrl, section = AUDIT_SECTION, apiUrl = '/api/audit' }: { autoUrl?: string; section?: AuditSectionType; apiUrl?: string }) {
  const searchParams = useSearchParams()
  const [url, setUrl] = useState('')
  const [state, setState] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [report, setReport] = useState<AuditReport | null>(null)
  const [error, setError] = useState('')
  const started = useRef(false)

  async function runAudit(target: string) {
    const normalized = /^https?:\/\//i.test(target) ? target : `https://${target}`
    setState('running')
    setError('')
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: normalized }),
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
        <span className="section-eyebrow">{section.eyebrow}</span>
        <h1 className="mx-auto mt-3 max-w-3xl">{section.h2}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{section.body}</p>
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
              {section.inputLabel}
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                id="audit-url"
                type="text"
                inputMode="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder={section.placeholder}
                required
                className="glass-input min-w-0 flex-1 px-4 py-3 text-[15px] w-full"
              />
              <button type="submit" disabled={state === 'running'} className="glass-button glass-button--primary whitespace-nowrap w-full sm:w-auto">
                {state === 'running' ? 'Auditing…' : section.button}
              </button>
            </div>
            <p className="mt-3 text-[13px] text-text-dim">{section.microcopy}</p>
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
              <Link href={CTAS.booking.url} className="glass-button">
                {CTAS.booking.label}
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

export function AuditClient({ autoUrl, section, apiUrl }: { autoUrl?: string; section?: AuditSectionType; apiUrl?: string }) {
  return (
    <Suspense fallback={<div className="page-hero">Loading audit...</div>}>
      <AuditPageInner autoUrl={autoUrl} section={section} apiUrl={apiUrl} />
    </Suspense>
  )
}
