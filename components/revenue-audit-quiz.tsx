'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { AVG_HOURLY_RATES, BILLABLE_HEADCOUNTS, FIRM_TYPES, type AuditField, type RevenueAudit } from '@/content/revenue-audits'

const STEPS = ['Firm profile', 'Leak details', 'Billing & delivery', 'Unlock your score']

const HEADCOUNT_MID: Record<string, number> = { '1–5': 3, '6–20': 13, '21–50': 35, '50+': 75 }
const RATE_MID: Record<string, number> = { 'Under $100': 75, '$100–$200': 150, '$200–$350': 275, '$350+': 425 }

type Result = {
  score: number
  severity: 'Critical' | 'High' | 'Moderate' | 'Low'
  estimate: number
  focus: string[]
}

const severityFor = (score: number): Result['severity'] => score >= 75 ? 'Critical' : score >= 55 ? 'High' : score >= 35 ? 'Moderate' : 'Low'

function scoreField(field: AuditField, value: string | string[] | undefined): number {
  if (field.scored === false || value === undefined) return 0
  if (field.type === 'multi') return Math.min(3, Array.isArray(value) ? value.length : 0)
  const index = field.options.indexOf(String(value))
  if (index < 0) return 0
  const ratio = field.options.length > 1 ? index / (field.options.length - 1) : 0
  return (field.reverse ? 1 - ratio : ratio) * 3
}

