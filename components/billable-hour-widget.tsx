'use client'

import Link from 'next/link'
import { useState } from 'react'

const FIRM_TYPES = ['Law Firm', 'Accounting or Bookkeeping', 'Marketing or Creative Agency', 'Consulting', 'IT or MSP', 'BPO or Back Office', 'Civil or Structural Engineering', 'Recruitment or Executive Search', 'Other'] as const
const HEADCOUNTS = ['1–5', '6–20', '21–50', '50+'] as const
const RATES = ['Under $100', '$100-$200', '$200-$350', '$350+'] as const
const TIME_ENTRY = ['Always', 'Sometimes', 'Rarely', 'Never'] as const
const UNBILLED_SCOPE = ['Rarely', 'Monthly', 'Weekly', 'Constantly'] as const
const ADMIN_HOURS = ['Under 2 hours', '2-5 hours', '5-10 hours', '10+ hours'] as const
const INVOICE_DAYS = ['Under 3 days', '3-7 days', '8-14 days', 'More than 14 days'] as const
const LATE_PAID = ['Under 10%', '10-25%', '25-50%', '50%+'] as const
const PRACTICE_TOOLS = ['Clio', 'QuickBooks or Xero', 'HubSpot or Salesforce', 'Slack', 'Notion', 'Google Workspace', 'Other'] as const

const HEADCOUNT_MID: Record<string, number> = { '1–5': 3, '6–20': 13, '21–50': 35, '50+': 75 }
const RATE_MID: Record<string, number> = { 'Under $100': 75, '$100-$200': 150, '$200-$350': 275, '$350+': 425 }
const STEPS = ['Firm profile', 'Time and scope', 'Invoicing and tools', 'Your result']

type Result = { score: number; severity: 'High' | 'Moderate' | 'Low'; patterns: string[]; estimate: string; bookingUrl: string }

function scoreIndex<T extends readonly string[]>(options: T, value: string): number {
  return options.indexOf(value as T[number])
}

