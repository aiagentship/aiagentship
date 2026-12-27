'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { REVENUE_AUDITS, type AuditField, type RevenueAudit } from '@/content/revenue-audits'
import { readinessFor } from '@/lib/diagnostics'
import { FEATURED_VERTICALS } from '@/lib/industries/featured'
import { BOOKING_URL } from '@/lib/offer'

const FIRM_TYPES = [...FEATURED_VERTICALS.map((vertical) => vertical.name), 'Other']
const FIRM_SIZES = ['1–10 people', '11–50 people', '51–200 people', '200+ people'] as const
const STACK = ['Google Workspace / Drive', 'Microsoft 365 / SharePoint', 'Slack / Teams', 'Notion / ClickUp / Asana', 'HubSpot / CRM', 'Xero / QuickBooks', 'Other'] as const
const PRIORITIES = ['Build the internal agent workspace', 'Launch the client-facing agent interface', 'Ship an agent-native app (MCP/WebMCP)', 'Get the decision foundation right first'] as const

const STEP_LABELS = ['About your firm', 'Throughput bottleneck', 'Client-facing layer', 'Your readiness plan']

const AGENT_PROMPT = 'Read https://aiagentship.com/what-we-ship/company-brain and https://aiagentship.com/what-we-ship/company-harness. Assess how AI-native our firm is on both sides: the internal systems that run our company and our external, client-facing operation. On the external side, ask how our clients interact with us today (agents, agent-produced work, an agent product they use, or a product their own agents can call), whether client agents can use us directly, and how our website, intake and documents support that. Use AI Agentship’s Company Brain, Company Harness, Agent Factory and Agentic Document Processing criteria, and summarize the throughput gap and the first AI-Native App we should build.'

const EMPTY_AUDIT: RevenueAudit = REVENUE_AUDITS[0]

