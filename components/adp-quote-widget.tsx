'use client'

import { useMemo, useState, useRef } from 'react'
import { upload } from '@vercel/blob/client'
import Link from 'next/link'
import { CTAS } from '@/lib/offer'

const VERTICALS = [
  { value: 'accounting-tax-audit', label: 'Accounting, Tax & Audit Firms - The Close & Tie-Out Harness' },
  { value: 'pe-vc-deal-teams', label: 'PE & VC Deal Teams - The Diligence Harness' },
  { value: 'ma-corporate-dev', label: 'M&A & Corporate Development - The Deal-Room Harness' },
  { value: 'commercial-insurance', label: 'Commercial Insurance Brokers - The Policy & Quote Harness' },
  { value: 'logistics-freight', label: 'Logistics & Freight Forwarders - The Customs & Manifest Harness' },
  { value: 'consulting-advisory', label: 'Consulting & Advisory Firms - The RFP & Discovery Harness' },
  { value: 'b2b-sales-revops', label: 'B2B Sales & Enterprise Revenue - The RevOps & Contract Harness' },
  { value: 'digital-creative-agencies', label: 'Digital & Creative Agencies - The Client Intake & Scope Harness' },
  { value: 'construction-real-estate', label: 'Construction & Commercial Real Estate - The Draw & Underwriting Harness' },
  { value: 'biotech-healthcare', label: 'Biotech & Healthcare - The Regulatory & Trial Harness' },
  { value: 'manufacturing', label: 'Manufacturing - The BOM & Quality Harness' },
  { value: 'automotive-supply-chain', label: 'Automotive & Supply Chain - The PPAP & Supplier Harness' },
  { value: 'defense-tech', label: 'Defense Tech & Contractors - The Defense RFP & Compliance Harness' },
  { value: 'agritech', label: 'Agritech & Food Export - The Agri-Traceability & Export Harness' },
  { value: 'natural-resources-mining', label: 'Natural Resources & Mining - The Resource & Permit Diligence Harness' },
  { value: 'legal-compliance', label: 'Legal & Compliance Operations - The Contract & Matter Harness' },
  { value: 'recruitment-talent-networks', label: 'Recruitment Agencies & Talent Networks - The Candidate & Placement Harness' },
  { value: 'energy-utilities', label: 'Energy & Utilities - The Grid, Lease & Permit Harness' },
  { value: 'wealth-management-family-offices', label: 'Wealth Management & Family Offices - The Portfolio & Tax-Packet Harness' },
  { value: 'mortgage-lenders-title-companies', label: 'Mortgage Lenders & Title Companies - The Loan File & Closing Harness' },
  { value: 'clinical-research-organizations', label: 'Clinical Research Organizations (CROs) & Pharma - The eTMF & Trial Compliance Harness' },
]

const DOC_TYPES = ['Invoices & Receipts', 'Contracts & MSAs', 'Bank & Financial Statements', 'Tax Packets / K-1s', 'RFPs & SOWs', 'Logistics / Customs Manifests']
const MONTHLY_PAGES = ['Under 500 pages/mo', '500 - 2,500 pages/mo', '2,500 - 10,000 pages/mo', '10,000+ pages/mo']
const AVG_PAGES = ['1-5 pages', '6-25 pages', '25-100+ pages']
const TEAM_SIZE = ['1-3 staff', '4-10 staff', '10+ staff']
const BOTTLENECKS = ['Inbox chasing & missing documents', 'Copy-pasting PDF numbers into Excel/Sheets', 'Cross-document error & compliance checks', 'Slow partner/legal sign-offs']
const STACKS = ['Google Drive', 'Excel / Google Sheets', 'Slack', 'CRM / ERP', 'Virtual Data Room (VDR)', 'Notion / Airtable', 'Private VPC']
const DEPLOYMENT = ['Managed Cloud (Client-Owned Accounts)', 'Private VPC / Self-Hosted']

const STEPS = ['Vertical & document types', 'Volume, complexity & team', 'Stack & hosting', 'Domain, email & sample PDF']

function volumeMultiplier(p: string): number {
  if (p.startsWith('10,000')) return 6
  if (p.startsWith('2,500')) return 3
  if (p.startsWith('500')) return 1.5
  return 0.5
}
function pageMultiplier(p: string): number {
  if (p.startsWith('25')) return 3
  if (p.startsWith('6')) return 1.5
  return 1
}

