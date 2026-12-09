'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { RevenueAudit } from '@/content/revenue-audits'

const TEAM_SIZES = ['1–5', '6–20', '21–50', '50+'] as const
const TEAM_MIDPOINT: Record<string, number> = { '1–5': 3, '6–20': 13, '21–50': 35, '50+': 75 }
const RATE_OPTIONS = ['Under $100', '$100-$200', '$200-$350', '$350+'] as const
const RATE_MIDPOINT: Record<string, number> = { 'Under $100': 75, '$100-$200': 150, '$200-$350': 275, '$350+': 425 }

type Result = {
  score: number
  severity: 'High' | 'Moderate' | 'Low'
  patterns: string[]
  estimate: string
  bookingUrl: string
}

const severityFor = (score: number): Result['severity'] => score >= 70 ? 'High' : score >= 45 ? 'Moderate' : 'Low'

function estimateFor(estimator: RevenueAudit['estimator'], score: number, teamSize: string, rate: string): string {
  const people = TEAM_MIDPOINT[teamSize] ?? 5
  if (estimator === 'revenue') {
    const hourly = RATE_MIDPOINT[rate] ?? 150
    const leakHours = 0.4 + (score / 100) * 1.2
    const low = Math.round((people * hourly * 4.33 * leakHours) / 100) * 100
    const high = Math.round((low * 1.8) / 100) * 100
    return `$${low.toLocaleString()} to $${high.toLocaleString()} per month`
  }
  if (estimator === 'rework') {
    const hours = Math.round(people * 4.33 * (0.5 + (score / 100) * 1.5))
    return `${hours} rework hours per month`
  }
  const days = Math.round(1 + (score / 100) * 8)
  return `Up to ${days} days of avoidable delay per engagement`
}

