'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CTAS } from '@/lib/offer'

type Blueprint = {
  companySummary?: string
  publicDocumentsDetected?: string
  inferredInternalDocuments?: string
  recommendedPrimaryWorkflow?: {
    workflowName?: string
    pipelineSteps?: Array<{ stage: string; detail: string }>
  }
  whatAgentsCatch?: string[]
  estimatedImpact?: string
}

const TEAM_FOCUS = ['VC / PE / M&A Deal Team', 'Accounting / Tax / Audit', 'Consulting / Advisory', 'B2B Sales / Agency', 'Insurance / Legal / Logistics']
const INTERNAL_DOCS = ['Data Rooms / VDRs', 'Bank Statements & Invoices', 'Vendor / Client MSAs', 'RFPs & SOWs', 'Policy Quotes / Claims', 'Shipping / Customs Docs']
const BOTTLENECKS = ['Manual extraction & copy-pasting', 'Cross-checking financial discrepancies', 'Slow partner/legal approvals']

export function DocumentAuditWidget({ compact = false }: { compact?: boolean }) {
  const [url, setUrl] = useState('')
  const [email, setEmail] = useState('')
  const [teamFocus, setTeamFocus] = useState('')
  const [docs, setDocs] = useState<string[]>([])
  const [bottleneck, setBottleneck] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [domain, setDomain] = useState('')

  function toggleDoc(d: string) {
    setDocs((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) { setError('Enter your company website URL.'); return }
    setStatus('loading'); setError(''); setBlueprint(null)
    try {
      const res = await fetch('/api/document-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim(), teamFocus, internalDocs: docs, bottleneck }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Audit failed. Please try again.')
      setBlueprint(data.blueprint as Blueprint)
      setDomain(data.domain || '')
      setStatus('done')
      if (email.trim()) {
        fetch('/api/document-audit/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.trim(), url: url.trim(), blueprint: JSON.stringify(data.blueprint) }),
        }).catch(() => {})
      }
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Audit failed. Please try again.')
    }
  }

  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'

  return (
    <div className="glass-panel glass-strong p-6 md:p-8">
      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label htmlFor="da-url" className="block text-sm font-semibold">Website URL</label>
          <input id="da-url" type="text" inputMode="url" required value={url} onChange={(e) => setUrl(e.target.value)}
            placeholder="yourcompany.com" className={`${inputCls} mt-2`} />
        </div>

        <div>
          <p className="text-sm font-semibold">Team focus</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {TEAM_FOCUS.map((t) => (
              <button type="button" key={t} onClick={() => setTeamFocus(t)}
                className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${teamFocus === t ? 'glass-chip--accent' : 'hover:border-white/90'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Internal documents slowing you down</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {INTERNAL_DOCS.map((d) => (
              <button type="button" key={d} onClick={() => toggleDoc(d)}
                className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${docs.includes(d) ? 'glass-chip--accent' : 'hover:border-white/90'}`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Biggest bottleneck</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {BOTTLENECKS.map((b) => (
              <button type="button" key={b} onClick={() => setBottleneck(b)}
                className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${bottleneck === b ? 'glass-chip--accent' : 'hover:border-white/90'}`}>
                {b}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="da-email" className="block text-sm font-semibold">Work email (optional)</label>
          <input id="da-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com" className={`${inputCls} mt-2`} />
          <p className="mt-1 text-[12px] text-text-dim">We'll email you the blueprint if you leave your address.</p>
        </div>

        {status === 'error' && <p role="alert" className="text-[14px]" style={{ color: 'var(--destructive)' }}>{error}</p>}

        <button type="submit" disabled={status === 'loading'} className="glass-button glass-button--primary w-full sm:w-auto">
          {status === 'loading' ? 'Analyzing your document workflow…' : 'Run Document Workflow Audit'}
        </button>
        <p className="text-[12.5px] leading-relaxed text-text-dim">
          Free. No account required. We read your public pages and map your document bottlenecks in under 30 seconds.
        </p>
      </form>

      {status === 'done' && blueprint && (
        <div className="mt-8 space-y-6 border-t border-hairline pt-8">
          <div>
            <h3 className="text-lg font-semibold">Company summary</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{blueprint.companySummary}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="glass-panel p-5">
              <h4 className="text-sm font-semibold">Public documents detected</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{blueprint.publicDocumentsDetected}</p>
            </div>
            <div className="glass-panel p-5">
              <h4 className="text-sm font-semibold">Inferred internal documents</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{blueprint.inferredInternalDocuments}</p>
            </div>
          </div>

          {blueprint.recommendedPrimaryWorkflow && (
            <div>
              <h3 className="text-lg font-semibold">{blueprint.recommendedPrimaryWorkflow.workflowName}</h3>
              <ol className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {blueprint.recommendedPrimaryWorkflow.pipelineSteps?.map((s) => (
                  <li key={s.stage} className="glass-panel p-5">
                    <p className="text-[12px] font-semibold" style={{ color: 'var(--accent-ink)' }}>{s.stage}</p>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{s.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {blueprint.whatAgentsCatch && blueprint.whatAgentsCatch.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold">What agents catch that tired humans miss</h3>
              <ul className="mt-3 space-y-2">
                {blueprint.whatAgentsCatch.map((c, i) => (
                  <li key={i} className="deliverable">
                    <span className="deliverable-check" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    <span className="text-[14.5px] leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {blueprint.estimatedImpact && (
            <div className="glass-panel glass-strong p-6">
              <h4 className="text-base font-semibold">Estimated impact</h4>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{blueprint.estimatedImpact}</p>
            </div>
          )}

          <div className="glass-panel glass-strong p-6 text-center">
            <h3 className="text-lg font-semibold">Want this blueprint in your inbox?</h3>
            <p className="mt-2 text-[14px] text-muted-foreground">
              Enter your work email and we'll send the full blueprint plus a booking link.
            </p>
            <form onSubmit={async (e) => {
              e.preventDefault()
              const input = (e.currentTarget.elements.namedItem('lead-email') as HTMLInputElement)?.value?.trim()
              if (!input) return
              try {
                await fetch('/api/document-audit/lead', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ email: input, url, blueprint: JSON.stringify(blueprint) }),
                })
                setEmail(input)
              } catch { /* best effort */ }
            }} className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <input name="lead-email" type="email" required placeholder="you@company.com" className="glass-input px-4 py-2.5 text-[14px] sm:w-64" />
              <button type="submit" className="glass-button glass-button--primary">Send blueprint</button>
            </form>
          </div>

          <div className="glass-panel glass-strong p-6 text-center">
            <h3 className="text-lg font-semibold">Want to see this exact pipeline run on your real files?</h3>
            <p className="mt-2 text-[14.5px] text-muted-foreground">
              Send us 1 sample batch and get a verified deliverable in 48 hours.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/document-audit" className="glass-button glass-button--primary">Run Document Workflow Audit</Link>
              <Link href={CTAS.booking.url} className="glass-button">Book a call</Link>
            </div>
            <p className="mt-3 text-[12.5px] text-text-dim">
              Audits and blueprints are guidance, not guaranteed outcomes.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