export function DiagnosticsConsole({ initialType = 'ai_native_readiness', compact = false, prefill }: { initialType?: string; compact?: boolean; prefill?: { firmType?: string; agentScope?: string; bottleneck?: string } }) {
  const audit = useMemo<RevenueAudit>(() => REVENUE_AUDITS.find((item) => item.type === initialType) ?? EMPTY_AUDIT, [initialType])
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState(prefill?.firmType ?? '')
  const [firmSize, setFirmSize] = useState('')
  const [bottleneck, setBottleneck] = useState(prefill?.bottleneck ?? '')
  const [stack, setStack] = useState<string[]>([])
  const [fieldAnswers, setFieldAnswers] = useState<Record<string, string | string[]>>({})
  const [priority, setPriority] = useState('')
  const [notes, setNotes] = useState('')
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyUrl, setCompanyUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle')
  const [error, setError] = useState('')
  const [bookingUrl, setBookingUrl] = useState(BOOKING_URL)
  const [copied, setCopied] = useState(false)
  const consoleRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    const element = consoleRef.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    if (rect.top < 80 || rect.bottom > window.innerHeight) {
      element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
    }
  }, [step])

  const preview = useMemo(() => readinessFor(audit, {
    ...fieldAnswers,
    bottleneck,
    first_priority: priority,
    current_stack: stack,
  }), [audit, fieldAnswers, bottleneck, priority, stack])

  const toggleStack = (item: string) => setStack((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])
  const setFieldValue = (field: AuditField, value: string) => setFieldAnswers((current) => ({ ...current, [field.id]: value }))
  const fieldAnswered = (field: AuditField) => field.type === 'multi'
    ? Array.isArray(fieldAnswers[field.id]) && (fieldAnswers[field.id] as string[]).length > 0
    : Boolean(fieldAnswers[field.id])

  const renderField = (field: AuditField) => (
    <fieldset key={field.id} className="diagnostic-field">
      <legend className="text-[13px] font-semibold">{field.label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {field.options.map((option) => {
          const selected = fieldAnswers[field.id] === option
          return (
            <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold text-slate-900 transition-colors sm:w-auto ${selected ? 'border-[#0D4A36] bg-[#F1F7F3]' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
              <input type="radio" name={field.id} checked={selected} onChange={() => setFieldValue(field, option)} className="h-4 w-4 shrink-0 accent-[#0D4A36]" />
              <span>{option}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!firmSize) return 'Select your firm size.'
    }
    if (current === 1) {
      if (!bottleneck) return 'Choose where the readiness gap is biggest today.'
      if (!audit.step2.every(fieldAnswered)) return 'Answer every question in this step.'
    }
    if (current === 2) {
      if (!audit.step3.every(fieldAnswered)) return 'Answer every question in this step.'
      if (!priority) return 'Select what the first AI-Native App should be.'
    }
    if (current === 3) {
      if (!firstName.trim()) return 'Enter your first name.'
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
      if (!companyName.trim()) return 'Enter your firm name.'
      if (!companyUrl.trim()) return 'Enter your website URL so the report can reference your firm.'
    }
    return ''
  }

  function next() {
    const message = validationError(step)
    if (message) { setError(message); return }
    setError('')
    setStep((current) => Math.min(3, current + 1))
  }

  function bookingWithContact(base: string, name: string, mail: string) {
    try {
      const url = new URL(base)
      if (name) url.searchParams.set('name', name)
      if (mail) url.searchParams.set('email', mail)
      return url.toString()
    } catch {
      return base
    }
  }

  async function submit() {
    const message = validationError(3)
    if (message) { setError(message); return }
    if (status === 'submitting') return
    setError('')
    setStatus('submitting')
    const sourcePage = typeof window !== 'undefined' ? window.location.pathname : '/diagnostics'
    const answers: Record<string, unknown> = {
      firm_type: firmType,
      firm_size: firmSize,
      bottleneck_question: audit.bottleneck.label,
      bottleneck,
      current_stack: stack,
      first_priority: priority,
      notes,
      recovery_stack: audit.recoveryStack,
      source_page: sourcePage,
      diagnostic_version: '3.0',
    }
    for (const field of [...audit.step2, ...audit.step3]) {
      answers[field.id] = fieldAnswers[field.id] ?? (field.type === 'multi' ? [] : '')
    }
    const payload = {
      audit_type: audit.type,
      first_name: firstName.trim(),
      email: email.trim(),
      company_name: companyName.trim(),
      company_url: companyUrl.trim(),
      firm_type: firmType,
      firm_size: firmSize,
      readiness: preview,
      leak_score: preview.overallGap,
      severity_tier: preview.severity,
      recovery_stack: audit.recoveryStack,
      audit_name: audit.name,
      audit_slug: audit.slug,
      source_page: sourcePage,
      submitted_at: new Date().toISOString(),
      answers,
    }

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        setStatus('idle')
        setError(typeof data.error === 'string' ? data.error : 'We could not send your plan. Please try again.')
        return
      }
      setBookingUrl(typeof data.booking_url === 'string' && data.booking_url ? data.booking_url : bookingWithContact(BOOKING_URL, firstName.trim(), email.trim()))
      setStatus('sent')
    } catch {
      setStatus('idle')
      setError('We could not reach the server. Check your connection and try again.')
    }
  }

  async function copyAgentPrompt() {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const fieldset = (label: string, options: readonly string[], value: string, onChange: (value: string) => void, name?: string) => (
    <fieldset className="diagnostic-field">
      <legend className="text-[13px] font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold text-slate-900 transition-colors sm:w-auto ${value === option ? 'border-[#0D4A36] bg-[#F1F7F3]' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
            <input type="radio" name={name ?? label} checked={value === option} onChange={() => onChange(option)} className="h-4 w-4 shrink-0 accent-[#0D4A36]" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )

  const dimensionOrder = ['documents', 'data', 'decisions', 'delivery', 'client_interface', 'client_access'] as const
  const weakerLabel = preview.weakerHalf === 'both' ? 'Balanced' : preview.weakerHalf === 'external' ? 'External' : 'Internal'

  return (
    <div ref={consoleRef} className={`diagnostic-console mx-auto w-full max-w-[860px] scroll-mt-28 rounded-[20px] border border-[rgba(0,0,0,.08)] bg-white shadow-[0_24px_60px_rgba(0,0,0,.08)] sm:rounded-[28px] ${compact ? 'p-3 sm:p-4 md:p-6' : 'p-4 sm:p-5 md:p-10'}`}>
      {compact && (
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{audit.name}</h3>
            <p className="text-[12px] text-slate-500">Internal + external readiness · about 3 minutes</p>
          </div>
          <span className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">LIVE DIAGNOSTIC</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">{audit.name} · Step {step + 1} of 4 · {STEP_LABELS[step]}</p>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-[#0D4A36]" />{step === 3 ? 'Final step' : `${Math.round(((step + 1) / 4) * 100)}%`}</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(((step + 1) / 4) * 100)} aria-label={`Step ${step + 1} of 4`}>
        <div className="h-full rounded-full bg-[#0D4A36] transition-all duration-500 ease-out" style={{ width: `${Math.round(((step + 1) / 4) * 100)}%` }} />
      </div>

      <div key={step} className="diagnostic-step mt-5 space-y-5">
        {step === 0 && <>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Let’s find your throughput bottleneck.</h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Two quick facts, then we score where capacity is capped: the internal systems that run your firm and the external, client-facing layer your clients and their agents touch.</p>
          </div>
          {fieldset('Firm type', FIRM_TYPES, firmType, setFirmType, 'firm_type')}
          {fieldset('Firm size', FIRM_SIZES, firmSize, setFirmSize, 'firm_size')}
        </>}

        {step === 1 && <>
          <div>
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Part 1 of 2 · Throughput bottleneck & internal systems</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Where capacity is capped: partner review time, missing client inputs, scope creep, unbilled delivery. Then the systems behind your work: documents, data, decisions and delivery. Answer as your firm runs today, not as you plan to run it.</p>
          </div>
          {fieldset(audit.bottleneck.label, audit.bottleneck.options, bottleneck, (value) => setBottleneck(value), audit.bottleneck.id)}
          {audit.step2.map(renderField)}
        </>}

        {step === 2 && <>
          <div>
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Part 2 of 2 · Client-facing layer</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">The external half your clients and their agents touch: your AI-native UI, the agent interface, how requests arrive, and whether client agents can call you directly. Select your current stack too.</p>
          </div>
          {audit.step3.map(renderField)}
          <fieldset className="diagnostic-field">
            <legend className="text-[13px] font-semibold">Current core stack</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {STACK.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleStack(option)}
                  aria-pressed={stack.includes(option)}
                  className={`flex min-h-12 w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-[15px] font-semibold transition-colors ${stack.includes(option) ? 'border-[#0D4A36] bg-[#E7F0EB] text-[#0D4A36]' : 'border-slate-300 bg-white text-slate-900 hover:border-slate-900'}`}
                >
                  <span>{option}</span>
                  <span aria-hidden="true" className="text-base">{stack.includes(option) ? '✓' : '+'}</span>
                </button>
              ))}
            </div>
          </fieldset>
          {fieldset('What should the first AI-Native App be?', PRIORITIES, priority, (value) => setPriority(value), 'first_priority')}
        </>}

        {step === 3 && <>
          <div className="rounded-2xl border border-slate-200 bg-[#F7FAF8] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Your readiness snapshot</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">{preview.overallScore}<span className="text-base text-slate-500">/100 overall readiness</span></h3>
                <p className="mt-1 text-[13px] text-slate-600">Your weaker half is <strong className="text-slate-900">{weakerLabel}</strong>. First app: <strong className="text-[#0D4A36]">{preview.firstApp.name}</strong>.</p>
              </div>
              <span className="rounded-full border border-[#0D4A36]/25 bg-white px-3 py-1 text-[11px] font-semibold text-[#0D4A36]">{preview.severity} readiness gap</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Internal readiness</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">{preview.internalScore}<span className="text-sm font-medium text-slate-500">/100</span></p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#0D4A36]" style={{ width: `${preview.internalScore}%` }} /></div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">External readiness</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">{preview.externalScore}<span className="text-sm font-medium text-slate-500">/100</span></p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#0D4A36]" style={{ width: `${preview.externalScore}%` }} /></div>
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {dimensionOrder.map((key) => {
                const dim = preview.dimensions[key]
                return (
                  <div key={key} className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <div className="flex items-center justify-between gap-2"><p className="text-[11.5px] font-semibold text-slate-700">{dim.label}</p><span className="text-[11px] font-semibold text-slate-500">{dim.score}</span></div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full" style={{ width: `${dim.score}%`, background: dim.score >= 75 ? '#0D4A36' : dim.score >= 50 ? '#B7791F' : '#B42318' }} /></div>
                  </div>
                )
              })}
            </div>
            <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">Scored from your answers only, no external benchmark. Readiness = 100 − weighted gap. The full PDF covers throughput bottleneck, documents, data, decisions, delivery, your client-facing AI-native UI and agent access.</p>
            <div className="mt-3 rounded-xl border border-[#0D4A36]/20 bg-white p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Recommended first app</p>
              <p className="mt-1 text-[13.5px] font-semibold text-slate-900">{preview.firstApp.type}: {preview.firstApp.name}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">{preview.firstApp.why}</p>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-600"><strong>Agent interface:</strong> {preview.agentLadder.label}. {preview.agentLadder.next}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="dx-first" className="block text-[13px] font-semibold">First name <span className="text-red-600">*</span></label><input id="dx-first" name="first_name" autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-email" className="block text-[13px] font-semibold">Work email <span className="text-red-600">*</span></label><input id="dx-email" name="email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-company" className="block text-[13px] font-semibold">Firm name <span className="text-red-600">*</span></label><input id="dx-company" name="company_name" autoComplete="organization" value={companyName} onChange={(event) => setCompanyName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-url" className="block text-[13px] font-semibold">Website URL <span className="text-red-600">*</span></label><input id="dx-url" name="company_url" type="url" inputMode="url" autoComplete="url" required value={companyUrl} onChange={(event) => setCompanyUrl(event.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div className="sm:col-span-2"><label htmlFor="dx-notes" className="block text-[13px] font-semibold">Anything the report should know? <span className="text-slate-400">(optional)</span></label><textarea id="dx-notes" name="notes" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={submit} disabled={status !== 'idle'} className="glass-button glass-button--primary diagnostic-submit w-full sm:w-auto" aria-busy={status === 'submitting'}>
              {status === 'submitting' && <span className="diagnostic-spinner" aria-hidden="true" />}
              {status === 'submitting' ? 'Building your AI-Native Ops readiness plan…' : status === 'sent' ? 'Plan sent ✓' : 'Send my AI-Native Ops Readiness Plan →'}
            </button>
            <button type="button" onClick={copyAgentPrompt} className="glass-button w-full sm:w-auto">{copied ? 'Copied agent blueprint' : 'Copy This Diagnostic for Your AI Agent'}</button>
          </div>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}
          {status === 'sent' && (
            <div className="diagnostic-success rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-5" aria-live="polite">
              <div className="flex items-start gap-3">
                <span className="diagnostic-check" aria-hidden="true">✓</span>
                <div>
                  <p className="text-[15px] font-semibold text-[#0D4A36]">Your readiness plan is on its way.</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600">We are compiling your PDF and emailing it to <strong>{email.trim()}</strong>, usually within two minutes. It covers internal readiness, external readiness, the AI-native UI, agent access and your first 30-day plan.</p>
                </div>
              </div>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary mt-4 w-full sm:w-auto">Book your AI-Native App Scoping Call →</a>
              <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">30-minute call. You leave with the weaker half named, the first app scoped and the next app after it.</p>
            </div>
          )}
        </>}
      </div>

      {error && step < 3 && <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 && status !== 'sent' ? <button type="button" onClick={() => { setError(''); setStep(step - 1) }} className="glass-button w-full sm:w-auto">Back</button> : <span className="hidden sm:block" />}
        {step < 3 ? <button type="button" onClick={next} className="glass-button glass-button--primary w-full sm:w-auto">Next →</button> : null}
      </div>
    </div>
  )
}
