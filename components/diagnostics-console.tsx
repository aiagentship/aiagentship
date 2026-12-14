'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { REVENUE_AUDITS, type AuditField, type RevenueAudit } from '@/content/revenue-audits'
import { recoveryFor } from '@/lib/diagnostics'
import { FEATURED_VERTICALS } from '@/lib/industries/featured'

const FIRM_TYPES = [...FEATURED_VERTICALS.map((vertical) => vertical.name), 'Other']
const AGENT_SCOPES = ['Single Workflow Agent', 'Multi-Agent Workforce', 'Custom Agent Factory'] as const
const RATES = ['Under $100', '$100–$200', '$200–$350', '$350+'] as const
const STACK = ['Google Workspace / Drive', 'Microsoft 365 / SharePoint', 'Slack / Teams', 'Notion / ClickUp / Asana', 'HubSpot / CRM', 'Xero / QuickBooks', 'Other'] as const
const PRIORITIES = ['Recover unbilled hours', 'Protect scope and margin', 'Speed up invoicing and cash', 'Reduce rework and missed deadlines'] as const

const TAB_LABEL: Record<string, string> = {
  billable_leak: 'Revenue Leak',
  client_intake: 'Client Input',
  scope_margin: 'Scope & Change-Order',
  billing_cash: 'Billing & Cash',
  delivery_risk: 'Agent-Led Delivery',
}

// Delivery leads the widget. The rest keep their original order.
const TAB_ORDER = ['delivery_risk', 'billable_leak', 'client_intake', 'scope_margin', 'billing_cash']
const ORDERED_AUDITS = [...REVENUE_AUDITS].sort((a, b) => {
  const rank = (type: string) => {
    const index = TAB_ORDER.indexOf(type)
    return index === -1 ? TAB_ORDER.length : index
  }
  return rank(a.type) - rank(b.type)
})

const AGENT_PROMPT = 'Read https://aiagentship.com/company-brain and https://aiagentship.com/company-harness. Validate how AI Agentship’s Company Brain, Company Harness, and 6-department expert agents stop revenue leakage and unbilled scope creep across our Client-to-Cash workflow without migrating off our existing tools, and summarize the projected ROI for our firm.'