export function RevenueAuditQuiz({ audit }: { audit: RevenueAudit }) {
  const [companyName, setCompanyName] = useState('')
  const [website, setWebsite] = useState('')
  const [teamSize, setTeamSize] = useState('')
  const [rate, setRate] = useState('')
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle')
  const [result, setResult] = useState<Result | null>(null)

  const maxScore = audit.questions.length * 3
  const answeredCount = useMemo(() => audit.questions.filter((question) => answers[question.id] !== undefined).length, [answers, audit.questions])

  function validate(): string {
    if (!companyName.trim()) return 'Enter your company or firm name.'
    if (!website.trim()) return 'Enter your company website.'
    if (!teamSize) return 'Select your team size.'
    if (audit.estimator === 'revenue' && !rate) return 'Select your average blended rate.'
    if (answeredCount < audit.questions.length) return 'Answer every diagnostic question.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
    return ''
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = validate()
    if (message) { setError(message); return }
    setError('')
    setStatus('submitting')

    const total = audit.questions.reduce((sum, question) => sum + (answers[question.id] ?? 0), 0)
    const score = Math.round((total / maxScore) * 100)
    const counts = new Map<string, number>()
    for (const question of audit.questions) {
      const option = question.options[answers[question.id]]
      if (option?.pattern) counts.set(option.pattern, (counts.get(option.pattern) ?? 0) + 1)
    }
    const patterns = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([pattern]) => pattern)
    const severity = severityFor(score)
    const estimate = estimateFor(audit.estimator, score, teamSize, rate)

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audit_type: audit.type,
          source_page: typeof window !== 'undefined' ? window.location.pathname : `/audits/${audit.slug}`,
          company_name: companyName.trim(),
          website_url: website.trim(),
          email: email.trim(),
          team_size: teamSize,
          answers: {
            diagnostic_answers: answers,
            leak_score: score,
            severity,
            top_patterns: patterns,
            planning_estimate: estimate,
            estimated_blended_rate: audit.estimator === 'revenue' ? rate : undefined,
            first_agent: audit.agentName,
          },
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Submission failed. Please try again.')
      setResult({ score, severity, patterns, estimate, bookingUrl: typeof data.booking_url === 'string' && data.booking_url ? data.booking_url : 'https://cal.com/rajivbhusalapp/scopingcall' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.')
    } finally {
      setStatus('idle')
    }
  }

  if (result) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8" aria-live="polite">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="section-eyebrow">{audit.name} · Result</span>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-.02em]">{audit.resultLead} {result.severity} {audit.name.replace(' Audit', '')} Score.</h3>
          </div>
          <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50">
            <span className="text-2xl font-bold">{result.score}</span>
            <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-500">of 100</span>
          </div>
        </div>

        <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">Your responses point to {result.patterns.length ? result.patterns.join(', ').toLowerCase() : 'operational friction'} as the main drivers. {audit.short}</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Planning estimate</p><p className="mt-1 text-base font-semibold">{result.estimate}</p><p className="mt-1 text-[11px] text-slate-500">Derived from your score, team size, and answers. Not a guarantee.</p></div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">First agent to deploy</p><p className="mt-1 text-base font-semibold">{audit.agentName}</p><p className="mt-1 text-[12px] text-slate-500">{audit.agentRole}</p></div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Top patterns</p>
          <ul className="mt-2 space-y-1 text-[13.5px] text-muted-foreground">{result.patterns.map((pattern) => <li key={pattern}>• {pattern}</li>)}</ul>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">14-day recovery plan</p>
          <ol className="mt-2 space-y-1 text-[13.5px] leading-relaxed text-muted-foreground">
            <li>1. Confirm the leak with 5 real examples from the last 30 days.</li>
            <li>2. Deploy {audit.agentName} on one workflow with cited outputs and a Slack or Telegram gate.</li>
            <li>3. Measure captured hours, recovered scope, or rework reduction, then expand.</li>
          </ol>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link href={result.bookingUrl} className="glass-button glass-button--primary">Book a Scoping Call →</Link>
          <Link href="/pricing" className="glass-button">See {audit.paidNextStep} →</Link>
          <button type="button" onClick={() => setResult(null)} className="glass-button">Run another audit</button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <div><label htmlFor={`${audit.slug}-company`} className="block text-sm font-semibold">Company or firm name <span className="text-red-600">*</span></label><input id={`${audit.slug}-company`} name="company_name" autoComplete="organization" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="glass-input mt-2 w-full px-4 py-3" /></div>
        <div><label htmlFor={`${audit.slug}-website`} className="block text-sm font-semibold">Company website <span className="text-red-600">*</span></label><input id={`${audit.slug}-website`} name="website_url" type="url" inputMode="url" autoComplete="url" required value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-2 w-full px-4 py-3" /></div>
        <div><label htmlFor={`${audit.slug}-team`} className="block text-sm font-semibold">Team size <span className="text-red-600">*</span></label><select id={`${audit.slug}-team`} name="team_size" required value={teamSize} onChange={(e) => setTeamSize(e.target.value)} className="glass-input mt-2 w-full px-3 py-3"><option value="">Select team size</option>{TEAM_SIZES.map((size) => <option key={size} value={size}>{size}</option>)}</select></div>
        {audit.estimator === 'revenue' && <div><label htmlFor={`${audit.slug}-rate`} className="block text-sm font-semibold">Average blended hourly rate <span className="text-red-600">*</span></label><select id={`${audit.slug}-rate`} name="blended_rate" required value={rate} onChange={(e) => setRate(e.target.value)} className="glass-input mt-2 w-full px-3 py-3"><option value="">Select a range</option>{RATE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}</select></div>}
      </div>

      <div className="mt-8 space-y-6">
        {audit.questions.map((question, index) => (
          <fieldset key={question.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <legend className="px-1 text-[13.5px] font-semibold text-slate-800">{index + 1}. {question.prompt}</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {question.options.map((option, optionIndex) => (
                <label key={option.label} className={`flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2 text-[13px] leading-snug transition-colors ${answers[question.id] === optionIndex ? 'border-slate-900 bg-slate-50 font-semibold' : 'border-slate-200 hover:border-slate-400'}`}>
                  <input type="radio" name={question.id} value={optionIndex} checked={answers[question.id] === optionIndex} onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} className="mt-0.5" />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <label htmlFor={`${audit.slug}-email`} className="block text-sm font-semibold">Work email <span className="text-red-600">*</span></label>
        <input id={`${audit.slug}-email`} name="email" type="email" autoComplete="email" spellCheck={false} required value={email} onChange={(e) => setEmail(e.target.value)} className="glass-input mt-2 w-full px-4 py-3" />
        <p className="mt-2 text-[12px] text-slate-500">Your personalized result and next step are shown here. We may email a copy. We never sell your data.</p>
      </div>

      {error && <p role="alert" className="mt-4 text-[14px] text-red-600">{error}</p>}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] text-slate-500">{answeredCount} of {audit.questions.length} questions answered</p>
        <button type="submit" disabled={status === 'submitting'} className="glass-button glass-button--primary">{status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : audit.cta}</button>
      </div>
    </form>
  )
}
