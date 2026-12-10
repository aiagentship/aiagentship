'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { REVENUE_AUDITS, type RevenueAudit } from '@/content/revenue-audits'
import { DIAGNOSTIC_ASSUMED_RATE, recoveryFor } from '@/lib/diagnostics'

const FIRM_TYPES = ['Agency / Creative / Marketing', 'Management / Strategy Consultancy', 'Accounting / Advisory / Legal', 'IT / Engineering Services'] as const
const AGENT_SCOPES = ['Single Workflow Agent', 'Multi-Agent Workforce', 'Custom Agent Factory'] as const
const STACK = ['Google Workspace / Drive', 'Microsoft 365 / SharePoint', 'Slack / Teams', 'Notion / ClickUp / Asana', 'HubSpot / CRM', 'Xero / QuickBooks'] as const

const TAB_LABEL: Record<string, string> = {
  billable_leak: 'Billable-Hour Leak',
  client_intake: 'Client Intake',
  scope_margin: 'Scope & Margin',
  delivery_risk: 'Delivery Risk',
}

const AGENT_PROMPT = 'Read https://aiagentship.com/company-brain and https://aiagentship.com/company-harness. Validate how AI Agentship’s Company Brain, Company Harness, and 6-department expert agents stop billable-hour leakage and unbilled scope creep across our Client-to-Cash workflow without migrating off our existing tools, and summarize the projected ROI for our firm.'