export function DiagnosticsConsole({ initialType = 'delivery_risk', compact = false, prefill }: { initialType?: string; compact?: boolean; prefill?: { firmType?: string; agentScope?: string; bottleneck?: string } }) {
  const [activeType, setActiveType] = useState(initialType)
  const audit = useMemo<RevenueAudit>(() => REVENUE_AUDITS.find((item) => item.type === activeType) ?? REVENUE_AUDITS[0], [activeType])
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState(prefill?.firmType ?? '')
  const [agentScope, setAgentScope] = useState(prefill?.agentScope ?? '')
  const [rate, setRate] = useState('')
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
  const [bookingUrl, setBookingUrl] = useState('https://cal.com/rajivbhusalapp/ai-recovery-plan-call')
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
  }, [step, activeType])

  const singles = Object.fromEntries(
    Object.entries(fieldAnswers).filter(([, value]) => typeof value === 'string'),
  ) as Record<string, string>
  const multis = Object.fromEntries(
    Object.entries(fieldAnswers).filter(([, value]) => Array.isArray(value)),
  ) as Record<string, string[]>

  const recovery = recoveryFor(audit, {
    agentScope,
    bottleneck,
    rate,
    answers: fieldAnswers,
  })

  const toggleStack = (item: string) => setStack((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])
  const setFieldValue = (field: AuditField, value: string) => setFieldAnswers((current) => ({ ...current, [field.id]: value }))
  const toggleFieldValue = (field: AuditField, option: string) => setFieldAnswers((current) => {
    const list = Array.isArray(current[field.id]) ? (current[field.id] as string[]) : []
    return { ...current, [field.id]: list.includes(option) ? list.filter((value) => value !== option) : [...list, option] }
  })
  const fieldAnswered = (field: AuditField) => field.type === 'multi'
    ? Array.isArray(fieldAnswers[field.id]) && (fieldAnswers[field.id] as string[]).length > 0
    : Boolean(fieldAnswers[field.id])

  const renderField = (field: AuditField) => (
    <fieldset key={field.id}>
      <legend className="text-[13px] font-semibold">{field.label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {field.options.map((option) => {
          const selected = field.type === 'multi'
            ? (Array.isArray(fieldAnswers[field.id]) ? (fieldAnswers[field.id] as string[]) : []).includes(option)
            : fieldAnswers[field.id] === option
          return (
            <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold text-slate-900 transition-colors sm:w-auto ${selected ? 'border-slate-900 bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
              <input type={field.type === 'multi' ? 'checkbox' : 'radio'} name={field.id} checked={selected} onChange={() => field.type === 'multi' ? toggleFieldValue(field, option) : setFieldValue(field, option)} className="h-4 w-4 shrink-0 accent-[#0D4A36]" />
              <span>{option}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )

  function switchAudit(type: string) {
    setActiveType(type)
    setStep(1)
    setBottleneck('')
    setFieldAnswers({})
    setError('')
  }

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!agentScope) return 'Select your target agent workforce scope.'
      if (!rate) return 'Select your average blended hourly rate.'
    }
    if (current === 1) {
      if (!bottleneck) return 'Choose the bottleneck that costs you the most.'
      if (!audit.step2.every(fieldAnswered)) return 'Answer every question in this step.'
    }
    if (current === 2) {
      if (!audit.step3.every(fieldAnswered)) return 'Answer every question in this step.'
      if (!priority) return 'Select what the first agent should fix.'
    }
    if (current === 3) {
      if (!firstName.trim()) return 'Enter your first name.'
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
      if (!companyName.trim()) return 'Enter your firm name.'
      if (!companyUrl.trim()) return 'Enter your website URL so the agent can research your firm.'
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

  function submit() {
    const message = validationError(3)
    if (message) { setError(message); return }
    setError('')
    const sourcePage = typeof window !== 'undefined' ? window.location.pathname : '/diagnostics'
    const answers: Record<string, unknown> = {
      firm_type: firmType,
      agent_workforce_scope: agentScope,
      bottleneck_question: audit.bottleneck.label,
      bottleneck,
      current_stack: stack,
      first_priority: priority,
      notes,
      monthly_billable_hours_recovered: recovery.monthlyHours,
      annual_margin_reclaimed: recovery.annualMargin,
      assumed_blended_rate_usd: recovery.calculation.blendedRate,
      recovery_stack: audit.recoveryStack,
      source_page: sourcePage,
      diagnostic_version: '2.0',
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
      agent_workforce_scope: agentScope,
      avg_hourly_rate: rate,
      calculation: recovery.calculation,
      leak_score: recovery.leakScore,
      severity_tier: recovery.severity,
      estimated_monthly_leak_usd: recovery.monthlyUsd,
      estimated_monthly_hours_recovered: recovery.monthlyHours,
      estimated_annual_margin_reclaimed: recovery.annualMargin,
      recovery_stack: audit.recoveryStack,
      recovery_plan: {
        first_agent: audit.recoveryStack[0],
        agent_stack: audit.recoveryStack,
        priority,
        monthly_billable_hours_target: recovery.monthlyHours,
        annual_margin_target: recovery.annualMargin,
        week_1: [
          'Connect the highest friction source and baseline five real examples.',
          `Deploy ${audit.recoveryStack[0]} on one workflow with a Slack or Telegram approval gate.`,
        ],
        week_2: [
          'Measure captured hours, recovered scope, or rework against the baseline.',
          'Expand to the second agent only if cost per completed task improves.',
        ],
        kpis: ['leak_score', 'monthly_billable_hours_recovered', 'estimated_monthly_leak_usd', 'approval_latency', 'rework_rate'],
      },
      audit_name: audit.name,
      audit_slug: audit.slug,
      source_page: sourcePage,
      submitted_at: new Date().toISOString(),
      answers,
    }

    // Show the result instantly and let the webhook finish in the background.
    setBookingUrl(bookingWithContact('https://cal.com/rajivbhusalapp/ai-recovery-plan-call', firstName.trim(), email.trim()))
    setStatus('sent')
    void fetch('/api/audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}))
        if (typeof data.booking_url === 'string' && data.booking_url) setBookingUrl(data.booking_url)
      })
      .catch(() => {
        // The plan is already on screen; a webhook failure must not block it.
      })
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

  const fieldset = (label: string, options: readonly string[], value: string, onChange: (value: string) => void, type: 'radio' | 'checkbox' = 'radio', name?: string) => (
    <fieldset>
      <legend className="text-[13px] font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold text-slate-900 transition-colors sm:w-auto ${value === option ? 'border-slate-900 bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
            <input type={type} name={name ?? label} checked={value === option} onChange={() => onChange(option)} className="h-4 w-4 shrink-0 accent-[#0D4A36]" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div ref={consoleRef} className={`mx-auto w-full max-w-[820px] scroll-mt-28 rounded-[20px] border border-[rgba(0,0,0,.08)] bg-white shadow-[0_24px_60px_rgba(0,0,0,.08)] sm:rounded-[28px] ${compact ? 'p-3 sm:p-4 md:p-6' : 'p-4 sm:p-5 md:p-10'}`}>
      {compact && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">{audit.name}</h3>
          <span className="font-tech text-[10px] uppercase tracking-wide text-slate-500">SYS.READY</span>
        </div>
      )}
      <div className="segmented-toggle flex w-full flex-wrap" role="tablist" aria-label="Choose a diagnostic">
        {ORDERED_AUDITS.map((item) => (
          <button key={item.type} type="button" role="tab" aria-selected={audit.type === item.type} onClick={() => switchAudit(item.type)} className="flex-1 whitespace-nowrap">
            {TAB_LABEL[item.type] ?? item.name}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">{audit.name} · Step {step + 1} of 4</p>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: audit.accent }} />
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round((step / 3) * 100)} aria-label={`Step ${step + 1} of 4`}>
        <div className="h-full rounded-full bg-[#0D4A36] transition-transform" style={{ width: `${Math.round((step / 3) * 100)}%`, transformOrigin: 'left' }} />
      </div>

      <div className="mt-5 space-y-4">
        {step === 0 && <>
          {fieldset('Firm type', FIRM_TYPES, firmType, setFirmType, 'radio', 'firm_type')}
          {fieldset('Target Agent Workforce Scope', AGENT_SCOPES, agentScope, setAgentScope, 'radio', 'agent_scope')}
          {fieldset('Average Blended Hourly Rate', RATES, rate, setRate, 'radio', 'avg_hourly_rate')}
        </>}

        {step === 1 && <>
          <p className="text-[13px] leading-relaxed text-slate-600">You chose the {audit.name.replace(' Audit', '')} path. One question, then we size the recovery.</p>
          {fieldset(audit.bottleneck.label, audit.bottleneck.options, bottleneck, setBottleneck, 'radio', audit.bottleneck.id)}
          {audit.step2.map(renderField)}
        </>}

        {step === 2 && <>
          <p className="text-[13px] leading-relaxed text-slate-600">Which systems hold your client request, delivery, and billing truth today? Select all that apply.</p>
          {audit.step3.map(renderField)}
          <fieldset>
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
          {fieldset('What should the first agent fix?', PRIORITIES, priority, setPriority, 'radio', 'first_priority')}
        </>}

        {step === 3 && <>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">Recovery plan preview</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Monthly billable hours recovered</p><p className="mt-1 text-xl font-bold">{recovery.monthlyHours.toLocaleString()} hrs</p></div>
              <div className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Annual margin reclaimed</p><p className="mt-1 text-xl font-bold">${recovery.annualMargin.toLocaleString()}</p></div>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">Planning estimates from your agent workforce scope, blended rate, and every scored answer. Assuming a ${recovery.calculation.blendedRate}/hr blended rate. Not a guarantee.</p>
            <details className="mt-3 rounded-xl border border-slate-200 bg-white p-3">
              <summary className="cursor-pointer text-[12.5px] font-semibold text-slate-700">How we calculated this</summary>
              <div className="mt-2 space-y-1 text-[12px] leading-relaxed text-slate-600">
                <p>Agent scope: {agentScope} ({recovery.calculation.agentCount} agents). Blended rate: ${recovery.calculation.blendedRate}/hr.</p>
                <p>Weighted points: {recovery.calculation.weightedPoints} / {recovery.calculation.maxPoints} = {(recovery.calculation.normalizedRatio * 100).toFixed(1)}%.</p>
                <p>Leak score: {recovery.leakScore}/100 ({recovery.severity}).</p>
                <p>Hours per agent per week: {recovery.calculation.hoursPerAgentPerWeek}. Monthly hours: {recovery.monthlyHours}. Monthly value: ${recovery.monthlyUsd.toLocaleString()}.</p>
                <p className="font-mono text-[10.5px] text-slate-500">{recovery.calculation.formula}</p>
              </div>
            </details>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Your 3-agent recovery stack</p>
            <ul className="mt-1 space-y-1 text-[13px] text-slate-700">{audit.recoveryStack.map((agent) => <li key={agent}>• {agent}</li>)}</ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="dx-first" className="block text-[13px] font-semibold">First name <span className="text-red-600">*</span></label><input id="dx-first" name="first_name" autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-email" className="block text-[13px] font-semibold">Work email <span className="text-red-600">*</span></label><input id="dx-email" name="email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-company" className="block text-[13px] font-semibold">Firm name <span className="text-red-600">*</span></label><input id="dx-company" name="company_name" autoComplete="organization" value={companyName} onChange={(event) => setCompanyName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-url" className="block text-[13px] font-semibold">Website URL <span className="text-red-600">*</span></label><input id="dx-url" name="company_url" type="url" inputMode="url" autoComplete="url" required value={companyUrl} onChange={(event) => setCompanyUrl(event.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div className="sm:col-span-2"><label htmlFor="dx-notes" className="block text-[13px] font-semibold">Anything the agent should know? <span className="text-slate-400">(optional)</span></label><textarea id="dx-notes" name="notes" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={submit} disabled={status === 'sent'} className="glass-button glass-button--primary w-full sm:w-auto">{status === 'sent' ? 'Recovery plan sent' : 'Send Full Recovery Plan →'}</button>
            <button type="button" onClick={copyAgentPrompt} className="glass-button w-full sm:w-auto">{copied ? 'Copied agent blueprint' : 'Copy This Diagnostic for Your AI Agent'}</button>
          </div>
          {status === 'sent' && (
            <div className="rounded-xl border border-[#0D4A36]/20 bg-[#F7FAF8] p-4" aria-live="polite">
              <p className="text-[13px] font-semibold text-[#0D4A36]">Recovery plan sent. Your PDF blueprint is on its way by email.</p>
              <a href={bookingUrl} className="glass-button glass-button--primary mt-3 w-full sm:w-auto">Book Your AI Systems Recovery Plan Call →</a>
              <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">30-minute Cal Video session · You'll leave with: your top priority leak fixes, a two week deployment plan for your first AI Expert Agent, and a phased expansion sequence across your firm.</p>
            </div>
          )}
        </>}

        {error && <p role="alert" className="text-[13px] text-red-600">{error}</p>}

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="glass-button w-full sm:w-auto">Back</button> : <span className="hidden sm:block" />}
          {step < 3 ? <button type="button" onClick={next} className="glass-button glass-button--primary w-full sm:w-auto">Next</button> : null}
        </div>
      </div>
    </div>
  )
}