export function AdpQuoteWidget({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0)
  const [url, setUrl] = useState('')
  const [vertical, setVertical] = useState('')
  const [docTypes, setDocTypes] = useState<string[]>([])
  const [monthlyPages, setMonthlyPages] = useState('')
  const [avgPages, setAvgPages] = useState('')
  const [teamSize, setTeamSize] = useState('')
  const [bottleneck, setBottleneck] = useState('')
  const [stack, setStack] = useState<string[]>([])
  const [deploymentMode, setDeploymentMode] = useState(DEPLOYMENT[0])
  const [email, setEmail] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [fileUrl, setFileUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'uploading' | 'submitting' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const toggle = (list: string[], setList: (v: string[]) => void, val: string) =>
    setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val])

  const preview = useMemo(() => {
    const vol = volumeMultiplier(monthlyPages)
    const page = pageMultiplier(avgPages)
    const hoursSaved = Math.round(15 * vol * page)
    const cloudCost = Math.round(20 * vol)
    const aiCost = Math.round(45 * vol * page)
    return { cloudCost, aiCost, hoursSaved }
  }, [monthlyPages, avgPages])

  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) { setError('Enter your company website URL.'); return }
    if (!vertical) { setError('Select your vertical.'); return }
    if (!monthlyPages) { setError('Select your monthly document volume.'); return }
    if (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) { setError('Enter a valid work email.'); return }
    setStatus('submitting'); setError('')
    try {
      const res = await fetch('/api/quote-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          website_url: url.trim(),
          vertical,
          monthly_pages: monthlyPages,
          current_stack: stack,
          biggest_bottleneck: bottleneck,
          work_email: email.trim(),
          document_types: docTypes,
          avg_pages_per_doc: avgPages,
          team_size_reviewing: teamSize,
          deployment_mode: deploymentMode,
          sample_pdf_url: fileUrl || undefined,
          sample_pdf_name: file?.name || undefined,
          source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Submission failed. Please try again.')
      setStatus('done')
    } catch (err) { setStatus('error'); setError(err instanceof Error ? err.message : 'Submission failed. Please try again.') }
  }

  if (status === 'done') {
    return (
      <div className="glass-panel glass-strong p-6 md:p-8 text-center">
        <h3 className="text-xl font-semibold">Your Workflow Is Inside Our ADP Harness.</h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
          1. Scraping public context &amp; mapping your Company Brain schemas. 2. Calculating your monthly compute running cost
          &amp; build scope. 3. Routing your PDF quote through human Slack approval before delivery to {email}.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={CTAS.booking.url} className="glass-button glass-button--primary">Want to skip the wait? Book a 15-Min Scoping Call →</Link>
        </div>
        <p className="mt-4 text-[12.5px] text-text-dim">
          Check your inbox at {email} for your custom architecture blueprint, monthly compute estimate, and fixed-price PDF quote.
        </p>
      </div>
    )
  }

  return (
    <div className="glass-panel glass-strong p-6 md:p-8">
      <span className="section-eyebrow">LIVE ADP HARNESS DEMO · INSTANT SCOPE &amp; INFRASTRUCTURE QUOTE</span>
      <h3 className="mt-3 text-lg font-semibold">Get Your Custom Document Pipeline Blueprint &amp; Infrastructure Cost Quote (PDF).</h3>
      <p className="mt-2 text-[13px] text-text-dim">Step {step + 1} of 4: {STEPS[step]}</p>

      <form onSubmit={onSubmit} className="mt-4 space-y-5">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="qa-vertical" className="block text-sm font-semibold">Vertical *</label>
              <select id="qa-vertical" required value={vertical} onChange={(e) => setVertical(e.target.value)} className={`${inputCls} mt-2`}>
                <option value="">Select your vertical…</option>
                {VERTICALS.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
              </select>
            </div>
            <div>
              <p className="text-sm font-semibold">Document types</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DOC_TYPES.map((d) => (
                  <button type="button" key={d} onClick={() => toggle(docTypes, setDocTypes, d)}
                    className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${docTypes.includes(d) ? 'glass-chip--accent' : 'hover:border-white/90'}`}>{d}</button>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="qa-volume" className="block text-sm font-semibold">Monthly document volume *</label>
                <select id="qa-volume" required value={monthlyPages} onChange={(e) => setMonthlyPages(e.target.value)} className={`${inputCls} mt-2`}>
                  <option value="">Select volume…</option>
                  {MONTHLY_PAGES.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="qa-avg" className="block text-sm font-semibold">Avg pages per document</label>
                <select id="qa-avg" value={avgPages} onChange={(e) => setAvgPages(e.target.value)} className={`${inputCls} mt-2`}>
                  <option value="">Select…</option>
                  {AVG_PAGES.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="qa-team" className="block text-sm font-semibold">Team size reviewing documents</label>
                <select id="qa-team" value={teamSize} onChange={(e) => setTeamSize(e.target.value)} className={`${inputCls} mt-2`}>
                  <option value="">Select…</option>
                  {TEAM_SIZE.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="qa-bottleneck" className="block text-sm font-semibold">Biggest bottleneck</label>
                <select id="qa-bottleneck" value={bottleneck} onChange={(e) => setBottleneck(e.target.value)} className={`${inputCls} mt-2`}>
                  <option value="">Select…</option>
                  {BOTTLENECKS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            </div>
            <div className="glass-panel p-5">
              <p className="text-sm font-semibold">Live monthly preview</p>
              <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Cloud cost</p><p className="mt-1 font-bold">${preview.cloudCost}</p></div>
                <div><p className="text-[11px] uppercase tracking-wide text-text-dim">AI compute</p><p className="mt-1 font-bold">${preview.aiCost}</p></div>
                <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Hours saved</p><p className="mt-1 font-bold">{preview.hoursSaved}</p></div>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <p className="text-sm font-semibold">Current stack</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {STACKS.map((s) => (
                  <button type="button" key={s} onClick={() => toggle(stack, setStack, s)}
                    className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${stack.includes(s) ? 'glass-chip--accent' : 'hover:border-white/90'}`}>{s}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Deployment mode</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEPLOYMENT.map((d) => (
                  <button type="button" key={d} onClick={() => setDeploymentMode(d)}
                    className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${deploymentMode === d ? 'glass-chip--accent' : 'hover:border-white/90'}`}>{d}</button>
                ))}
              </div>
            </div>
            <div className="glass-panel p-5">
              <p className="text-sm font-semibold">Live monthly preview</p>
              <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Cloud cost</p><p className="mt-1 font-bold">${preview.cloudCost}</p></div>
                <div><p className="text-[11px] uppercase tracking-wide text-text-dim">AI compute</p><p className="mt-1 font-bold">${preview.aiCost}</p></div>
                <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Hours saved</p><p className="mt-1 font-bold">{preview.hoursSaved}</p></div>
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label htmlFor="qa-url" className="block text-sm font-semibold">Website URL *</label>
              <input id="qa-url" type="text" inputMode="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourcompany.com" className={`${inputCls} mt-2`} />
            </div>
            <div>
              <label htmlFor="qa-email" className="block text-sm font-semibold">Work email *</label>
              <input id="qa-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={`${inputCls} mt-2`} />
              <p className="mt-1 text-[12px] text-text-dim">We’ll email your custom architecture blueprint, monthly compute estimate, and fixed-price PDF quote.</p>
            </div>
            <div>
              <p className="text-sm font-semibold">Optional: upload 1 redacted sample PDF</p>
              <div className="mt-2 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-hairline p-6 text-center cursor-pointer hover:border-[var(--accent-ink)] transition"
                onClick={() => fileInputRef.current?.click()} onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) { if (f.size > 10 * 1024 * 1024) { setError('PDF must be 10MB or smaller.'); return } setFile(f); setError('') } }}>
                <input ref={fileInputRef} type="file" accept="application/pdf" className="hidden"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) { if (f.size > 10 * 1024 * 1024) { setError('PDF must be 10MB or smaller.'); return } setFile(f); setError('') } }} />
                <p className="text-[13.5px] font-semibold">{file ? file.name : 'Drop a PDF here, or click to upload'}</p>
                <p className="mt-1 text-[12px] text-text-dim">Up to 10MB · PDF only · We’ll extract 3 fields with bounding-box proof inside your PDF quote</p>
              </div>
              {file && !fileUrl && status !== 'uploading' && (
                <button type="button" onClick={async () => {
                  setStatus('uploading'); setError('')
                  try { const blob = await upload(file.name, file, { access: 'public', handleUploadUrl: '/api/sample-run/upload' }); setFileUrl(blob.url); setStatus('idle') }
                  catch (e) { setStatus('error'); setError(e instanceof Error ? e.message : 'Upload failed.') }
                }} className="glass-button mt-2">Upload sample PDF</button>
              )}
              {fileUrl && <p className="mt-2 text-[12px]" style={{ color: 'var(--accent-ink)' }}>Sample PDF uploaded and ready.</p>}
            </div>
          </>
        )}

        {error && <p role="alert" className="text-[14px]" style={{ color: 'var(--destructive)' }}>{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {step > 0 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="glass-button">Back</button>
          ) : <span />}
          {step < 3 ? (
            <button type="button" onClick={() => { setError(''); setStep(step + 1) }} className="glass-button glass-button--primary">Next</button>
          ) : (
            <button type="submit" disabled={status === 'submitting'} className="glass-button glass-button--primary">
              {status === 'submitting' ? 'Running your workflow through our ADP harness…' : 'Generate My Blueprint & PDF Quote'}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
