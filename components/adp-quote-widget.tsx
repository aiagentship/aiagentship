'use client'

import { useMemo, useState, useRef } from 'react'
import { upload } from '@vercel/blob/client'
import Link from 'next/link'
import { BUILD_PRICE, BUILD_TIER_LABEL, DELIVERY_DAYS } from '@/lib/offer'
import { INDUSTRIES, harnessNameFor } from '@/lib/industries'
import {
  calculateQuote,
  formatQuoteOptionLabel,
  QUOTE_AVG_PAGES_PER_DOC,
  QUOTE_DEPLOYMENT_MODES,
  QUOTE_MONTHLY_DOCS,
  QUOTE_TEAM_SIZE_REVIEWING,
  type AvgPagesPerDoc,
  type DeploymentMode,
  type MonthlyDocs,
  type QuoteCalculation,
  type TeamSizeReviewing,
} from '@/lib/quoteCalculator'

const VERTICAL_GROUPS = ['Finance & Deal Teams', 'Professional Services & Legal', 'Supply Chain, Construction & Energy', 'Healthcare, Biotech & Defense'] as const

const FINANCE_VERTICALS = new Set(['accounting-tax-audit', 'pe-vc-deal-teams', 'ma-corporate-dev', 'commercial-insurance', 'b2b-sales-revops', 'wealth-management-family-offices', 'mortgage-lenders-title-companies'])
const PROFESSIONAL_VERTICALS = new Set(['consulting-advisory', 'legal-compliance', 'recruitment-talent-networks', 'digital-creative-agencies'])
const SUPPLY_CHAIN_VERTICALS = new Set(['logistics-freight', 'construction-real-estate', 'manufacturing', 'automotive-supply-chain', 'agritech', 'natural-resources-mining', 'energy-utilities'])

function verticalGroupFor(slug: string): (typeof VERTICAL_GROUPS)[number] {
  if (FINANCE_VERTICALS.has(slug)) return 'Finance & Deal Teams'
  if (PROFESSIONAL_VERTICALS.has(slug)) return 'Professional Services & Legal'
  if (SUPPLY_CHAIN_VERTICALS.has(slug)) return 'Supply Chain, Construction & Energy'
  return 'Healthcare, Biotech & Defense'
}

const VERTICALS = INDUSTRIES.map((v) => ({
  value: v.slug,
  label: v.name,
  harnessName: v.harnessName ?? harnessNameFor(v.slug),
  group: verticalGroupFor(v.slug),
}))

const GROUPED_VERTICALS = VERTICAL_GROUPS.map((group) => ({ group, items: VERTICALS.filter((v) => v.group === group) })).filter((g) => g.items.length > 0)

const DOC_TYPES = ['Invoices & Receipts', 'Contracts & MSAs', 'Bank & Financial Statements', 'Tax Packets / K-1s', 'RFPs & SOWs', 'Logistics / Customs Manifests']
const BOTTLENECKS = ['Inbox chasing & missing documents', 'Copy-pasting PDF numbers into Excel/Sheets', 'Cross-document error & compliance checks', 'Slow partner/legal sign-offs']
const STACKS = ['Google Drive', 'Excel / Google Sheets', 'Slack', 'CRM / ERP', 'Virtual Data Room (VDR)', 'Notion / Airtable', 'Private VPC']

const STEPS = ['Vertical & document types', 'Volume, complexity & team', 'Stack & hosting', 'Website URL & work email']
const ORGANIZATION_STAGES = ['Startup / Boutique', 'Growth Business', 'Enterprise'] as const

function LivePreview({ quote }: { quote: QuoteCalculation }) {
  return (
    <div className="glass-panel p-5 transition" role="status" aria-live="polite" key={JSON.stringify(quote)}>
      <p className="text-sm font-semibold">Live Infrastructure &amp; ROI Preview</p>
      <p className="mt-1 text-[12.5px] text-text-dim">~{quote.estimated_pages.toLocaleString()} total pages/month</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Fixed Build Price</p><p className="mt-1 font-bold">{BUILD_PRICE} <span className="text-[12px] text-text-dim">({DELIVERY_DAYS} days · 100% code handover)</span></p><p className="text-[11px] text-text-dim">{BUILD_TIER_LABEL}</p></div>
        <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Total Pages/mo</p><p className="mt-1 font-bold">~{quote.estimated_pages.toLocaleString()}</p></div>
        <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Cloud Hosting/mo</p><p className="mt-1 font-bold">${quote.total_cloud_cost}/mo</p></div>
        <div><p className="text-[11px] uppercase tracking-wide text-text-dim">AI Compute/mo</p><p className="mt-1 font-bold">${quote.total_ai_cost}/mo</p></div>
        <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Total Monthly Infra &amp; AI (Total Infra/mo)</p><p className="mt-1 font-bold">${quote.est_monthly_compute}/mo <span className="text-[12px] text-text-dim">(${quote.cost_per_page}/page)</span></p></div>
        <div><p className="text-[11px] uppercase tracking-wide text-text-dim">Capacity Released</p><p className="mt-1 font-bold">{quote.est_monthly_hours_saved} hrs/mo <span className="text-[12px] text-text-dim">(~${quote.est_monthly_savings_usd.toLocaleString()}/mo labor value)</span></p></div>
      </div>
    </div>
  )
}