export function BillableHourWidget() {
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState('')
  const [headcount, setHeadcount] = useState('')
  const [rate, setRate] = useState('')
  const [timeEntry, setTimeEntry] = useState('')
  const [unbilledScope, setUnbilledScope] = useState('')
  const [adminHours, setAdminHours] = useState('')
  const [invoiceDays, setInvoiceDays] = useState('')
  const [latePaid, setLatePaid] = useState('')
  const [tools, setTools] = useState<string[]>([])
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [firmName, setFirmName] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  const toggleTool = (tool: string) => setTools((current) => current.includes(tool) ? current.filter((item) => item !== tool) : [...current, tool])

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!headcount) return 'Select billable headcount.'
      if (!rate) return 'Select your average blended hourly rate.'
    }
    if (current === 1) {
      if (!timeEntry) return 'Select same-day time entry frequency.'
      if (!unbilledScope) return 'Select unbilled scope frequency.'
      if (!adminHours) return 'Select weekly admin hours per person.'
    }
    if (current === 2) {
      if (!invoiceDays) return 'Select days from work completion to invoice.'
      if (!latePaid) return 'Select late-paid invoice percentage.'
    }
    if (current === 3) {
      if (!firstName.trim()) return 'Enter your first name.'
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
      if (!firmName.trim()) return 'Enter your firm name.'
      if (!website.trim()) return 'Enter your website URL.'
    }
    return ''
  }

  async function submit() {
    const message = validationError(3)
    if (message) { setError(message); return }
    setError('')
    setStatus('submitting')

    const scores = [
      scoreIndex(TIME_ENTRY, timeEntry),
      scoreIndex(UNBILLED_SCOPE, unbilledScope),
      scoreIndex(ADMIN_HOURS, adminHours),
      scoreIndex(INVOICE_DAYS, invoiceDays),
      scoreIndex(LATE_PAID, latePaid),
    ].map((value) => Math.max(0, value))
    const score = Math.round((scores.reduce((sum, value) => sum + value, 0) / 15) * 100)
    const severity: Result['severity'] = score >= 70 ? 'High' : score >= 45 ? 'Moderate' : 'Low'
    const patterns = [
      scores[0] >= 2 ? 'Late time capture' : '',
      scores[1] >= 1 ? 'Unbilled scope changes' : '',
      scores[2] >= 2 ? 'Admin crowding out billable work' : '',
      scores[3] >= 1 ? 'Slow invoicing' : '',
      scores[4] >= 1 ? 'Slow collections' : '',
    ].filter(Boolean).slice(0, 3)
    const people = HEADCOUNT_MID[headcount] ?? 5
    const hourly = RATE_MID[rate] ?? 150
    const low = Math.round((people * hourly * 4.33 * (0.4 + (score / 100) * 1.2)) / 100) * 100
    const estimate = `$${low.toLocaleString()} to $${Math.round((low * 1.8) / 100) * 100} per month`

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audit_type: 'billable-hour-leak',
          source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
          company_name: firmName.trim(),
          website_url: website.trim(),
          email: email.trim(),
          team_size: headcount,
          answers: {
            first_name: firstName.trim(),
            firm_type: firmType,
            average_blended_hourly_rate: rate,
            same_day_time_entry: timeEntry,
            unbilled_scope_frequency: unbilledScope,
            weekly_admin_hours_per_person: adminHours,
            days_to_invoice: invoiceDays,
            late_paid_invoice_percentage: latePaid,
            current_practice_tools: tools,
            leak_score: score,
            severity,
            top_patterns: patterns,
            planning_estimate: estimate,
          },
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Submission failed. Please try again.')
      setResult({ score, severity, patterns, estimate, bookingUrl: typeof data.booking_url === 'string' && data.booking_url ? data.booking_url : 'https://cal.com/rajivbhusalapp/scopingcall' })
      setStep(3)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.')
    } finally {
      setStatus('idle')
    }
  }

  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg md:p-6">
      <span className="section-eyebrow font-tech">60-SECOND DIAGNOSTIC · FREE REVENUE-LEAK ESTIMATE</span>
      <h2 className="mt-2 text-lg font-semibold leading-snug">Find out where your firm is losing billable hours, and how much revenue is leaking every month.</h2>
      <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">Diagnose unlogged time, unbilled scope changes, and slow invoicing across your client to cash chain.</p>
      <p className="mt-3 text-[12px] font-semibold text-slate-500">Step {Math.min(step + 1, 4)} of 4: {STEPS[step]}</p>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round((step / 3) * 100)} aria-label={`Step ${Math.min(step + 1, 4)} of 4`}><div className="h-full rounded-full bg-slate-900 transition-transform" style={{ width: `${Math.round((step / 3) * 100)}%`, transformOrigin: 'left' }} /></div>

      <div className="mt-4 space-y-4">
        {step === 0 && <>
          <div><label htmlFor="bh-type" className="block text-[13px] font-semibold">Firm Type <span className="text-red-600">*</span></label><select id="bh-type" name="firm_type" value={firmType} onChange={(e) => setFirmType(e.target.value)} className={`${inputCls} mt-1.5`}><option value="">Select firm type</option>{FIRM_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
          <fieldset><legend className="text-[13px] font-semibold">Billable Headcount <span className="text-red-600">*</span></legend><div className="mt-1.5 flex flex-wrap gap-1.5">{HEADCOUNTS.map((item) => <Choice key={item} active={headcount === item} onClick={() => setHeadcount(item)}>{item}</Choice>)}</div></fieldset>
          <div><label htmlFor="bh-rate" className="block text-[13px] font-semibold">Average Blended Hourly Rate <span className="text-red-600">*</span></label><select id="bh-rate" name="blended_rate" value={rate} onChange={(e) => setRate(e.target.value)} className={`${inputCls} mt-1.5`}><option value="">Select a range</option>{RATES.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
        </>}

        {step === 1 && <>
          <ChoiceGroup legend="Same-Day Time Entry Frequency" options={TIME_ENTRY} value={timeEntry} onChange={setTimeEntry} />
          <ChoiceGroup legend="Unbilled Scope Frequency" options={UNBILLED_SCOPE} value={unbilledScope} onChange={setUnbilledScope} />
          <ChoiceGroup legend="Weekly Admin or Chasing Hours per Person" options={ADMIN_HOURS} value={adminHours} onChange={setAdminHours} />
        </>}

        {step === 2 && <>
          <ChoiceGroup legend="Days From Work Completion to Invoice Sent" options={INVOICE_DAYS} value={invoiceDays} onChange={setInvoiceDays} />
          <ChoiceGroup legend="Late-Paid Invoice Percentage" options={LATE_PAID} value={latePaid} onChange={setLatePaid} />
          <fieldset><legend className="text-[13px] font-semibold">Current Practice Tools</legend><div className="mt-1.5 flex flex-wrap gap-1.5">{PRACTICE_TOOLS.map((tool) => <Choice key={tool} active={tools.includes(tool)} onClick={() => toggleTool(tool)}>{tool}</Choice>)}</div></fieldset>
        </>}

        {step === 3 && (result ? <div aria-live="polite" className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-start justify-between gap-3"><div><p className="font-tech text-[10px] text-slate-500">BILLABLE-HOUR LEAK // RESULT</p><p className="mt-1 text-base font-semibold">Your firm has a {result.severity} Billable-Hour Leak Score.</p></div><span className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-center"><span className="block text-xl font-bold leading-none">{result.score}</span><span className="text-[9px] uppercase text-slate-500">of 100</span></span></div>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-600">Estimated revenue at risk: <strong>{result.estimate}</strong>. Planning estimate from your answers, not a guarantee.</p>
          {result.patterns.length > 0 && <p className="mt-2 text-[12.5px] text-slate-600">Top patterns: {result.patterns.join(', ')}.</p>}
          <p className="mt-2 text-[12.5px] text-slate-600">First agent to deploy: <strong>Billing Readiness Agent</strong>. It consolidates time, approved scope changes, expenses, and deliverables into invoice-ready packets.</p>
          <div className="mt-3 flex flex-wrap gap-2"><Link href={result.bookingUrl} className="glass-button glass-button--primary">Book a Scoping Call →</Link><Link href="/audits/billable-hour-leak" className="glass-button">Full audit →</Link></div>
        </div> : <>
          <div><label htmlFor="bh-first" className="block text-[13px] font-semibold">First Name <span className="text-red-600">*</span></label><input id="bh-first" name="first_name" autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={`${inputCls} mt-1.5`} /></div>
          <div><label htmlFor="bh-email" className="block text-[13px] font-semibold">Work Email <span className="text-red-600">*</span></label><input id="bh-email" name="email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} mt-1.5`} /></div>
          <div><label htmlFor="bh-firm" className="block text-[13px] font-semibold">Firm Name <span className="text-red-600">*</span></label><input id="bh-firm" name="company_name" autoComplete="organization" value={firmName} onChange={(e) => setFirmName(e.target.value)} className={`${inputCls} mt-1.5`} /></div>
          <div><label htmlFor="bh-site" className="block text-[13px] font-semibold">Website URL <span className="text-red-600">*</span></label><input id="bh-site" name="website_url" type="url" inputMode="url" autoComplete="url" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://yourfirm.com" className={`${inputCls} mt-1.5`} /></div>
        </>)}
      </div>

      {error && <p role="alert" className="mt-3 text-[13px] text-red-600">{error}</p>}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        {step > 0 && step < 3 ? <button type="button" onClick={() => setStep(step - 1)} className="glass-button" disabled={status === 'submitting'}>Back</button> : <span />}
        {step < 2 ? <button type="button" onClick={() => { const message = validationError(step); if (message) { setError(message); return } setError(''); setStep(step + 1) }} className="glass-button glass-button--primary">Next</button> : null}
        {step === 2 ? <button type="button" onClick={() => { const message = validationError(2); if (message) { setError(message); return } setError(''); setStep(3) }} className="glass-button glass-button--primary">Almost done →</button> : null}
        {step === 3 && !result ? <button type="button" onClick={submit} disabled={status === 'submitting'} className="glass-button glass-button--primary">{status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : 'Send my leak estimate →'}</button> : null}
      </div>
    </div>
  )
}

function ChoiceGroup<T extends readonly string[]>({ legend, options, value, onChange }: { legend: string; options: T; value: string; onChange: (value: string) => void }) {
  return <fieldset><legend className="text-[13px] font-semibold">{legend}</legend><div className="mt-1.5 flex flex-wrap gap-1.5">{options.map((option) => <Choice key={option} active={value === option} onClick={() => onChange(option)}>{option}</Choice>)}</div></fieldset>
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={active} onClick={onClick} className={`glass-chip cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-[12px] font-semibold transition-colors ${active ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{children}</button>
}