export function RevenueAuditQuiz({ audit, compact = false }: { audit: RevenueAudit; compact?: boolean }) {
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState('')
  const [headcount, setHeadcount] = useState('')
  const [rate, setRate] = useState('')
  const [singles, setSingles] = useState<Record<string, string>>({})
  const [multis, setMultis] = useState<Record<string, string[]>>({})
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyUrl, setCompanyUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [bookingUrl, setBookingUrl] = useState('https://cal.com/rajivbhusalapp/scopingcall')

  const fields = useMemo(() => [...audit.step2, ...audit.step3], [audit])
  const progress = Math.round((step / 3) * 100)

  const valueOf = (field: AuditField) => field.type === 'multi' ? (multis[field.id] ?? []) : (singles[field.id] ?? '')
  const isAnswered = (field: AuditField) => field.type === 'multi' ? (multis[field.id]?.length ?? 0) > 0 : Boolean(singles[field.id])

  function toggle(field: AuditField, option: string) {
    setMultis((current) => {
      const list = current[field.id] ?? []
      return { ...current, [field.id]: list.includes(option) ? list.filter((item) => item !== option) : [...list, option] }
    })
  }

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!headcount) return 'Select billable headcount.'
      if (!rate) return 'Select your average hourly rate.'
    }
    if (current === 1 && !audit.step2.every(isAnswered)) return 'Answer every question in this step.'
    if (current === 2 && !audit.step3.every(isAnswered)) return 'Answer every question in this step.'
    if (current === 3) {
      if (!firstName.trim()) return 'Enter your first name.'
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
      if (!companyName.trim()) return 'Enter your firm name.'
    }
    return ''
  }

  function next() {
    const message = validationError(step)
    if (message) { setError(message); return }
    setError('')
    setStep((current) => Math.min(3, current + 1))
  }

  function computeResult(): Result {
    const scored = fields.filter((field) => field.scored !== false)
    const total = scored.reduce((sum, field) => sum + scoreField(field, valueOf(field)), 0)
    const max = scored.length * 3
    const score = max > 0 ? Math.round((total / max) * 100) : 0
    const people = HEADCOUNT_MID[headcount] ?? 5
    const hourly = RATE_MID[rate] ?? 150
    const lostHours = 0.5 + (score / 100) * 2.5
    const estimate = Math.round((people * hourly * 4.33 * lostHours) / 100) * 100
    const focus = [...scored]
      .sort((a, b) => scoreField(b, valueOf(b)) - scoreField(a, valueOf(a)))
      .slice(0, 3)
      .map((field) => field.label)
    return { score, severity: severityFor(score), estimate, focus }
  }

  async function submit() {
    const message = validationError(3)
    if (message) { setError(message); return }
    setError('')
    const computed = computeResult()
    setResult(computed)
    setStatus('submitting')

    const answers: Record<string, unknown> = {}
    for (const field of fields) answers[field.id] = valueOf(field)

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audit_type: audit.type,
          first_name: firstName.trim(),
          email: email.trim(),
          company_name: companyName.trim(),
          company_url: companyUrl.trim(),
          firm_type: firmType,
          billable_headcount: headcount,
          avg_hourly_rate: rate,
          leak_score: computed.score,
          severity_tier: computed.severity,
          estimated_monthly_leak_usd: computed.estimate,
          answers,
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (typeof data.booking_url === 'string' && data.booking_url) setBookingUrl(data.booking_url)
    } catch {
      // The score is already shown; a webhook failure should not block the visitor.
    } finally {
      setStatus('idle')
    }
  }

  const fieldGroup = (group: AuditField[]) => group.map((field) => (
    <fieldset key={field.id} className="rounded-xl border border-slate-200 bg-white p-4">
      <legend className="px-1 text-[13px] font-semibold text-slate-800">{field.label}</legend>
      {field.type === 'multi' ? (
        <div className="mt-2 flex flex-wrap gap-1.5">{field.options.map((option) => <Choice key={option} type="checkbox" name={field.id} active={(multis[field.id] ?? []).includes(option)} onClick={() => toggle(field, option)}>{option}</Choice>)}</div>
      ) : (
        <div className="mt-2 flex flex-wrap gap-1.5">{field.options.map((option) => <Choice key={option} name={field.id} active={singles[field.id] === option} onClick={() => setSingles((current) => ({ ...current, [field.id]: option }))}>{option}</Choice>)}</div>
      )}
    </fieldset>
  ))

  if (result) {
    return (
      <div className={`rounded-2xl border border-slate-200 bg-white shadow-lg ${compact ? 'p-5' : 'p-6 md:p-8'}`} aria-live="polite">
        <span className="section-eyebrow">{audit.name} · Result</span>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold tracking-[-.02em]">Your {audit.name.replace(' Audit', '')} Score</h3>
            <p className="mt-2 text-[13.5px] font-semibold text-slate-700">Severity tier: {result.severity}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Estimated monthly revenue at risk: <strong>${result.estimate.toLocaleString()}</strong>. Planning estimate from your answers, not a guarantee.</p>
          </div>
          <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50">
            <span className="text-3xl font-bold leading-none">{result.score}</span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-wide text-slate-500">of 100</span>
          </div>
        </div>

        {result.focus.length > 0 && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Biggest leak areas</p>
            <ul className="mt-2 space-y-1 text-[13px] leading-relaxed text-slate-600">{result.focus.map((item) => <li key={item}>• {item}</li>)}</ul>
          </div>
        )}

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">two-week recovery plan</p>
          <ol className="mt-2 space-y-1 text-[13px] leading-relaxed text-slate-600">
            <li>1. Days 1-3: confirm the leak with five real examples and connect the highest-friction source.</li>
            <li>2. Days 4-7: deploy the {audit.agentName} on one workflow with cited output and a Slack or Telegram approval gate.</li>
            <li>3. Days 8-14: measure recovered hours or scope against cost per completed task, then expand.</li>
          </ol>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={bookingUrl} className="glass-button glass-button--primary">Book a Scoping Call →</Link>
          <Link href="/workflows" className="glass-button">Explore Production Workflows →</Link>
          <button type="button" onClick={() => { setResult(null); setStep(0) }} className="glass-button">Run another audit</button>
        </div>
        {status === 'submitting' && <p className="mt-3 text-[12px] text-slate-500">Dispatching to Forward Deployed Operator Engine…</p>}
      </div>
    )
  }

  return (
    <div className={`rounded-2xl border border-slate-200 bg-white shadow-lg ${compact ? 'p-5' : 'p-6 md:p-8'}`}>
      <span className="section-eyebrow">60-SECOND DIAGNOSTIC · FREE REVENUE-LEAK ESTIMATE</span>
      <h3 className="mt-2 text-lg font-semibold leading-snug">{audit.headline}</h3>
      <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{audit.subheadline}</p>
      <p className="mt-3 text-[12px] font-semibold text-slate-500">Step {step + 1} of 4: {STEPS[step]}</p>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Step ${step + 1} of 4`}>
        <div className="h-full rounded-full bg-slate-900 transition-transform" style={{ width: `${progress}%`, transformOrigin: 'left' }} />
      </div>

      <div className="mt-4 space-y-4">
        {step === 0 && <>
          <div>
            <label htmlFor={`${audit.slug}-firm`} className="block text-[13px] font-semibold">Firm Type <span className="text-red-600">*</span></label>
            <select id={`${audit.slug}-firm`} name="firm_type" value={firmType} onChange={(event) => setFirmType(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]">
              <option value="">Select firm type</option>
              {FIRM_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <fieldset>
            <legend className="text-[13px] font-semibold">Billable Headcount <span className="text-red-600">*</span></legend>
            <div className="mt-1.5 flex flex-wrap gap-1.5">{BILLABLE_HEADCOUNTS.map((item) => <Choice key={item} name="billable_headcount" active={headcount === item} onClick={() => setHeadcount(item)}>{item}</Choice>)}</div>
          </fieldset>
          <div>
            <label htmlFor={`${audit.slug}-rate`} className="block text-[13px] font-semibold">Average Hourly Rate <span className="text-red-600">*</span></label>
            <select id={`${audit.slug}-rate`} name="avg_hourly_rate" value={rate} onChange={(event) => setRate(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]">
              <option value="">Select a range</option>
              {AVG_HOURLY_RATES.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
        </>}

        {step === 1 && fieldGroup(audit.step2)}
        {step === 2 && fieldGroup(audit.step3)}

        {step === 3 && <>
          <div><label htmlFor={`${audit.slug}-first`} className="block text-[13px] font-semibold">First Name <span className="text-red-600">*</span></label><input id={`${audit.slug}-first`} name="first_name" autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]" /></div>
          <div><label htmlFor={`${audit.slug}-email`} className="block text-[13px] font-semibold">Work Email <span className="text-red-600">*</span></label><input id={`${audit.slug}-email`} name="email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]" /></div>
          <div><label htmlFor={`${audit.slug}-company`} className="block text-[13px] font-semibold">Firm Name <span className="text-red-600">*</span></label><input id={`${audit.slug}-company`} name="company_name" autoComplete="organization" value={companyName} onChange={(event) => setCompanyName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]" /></div>
          <div><label htmlFor={`${audit.slug}-url`} className="block text-[13px] font-semibold">Website URL <span className="text-slate-400">(optional)</span></label><input id={`${audit.slug}-url`} name="company_url" type="url" inputMode="url" autoComplete="url" value={companyUrl} onChange={(event) => setCompanyUrl(event.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3 text-[15px]" /></div>
        </>}

        {error && <p role="alert" className="text-[13px] text-red-600">{error}</p>}

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="glass-button w-full sm:w-auto" disabled={status === 'submitting'}>Back</button> : <span className="hidden sm:block" />}
          {step < 3
            ? <button type="button" onClick={next} className="glass-button glass-button--primary w-full sm:w-auto">{step === 2 ? 'Continue to results →' : 'Next'}</button>
            : <button type="button" onClick={submit} disabled={status === 'submitting'} className="glass-button glass-button--primary w-full sm:w-auto">{status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : 'Unlock my score & two-week plan →'}</button>}
        </div>
      </div>
    </div>
  )
}

function Choice({ active, onClick, children, type = 'radio', name }: { active: boolean; onClick: () => void; children: React.ReactNode; type?: 'radio' | 'checkbox'; name?: string }) {
  return (
    <label className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold transition-colors sm:w-auto ${active ? 'border-slate-900 bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
      <input type={type} name={name} checked={active} onChange={onClick} className="sr-only" />
      <span>{children}</span>
      <span aria-hidden="true" className={`text-[11px] transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}>✓</span>
    </label>
  )
}