export function AdpQuoteWidget({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0)
  const [url, setUrl] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [vertical, setVertical] = useState('')
  const [docTypes, setDocTypes] = useState<string[]>([])
  const [monthlyDocs, setMonthlyDocs] = useState<MonthlyDocs | ''>('')
  const [avgPages, setAvgPages] = useState<AvgPagesPerDoc | ''>('')
  const [teamSize, setTeamSize] = useState<TeamSizeReviewing | ''>('')
  const [organizationStage, setOrganizationStage] = useState('')
  const [bottleneck, setBottleneck] = useState('')
  const [stack, setStack] = useState<string[]>([])
  const [deploymentMode, setDeploymentMode] = useState<DeploymentMode | ''>('')
  const [email, setEmail] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [fileUrl, setFileUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'uploading' | 'submitting' | 'done' | 'error'>('idle')
  const [bookingUrl, setBookingUrl] = useState('https://cal.com/rajivbhusalapp/scopingcall')
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const toggle = (list: string[], setList: (v: string[]) => void, val: string) =>
    setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val])

  const preview = useMemo<QuoteCalculation>(() => calculateQuote({
    vertical,
    document_types: docTypes,
    monthly_docs: monthlyDocs || QUOTE_MONTHLY_DOCS[1],
    avg_pages_per_doc: avgPages || QUOTE_AVG_PAGES_PER_DOC[0],
    team_size_reviewing: teamSize || QUOTE_TEAM_SIZE_REVIEWING[1],
    deployment_mode: deploymentMode || QUOTE_DEPLOYMENT_MODES[0],
    current_stack: stack,
  }), [vertical, docTypes, monthlyDocs, avgPages, teamSize, deploymentMode, stack])

  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'
  const hasRequiredSelection = Boolean(vertical && monthlyDocs && avgPages && teamSize && organizationStage)
  const selectedVertical = VERTICALS.find((v) => v.value === vertical)

  function validationError(currentStep: number): string {
    if (currentStep === 0 && !vertical) return 'Select your vertical.'
    if (currentStep === 1) {
      if (!monthlyDocs) return 'Select your monthly document count.'
      if (!avgPages) return 'Select your average pages per document.'
      if (!teamSize) return 'Select your team size.'
      if (!organizationStage) return 'Select your organization stage.'
    }
    if (currentStep === 3) {
      if (!companyName.trim()) return 'Enter your company name.'
      if (!url.trim()) return 'Enter your company website URL.'
      if (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
    }
    return ''
  }

  function goNext() {
    const message = validationError(step)
    if (message) { setError(message); return }
    setError('')
    setStep((s) => Math.min(3, s + 1))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const message = validationError(0) || validationError(1) || validationError(3)
    if (message) { setError(message); return }
    setStatus('submitting'); setError('')
    try {
      const res = await fetch('/api/quote-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          website_url: url.trim(),
          company_name: companyName.trim(),
          vertical,
          monthly_docs: monthlyDocs,
          current_stack: stack,
          biggest_bottleneck: bottleneck,
          work_email: email.trim(),
          document_types: docTypes,
          avg_pages_per_doc: avgPages,
          team_size_reviewing: teamSize,
          organization_stage: organizationStage,
          deployment_mode: deploymentMode,
          ...preview,
          build_price: BUILD_PRICE,
          build_tier_label: BUILD_TIER_LABEL,
          delivery_days: DELIVERY_DAYS,
          sample_pdf_url: fileUrl || undefined,
          sample_pdf_name: file?.name || undefined,
          source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Submission failed. Please try again.')
      setBookingUrl(typeof data.booking_url === 'string' && data.booking_url ? data.booking_url : 'https://cal.com/rajivbhusalapp/scopingcall')
      setStatus('done')
    } catch (err) { setStatus('error'); setError(err instanceof Error ? err.message : 'Submission failed. Please try again.') }
  }

  if (status === 'done') {
    return (
      <div className="glass-panel glass-strong p-6 md:p-8 text-center">
        <h3 className="text-xl font-semibold">Your custom Document Workflow PDF Blueprint is being compiled.</h3>
        <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">Live site &amp; industry verification is running now, check {email} in ~30 seconds.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={bookingUrl} className="glass-button glass-button--primary">Book Your Document Workflow Scoping Call →</Link>
          <Link href="/workflows" className="glass-button">Explore Production Workflows →</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="glass-panel glass-strong p-6 md:p-8">
      <span className="section-eyebrow">LIVE ADP HARNESS DEMO · INSTANT SCOPE &amp; INFRASTRUCTURE QUOTE</span>
      <h3 className="mt-3 text-lg font-semibold">Get your document pipeline blueprint and fixed-price quote in 60 seconds.</h3>
      <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-text-dim">Pick your document types, drop in your domain, and we send the audit of how your documents flow today, plus exact monthly compute cost and a fixed-price build quote as a PDF. Under a minute, no call.</p>
      <p className="mt-2 text-[13px] text-text-dim">Step {step + 1} of 4: {STEPS[step]}</p>

      <form onSubmit={onSubmit} className="mt-4 space-y-5">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="qa-vertical" className="block text-sm font-semibold">Vertical *</label>
              <p className="mt-1 text-[12.5px] text-text-dim">Choose your vertical. One selection shows its paired harness.</p>
              <select id="qa-vertical" required value={vertical} onChange={(e) => setVertical(e.target.value)} className={`${inputCls} mt-2`}>
                <option value="">Select your vertical…</option>
                {GROUPED_VERTICALS.map(({ group, items }) => (
                  <optgroup key={group} label={group}>
                    {items.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
                  </optgroup>
                ))}
              </select>
              {selectedVertical && <p className="mt-2 text-[12.5px] leading-relaxed text-text-dim">{selectedVertical.harnessName}</p>}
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
            <div className="grid gap-4">
              <div>
                <p className="block text-sm font-semibold">Monthly Documents *</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {QUOTE_MONTHLY_DOCS.map((m) => (
                    <button type="button" key={m} aria-pressed={monthlyDocs === m} onClick={() => setMonthlyDocs(m)}
                      className={`glass-panel p-3 text-left text-[13.5px] font-semibold transition ${monthlyDocs === m ? 'glass-strong border-[var(--accent-ink)]' : 'hover:border-white/90'}`}>
                      {formatQuoteOptionLabel(m)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="block text-sm font-semibold">Average Pages per Document *</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {QUOTE_AVG_PAGES_PER_DOC.map((a) => (
                    <button type="button" key={a} aria-pressed={avgPages === a} onClick={() => setAvgPages(a)}
                      className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${avgPages === a ? 'glass-chip--accent' : 'hover:border-white/90'}`}>
                      {formatQuoteOptionLabel(a)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="block text-sm font-semibold">Team size reviewing documents *</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {QUOTE_TEAM_SIZE_REVIEWING.map((t) => (
                    <button type="button" key={t} aria-pressed={teamSize === t} onClick={() => setTeamSize(t)}
                      className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${teamSize === t ? 'glass-chip--accent' : 'hover:border-white/90'}`}>
                      {formatQuoteOptionLabel(t)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="block text-sm font-semibold">Organization Stage *</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ORGANIZATION_STAGES.map((stage) => (
                    <button type="button" key={stage} aria-pressed={organizationStage === stage} onClick={() => setOrganizationStage(stage)}
                      className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${organizationStage === stage ? 'glass-chip--accent' : 'hover:border-white/90'}`}>
                      {stage}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="block text-sm font-semibold">Biggest bottleneck</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {BOTTLENECKS.map((b) => (
                    <button type="button" key={b} aria-pressed={bottleneck === b} onClick={() => setBottleneck(bottleneck === b ? '' : b)}
                      className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${bottleneck === b ? 'glass-chip--accent' : 'hover:border-white/90'}`}>{b}</button>
                  ))}
                </div>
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
                {QUOTE_DEPLOYMENT_MODES.map((d) => (
                  <button type="button" key={d} aria-pressed={deploymentMode === d} onClick={() => setDeploymentMode(d)}
                    className={`glass-chip cursor-pointer px-3 py-1.5 text-[12.5px] font-semibold transition ${deploymentMode === d ? 'glass-chip--accent' : 'hover:border-white/90'}`}>{d}</button>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label htmlFor="qa-company" className="block text-sm font-semibold">Company Name *</label>
              <input id="qa-company" name="company_name" autoComplete="organization" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={`${inputCls} mt-2`} />
            </div>
            <div>
              <label htmlFor="qa-url" className="block text-sm font-semibold">Website URL *</label>
              <input id="qa-url" type="text" inputMode="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourcompany.com" className={`${inputCls} mt-2`} />
            </div>
            <div>
              <label htmlFor="qa-email" className="block text-sm font-semibold">Work Email *</label>
              <input id="qa-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={`${inputCls} mt-2`} />
              <p className="mt-1 text-[12px] text-text-dim">Your blueprint and PDF quote land in this inbox in about 60 seconds. Nothing to click, no call, no follow-up.</p>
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

        {hasRequiredSelection ? (
          <LivePreview quote={preview} />
        ) : (
          <div className="glass-panel p-5" role="status" aria-live="polite">
            <p className="text-sm font-semibold">Live Infrastructure &amp; ROI Preview</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">Select your vertical and document volume to calculate your fixed build price, monthly compute cost, and hours saved.</p>
          </div>
        )}

        {error && <p role="alert" className="text-[14px]" style={{ color: 'var(--destructive)' }}>{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {step > 0 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="glass-button">Back</button>
          ) : <span />}
          {step < 3 ? (
            <button type="button" onClick={goNext} className="glass-button glass-button--primary">Next</button>
          ) : (
            <button type="submit" disabled={status === 'submitting'} className="glass-button glass-button--primary">
              {status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : 'Send my blueprint + quote'}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