export function DiagnosticsConsole({ initialType = 'billable_leak', compact = false, prefill }: { initialType?: string; compact?: boolean; prefill?: { firmType?: string; agentScope?: string; bottleneck?: string } }) {
  const [activeType, setActiveType] = useState(initialType)
  const audit = useMemo<RevenueAudit>(() => REVENUE_AUDITS.find((item) => item.type === activeType) ?? REVENUE_AUDITS[0], [activeType])
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState(prefill?.firmType ?? '')
  const [agentScope, setAgentScope] = useState(prefill?.agentScope ?? '')
  const [bottleneck, setBottleneck] = useState(prefill?.bottleneck ?? '')
  const [stack, setStack] = useState<string[]>([])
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

  const recovery = recoveryFor(audit, agentScope, bottleneck)

  const toggleStack = (item: string) => setStack((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])

  function switchAudit(type: string) {
    setActiveType(type)
    setStep(1)
    setBottleneck('')
    setError('')
  }

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!agentScope) return 'Select your target agent workforce scope.'
    }
    if (current === 1 && !bottleneck) return 'Choose the bottleneck that costs you the most.'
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

  async function submit() {
    const message = validationError(3)
    if (message) { setError(message); return }
    setError('')
    setStatus('submitting')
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
          agent_workforce_scope: agentScope,
          avg_hourly_rate: `Assumed $${DIAGNOSTIC_ASSUMED_RATE}/hr`,
          leak_score: recovery.leakScore,
          severity_tier: recovery.severity,
          estimated_monthly_leak_usd: Math.round(recovery.annualMargin / 12),
          answers: {
            bottleneck_question: audit.bottleneck.label,
            bottleneck,
            current_stack: stack,
            monthly_billable_hours_recovered: recovery.monthlyHours,
            annual_margin_reclaimed: recovery.annualMargin,
            assumed_blended_rate_usd: DIAGNOSTIC_ASSUMED_RATE,
            recovery_stack: audit.recoveryStack,
          },
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Submission failed. Please try again.')
      if (typeof data.booking_url === 'string' && data.booking_url) setBookingUrl(data.booking_url)
      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.')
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

  const fieldset = (label: string, options: readonly string[], value: string, onChange: (value: string) => void, type: 'radio' | 'checkbox' = 'radio', name?: string) => (
    <fieldset>
      <legend className="text-[13px] font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold transition-colors sm:w-auto ${value === option ? 'border-slate-900 bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
            <input type={type} name={name ?? label} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
            <span>{option}</span>
            <span aria-hidden="true" className={`text-[11px] ${value === option ? 'opacity-100' : 'opacity-0'}`}>✓</span>
          </label>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div ref={consoleRef} className={`mx-auto w-full max-w-[820px] scroll-mt-28 rounded-[28px] border border-[rgba(0,0,0,.08)] bg-white shadow-[0_24px_60px_rgba(0,0,0,.08)] ${compact ? 'p-4 md:p-6' : 'p-5 md:p-10'}`}>
      <div className="segmented-toggle flex w-full flex-wrap" role="tablist" aria-label="Choose a diagnostic">
        {REVENUE_AUDITS.map((item) => (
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
        </>}

        {step === 1 && <>
          <p className="text-[13px] leading-relaxed text-slate-600">You chose the {audit.name.replace(' Audit', '')} path. One question, then we size the recovery.</p>
          {fieldset(audit.bottleneck.label, audit.bottleneck.options, bottleneck, setBottleneck, 'radio', audit.bottleneck.id)}
        </>}

        {step === 2 && <>
          <p className="text-[13px] leading-relaxed text-slate-600">Which systems hold your client request, delivery, and billing truth today? Select all that apply.</p>
          <fieldset>
            <legend className="text-[13px] font-semibold">Current core stack</legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {STACK.map((option) => (
                <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold transition-colors sm:w-auto ${stack.includes(option) ? 'border-slate-900 bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
                  <input type="checkbox" name="current_stack" checked={stack.includes(option)} onChange={() => toggleStack(option)} className="sr-only" />
                  <span>{option}</span>
                  <span aria-hidden="true" className={`text-[11px] ${stack.includes(option) ? 'opacity-100' : 'opacity-0'}`}>✓</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>}

        {step === 3 && <>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">Recovery plan preview</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Monthly billable hours recovered</p><p className="mt-1 text-xl font-bold">{recovery.monthlyHours.toLocaleString()} hrs</p></div>
              <div className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Annual margin reclaimed</p><p className="mt-1 text-xl font-bold">${recovery.annualMargin.toLocaleString()}</p></div>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">Planning estimates from team size and the bottleneck you selected, assuming a ${DIAGNOSTIC_ASSUMED_RATE}/hr blended rate. Not a guarantee.</p>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Your 3-agent recovery stack</p>
            <ul className="mt-1 space-y-1 text-[13px] text-slate-700">{audit.recoveryStack.map((agent) => <li key={agent}>• {agent}</li>)}</ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="dx-first" className="block text-[13px] font-semibold">First name <span className="text-red-600">*</span></label><input id="dx-first" name="first_name" autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-email" className="block text-[13px] font-semibold">Work email <span className="text-red-600">*</span></label><input id="dx-email" name="email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-company" className="block text-[13px] font-semibold">Firm name <span className="text-red-600">*</span></label><input id="dx-company" name="company_name" autoComplete="organization" value={companyName} onChange={(event) => setCompanyName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-url" className="block text-[13px] font-semibold">Website URL <span className="text-slate-400">(optional)</span></label><input id="dx-url" name="company_url" type="url" inputMode="url" autoComplete="url" value={companyUrl} onChange={(event) => setCompanyUrl(event.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3" /></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={submit} disabled={status === 'submitting'} className="glass-button glass-button--primary w-full sm:w-auto">{status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : 'Send Full Recovery Plan & Book Your Call →'}</button>
            <button type="button" onClick={copyAgentPrompt} className="glass-button w-full sm:w-auto">{copied ? 'Copied agent blueprint' : 'Copy This Diagnostic for Your AI Agent'}</button>
          </div>
          {status === 'sent' && (
            <div className="rounded-xl border border-[#0D4A36]/20 bg-[#F7FAF8] p-4" aria-live="polite">
              <p className="text-[13px] font-semibold text-[#0D4A36]">Recovery plan sent. Your PDF blueprint is on its way by email.</p>
              <a href={bookingUrl} className="glass-button glass-button--primary mt-3 w-full sm:w-auto">Book Your AI Systems Recovery Plan Call →</a>
              <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">30-minute Cal Video session · You’ll leave with: your top priority leak fixes, a one week deployment plan for your first AI Expert Agent, and a phased expansion sequence across your firm.</p>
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
