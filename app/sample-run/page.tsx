'use client'

'use client'

import { useState, useRef } from 'react'
import { upload } from '@vercel/blob/client'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/final-cta-footer'

type Item = { field: string; value: string; category: string; pageNumber: number; verbatimQuote: string }
type RedFlag = { severity: string; title: string; explanation: string; pageNumber: number }
type Result = {
  fileName: string
  documentType: string
  detectedIndustry: string
  keyEntities: string[]
  auditFocusRules: string[]
  items: Item[]
  redFlags: RedFlag[]
  executiveSummaryMarkdown: string
  csv: string
  markdown: string
  pageCount: number
  confidence: number
}

const SAMPLE_PDF_URL = 'https://pdfobject.com/pdf/sample.pdf'

export default function SampleRunPage() {
  const [file, setFile] = useState<File | null>(null)
  const [focus, setFocus] = useState('')
  const [domain, setDomain] = useState('')
  const [status, setStatus] = useState<'idle' | 'uploading' | 'parsing' | 'classifying' | 'extracting' | 'auditing' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [email, setEmail] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const stageLabel: Record<string, string> = {
    uploading: 'Uploading PDF…',
    parsing: 'Vision & Layout Parsing (DocsRouter)',
    classifying: 'Document Classifier & Schema Agent (Groq)',
    extracting: 'Structured Entity & Table Extractor (Groq)',
    auditing: 'Internal Auditor & Red-Flag Agent (Groq)',
  }

  async function runPipeline(fileUrl: string, fileName: string) {
    setStatus('parsing')
    const res = await fetch('/api/sample-run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileUrl, fileName, userFocus: focus }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'Audit failed.')
    return data as Result
  }

  async function handleFile(f: File) {
    if (f.type !== 'application/pdf') { setError('Please upload a PDF file.'); return }
    if (f.size > 15 * 1024 * 1024) { setError('PDF must be 15MB or smaller.'); return }
    setFile(f); setError(''); setResult(null); setUnlocked(false)
    setStatus('uploading')
    try {
      const blob = await upload(f.name, f, { access: 'public', handleUploadUrl: '/api/sample-run/upload' })
      const r = await runPipeline(blob.url, f.name)
      setResult(r); setStatus('done')
    } catch (e) {
      setStatus('error'); setError(e instanceof Error ? e.message : 'Audit failed.')
    }
  }

  async function handleSample() {
    setError(''); setResult(null); setUnlocked(false)
    setStatus('uploading')
    try {
      const r = await runPipeline(SAMPLE_PDF_URL, 'sample-deal.pdf')
      setResult(r); setStatus('done')
    } catch (e) {
      setStatus('error'); setError(e instanceof Error ? e.message : 'Audit failed.')
    }
  }

  async function handleLead(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setLeadStatus('sending')
    try {
      await fetch('/api/sample-run/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), fileName: result?.fileName, domain: domain.trim(), markdown: result?.markdown }),
      })
      setLeadStatus('sent'); setUnlocked(true)
      // trigger downloads
      if (result) {
        downloadFile(result.csv, `${result.fileName.replace(/\.pdf$/i, '')}-audit.csv`, 'text/csv')
        downloadFile(result.markdown, `${result.fileName.replace(/\.pdf$/i, '')}-audit.md`, 'text/markdown')
      }
    } catch {
      setLeadStatus('error')
    }
  }

  function downloadFile(content: string, name: string, type: string) {
    const blob = new Blob([content], { type })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = name; a.click()
    URL.revokeObjectURL(url)
  }

  const severityColor = (s: string) => s === 'High' ? 'var(--destructive)' : s === 'Medium' ? '#b45309' : 'var(--accent-ink)'

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-6 pt-36 pb-20">
        <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">LIVE HARNESS SANDBOX · 1-PDF INSTANT AUDIT</span>
        <h1 className="mt-3">Test Our Agentic Document Harness on 1 Real PDF.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Drafted by agents. Validated by rules. Approved by you. Upload one PDF (up to 15MB) and watch our pipeline
          extract structured tables, flag internal discrepancies, and cite exact page numbers in seconds.
        </p>
      </header>

      <section className="glass-panel glass-strong p-6 md:p-8">
        <div
          className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-hairline p-8 text-center cursor-pointer hover:border-[var(--accent-ink)] transition"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) handleFile(f) }}
        >
          <input ref={fileInputRef} type="file" accept="application/pdf" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }} />
          <p className="font-semibold">{file ? file.name : 'Drop a PDF here, or click to upload'}</p>
          <p className="mt-2 text-[13px] text-text-dim">1 PDF · up to 15MB · PDF only</p>
        </div>

        <div className="mt-4">
          <label htmlFor="focus" className="block text-sm font-semibold">
            What should the auditor check for? (Optional)
          </label>
          <input id="focus" type="text" value={focus} onChange={(e) => setFocus(e.target.value)}
            placeholder="e.g. Flag risky contract clauses or check if line items match the total"
            className="glass-input mt-2 w-full px-4 py-3 text-[15px]" />
        </div>

        <div className="mt-4">
          <label htmlFor="domain" className="block text-sm font-semibold">
            Company website (optional, for lead capture)
          </label>
          <input id="domain" type="text" inputMode="url" value={domain} onChange={(e) => setDomain(e.target.value)}
            placeholder="yourcompany.com" className="glass-input mt-2 w-full px-4 py-3 text-[15px]" />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={handleSample} disabled={status !== 'idle' && status !== 'done' && status !== 'error'}
            className="glass-button">
            Try With a Sample Deal PDF
          </button>
        </div>

        <p className="mt-4 text-[12.5px] text-text-dim">
          Zero-Data-Retention. Your PDF is automatically deleted immediately after processing.
        </p>

        {status !== 'idle' && status !== 'done' && status !== 'error' && (
          <div className="mt-6 glass-panel p-5">
            <p className="text-[14px] font-semibold" style={{ color: 'var(--accent-ink)' }}>{stageLabel[status]}</p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-hairline">
              <div className="h-full rounded-full" style={{ width: '60%', background: 'var(--accent-ink)', animation: 'pulse 1.5s ease-in-out infinite' }} />
            </div>
          </div>
        )}

        {status === 'error' && <p role="alert" className="mt-4 text-[14px]" style={{ color: 'var(--destructive)' }}>{error}</p>}
      </section>

      {result && (
        <section className="mt-8 space-y-6">
          <div className="glass-panel p-6">
            <h2 className="text-lg font-semibold">Document overview</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              <div><p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">Type</p><p className="mt-1 text-[14px] font-semibold">{result.documentType}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">Industry</p><p className="mt-1 text-[14px] font-semibold">{result.detectedIndustry}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">Pages</p><p className="mt-1 text-[14px] font-semibold">{result.pageCount}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">Confidence</p><p className="mt-1 text-[14px] font-semibold">{result.confidence}%</p></div>
            </div>
            {result.keyEntities?.length > 0 && (
              <p className="mt-3 text-[13px] text-text-dim">Entities: {result.keyEntities.join(', ')}</p>
            )}
          </div>

          {result.redFlags?.length > 0 && (
            <div className="glass-panel p-6">
              <h2 className="text-lg font-semibold">Red flags and discrepancies found</h2>
              <ul className="mt-3 space-y-3">
                {result.redFlags.map((r, i) => (
                  <li key={i} className="glass-panel p-4">
                    <div className="flex items-center gap-2">
                      <span className="glass-chip" style={{ color: severityColor(r.severity), borderColor: severityColor(r.severity) }}>{r.severity}</span>
                      <span className="font-semibold text-[14.5px]">{r.title}</span>
                      <span className="ml-auto text-[12px] text-text-dim">Page {r.pageNumber}</span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{r.explanation}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.items?.length > 0 && (
            <div className="glass-panel p-6">
              <h2 className="text-lg font-semibold">Extracted data preview (first 5 rows)</h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="py-2 pr-3 font-semibold">Field</th>
                      <th className="py-2 pr-3 font-semibold">Value</th>
                      <th className="py-2 pr-3 font-semibold">Category</th>
                      <th className="py-2 font-semibold">Page</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {result.items.slice(0, 5).map((it, i) => (
                      <tr key={i} className="border-b border-hairline">
                        <td className="py-2 pr-3">{it.field}</td>
                        <td className="py-2 pr-3">{it.value}</td>
                        <td className="py-2 pr-3">{it.category}</td>
                        <td className="py-2">p.{it.pageNumber}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {result.executiveSummaryMarkdown && (
            <div className="glass-panel p-6">
              <h2 className="text-lg font-semibold">Executive summary</h2>
              <div className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground whitespace-pre-wrap">{result.executiveSummaryMarkdown}</div>
            </div>
          )}

          <div className="glass-panel glass-strong p-6 text-center">
            {!unlocked ? (
              <>
                <h3 className="text-lg font-semibold">Download the full reconciled CSV + complete markdown audit report</h3>
                <p className="mt-2 text-[14px] text-muted-foreground">Enter your work email to unlock the download.</p>
                <form onSubmit={handleLead} className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com" className="glass-input px-4 py-2.5 text-[14px] sm:w-64" />
                  <button type="submit" disabled={leadStatus === 'sending'} className="glass-button glass-button--primary">
                    {leadStatus === 'sending' ? 'Unlocking…' : 'Unlock & Download'}
                  </button>
                </form>
                {leadStatus === 'error' && <p className="mt-2 text-[13px]" style={{ color: 'var(--destructive)' }}>Something went wrong. Try again.</p>}
              </>
            ) : (
              <p className="text-[14px] font-semibold" style={{ color: 'var(--accent-ink)' }}>Unlocked. Your files have been downloaded.</p>
            )}
          </div>

          <p className="text-[12.5px] text-center text-text-dim">
            Need a full 50+ file data room audited?{' '}
            <Link href="/contact" className="underline hover:text-foreground">Request a 48-Hour Full Batch Audit →</Link>
          </p>
        </section>
      )}

      {result && unlocked && (
        <section className="mt-8 glass-panel p-6">
          <h2 className="text-lg font-semibold">Full audit report (markdown)</h2>
          <pre className="mt-3 whitespace-pre-wrap break-words text-[12.5px] leading-relaxed text-muted-foreground">{result.markdown}</pre>
        </section>
      )}
      <Footer />
    </main>
    </>
  )
}
