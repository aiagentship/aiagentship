'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { REVENUE_AUDITS, type RevenueAudit } from '@/content/revenue-audits'
import { readinessFor } from '@/lib/diagnostics'
import { BOOKING_URL } from '@/lib/offer'

const FIRM_TYPES = [
  'Management & Boutique Consulting Firms',
  'Accounting, Tax & Bookkeeping Firms',
  'Law Firms & Legal Operations',
  'Marketing, Creative & Growth Agencies',
  'Regulatory Compliance & Advisory Firms',
  'Recruitment & Executive Search Firms',
  'M&A, PE & Due Diligence Advisory',
] as const

const TEAM_SIZES = ['1–10 people', '11–50 people', '51–200 people', '200+ people'] as const
const BILLING_MODELS = ['Fixed-Fee SOWs', 'Monthly Retainers', 'Hourly / Time & Materials', 'RFP / Tender-Driven'] as const
const APPROVAL_CHANNELS = ['Slack', 'Microsoft Teams', 'Telegram', 'Email'] as const

const BOTTLENECK_OPTIONS = [
  'Partner bandwidth: senior leaders cannot review drafts or scope new deals any faster.',
  'Intake & onboarding: projects stall waiting on client files, access, and missing answers.',
  'Bid & proposal capacity: we pass on RFPs/tenders because assembling responses takes too long.',
  'Junior rework & QA: associates spend days fixing formatting, citations, and math errors.',
] as const

const ROUTING_OPTIONS = ['Under 5 hrs/wk', '5–12 hrs/wk', '12–20 hrs/wk', '20+ hrs/wk'] as const

const WORKPAPER_OPTIONS = [
  'Fixed in the doc, forgotten next week (zero compounding memory)',
  'Mentioned in Slack/email, rarely added to SOPs',
  'Captured into versioned playbooks and QA checklists',
] as const

const BLOCKER_OPTIONS = [
  'Fear of hallucinations or unverified math on client deliverables',
  'Client confidentiality, compliance, or data residency rules',
  'No control over what AI sends externally to clients',
  'Agents forget our rules and repeat the same mistakes',
] as const

const AI_READINESS_OPTIONS = [
  'Team uses Claude, ChatGPT, or Copilot manually (lots of copy-pasting)',
  'We built basic zaps/scripts, but they break on messy documents',
  'No formal AI workflows deployed yet',
] as const

const INTERACTION_OPTIONS = [
  'Unstructured: emails, calls, messy PDFs, no system',
  'Structured intake portal, but manual triage still bottlenecks delivery',
  'Agent-ready: llms.txt, agents.txt, MCP/WebMCP actions available',
] as const

const STEP_LABELS = [
  'Firm Profile & Commercial Model',
  'Throughput Bottleneck & Capacity Leak',
  'Governance, Stack & Approval Gates',
  'External Legibility & Blueprint',
]

const AGENT_PROMPT = 'Read https://aiagentship.com/what-we-ship/company-brain and https://aiagentship.com/what-we-ship/company-harness. Assess how AI-native our firm is on both sides: the internal systems that run our company and our external, client-facing operation. On the external side, ask how our clients interact with us today (agents, agent-produced work, an agent product they use, or a product their own agents can call), whether client agents can use us directly, and how our website, intake and documents support that. Use AI Agentship’s Company Brain, Company Harness, Agent Factory and Agentic Document Processing criteria, and summarize the throughput gap and the first Agent Job we should deploy.'

const EMPTY_AUDIT: RevenueAudit = REVENUE_AUDITS[0]

export function DiagnosticsConsole({ initialType = 'ai_native_readiness', compact = false, prefill }: { initialType?: string; compact?: boolean; prefill?: { firmType?: string; agentScope?: string; bottleneck?: string } }) {
  const audit = useMemo<RevenueAudit>(() => REVENUE_AUDITS.find((item) => item.type === initialType) ?? EMPTY_AUDIT, [initialType])
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState(prefill?.firmType ?? '')
  const [teamSize, setTeamSize] = useState('')
  const [billingModel, setBillingModel] = useState('')
  const [throughputBottleneck, setThroughputBottleneck] = useState(prefill?.bottleneck ?? '')
  const [partnerRoutingLoad, setPartnerRoutingLoad] = useState('')
  const [workpaperQuality, setWorkpaperQuality] = useState('')
  const [biggestBlocker, setBiggestBlocker] = useState('')
  const [approvalChannel, setApprovalChannel] = useState('')
  const [aiAgentReadiness, setAiAgentReadiness] = useState('')
  const [externalClientInteraction, setExternalClientInteraction] = useState('')
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyUrl, setCompanyUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle')
  const [error, setError] = useState('')
  const [bookingUrl, setBookingUrl] = useState(BOOKING_URL)
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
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

  const answers = useMemo(() => ({
    firm_type: firmType,
    firm_size: teamSize,
    billing_model: billingModel,
    throughput_bottleneck: throughputBottleneck,
    partner_routing_load: partnerRoutingLoad,
    workpaper_quality: workpaperQuality,
    biggest_blocker: biggestBlocker,
    approval_channel: approvalChannel,
    ai_agent_readiness: aiAgentReadiness,
    external_client_interaction: externalClientInteraction,
  }), [firmType, teamSize, billingModel, throughputBottleneck, partnerRoutingLoad, workpaperQuality, biggestBlocker, approvalChannel, aiAgentReadiness, externalClientInteraction])

  const preview = useMemo(() => readinessFor(audit, answers), [audit, answers])

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!teamSize) return 'Select your team size.'
      if (!billingModel) return 'Select your billing model.'
    }
    if (current === 1) {
      if (!throughputBottleneck) return 'Select your primary delivery bottleneck.'
      if (!partnerRoutingLoad) return 'Select partner routing load.'
      if (!workpaperQuality) return 'Select how corrections are captured.'
    }
    if (current === 2) {
      if (!biggestBlocker) return 'Select the biggest blocker to AI execution.'
      if (!approvalChannel) return 'Select your primary approval channel.'
      if (!aiAgentReadiness) return 'Select your current AI & agent readiness.'
    }
    if (current === 3) {
      if (!externalClientInteraction) return 'Select how clients interact with your firm.'
      if (!firstName.trim()) return 'Enter your first name.'
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
      if (!companyUrl.trim()) return 'Enter your website URL.'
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
    const payload = {
      audit_type: audit.type,
      first_name: firstName.trim(),
      email: email.trim(),
      company_name: companyName.trim() || companyUrl.trim(),
      company_url: companyUrl.trim(),
      firm_type: firmType,
      firm_size: teamSize,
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
        setError(typeof data.error === 'string' ? data.error : 'We could not send your blueprint. Please try again.')
        return
      }
      setBookingUrl(typeof data.booking_url === 'string' && data.booking_url ? data.booking_url : bookingWithContact(BOOKING_URL, firstName.trim(), email.trim()))
      setStatus('sent')
      setSent(true)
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

  const fieldset = (label: string, options: readonly string[], value: string, onChange: (value: string) => void) => (
    <fieldset className="diagnostic-field">
      <legend className="text-[13px] font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => {
          const selected = value === option
          return (
            <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold text-slate-900 transition-colors sm:w-auto ${selected ? 'border-[#0D4A36] bg-[#F1F7F3]' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
              <input type="radio" name={label} checked={selected} onChange={() => onChange(option)} className="h-4 w-4 shrink-0 accent-[#0D4A36]" />
              <span>{option}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )

  const liveCalc = () => {
    if (!partnerRoutingLoad) return null
    return (
      <div className="rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-4" aria-live="polite">
        <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Live throughput estimate</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-500">Trapped partner capacity</p>
            <p className="text-xl font-bold text-slate-900">${preview.trappedPartnerCapacityDollars.toLocaleString()}<span className="text-xs font-medium text-slate-500">/yr</span></p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-500">Prescribed Agent Job</p>
            <p className="text-sm font-semibold text-[#0D4A36]">{preview.firstApp.name}</p>
          </div>
        </div>
      </div>
    )
  }

  const summaryCard = (
    <div className="rounded-2xl border border-slate-200 bg-[#F7FAF8] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Your throughput snapshot</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight">
            ${preview.trappedPartnerCapacityDollars.toLocaleString()}<span className="text-base text-slate-500">/yr trapped partner capacity</span>
          </h3>
          <p className="mt-1 text-[13px] text-slate-600">
            Internal Ops <strong className="text-slate-900">{preview.internalOpsScore}/100</strong> · External Legibility <strong className="text-slate-900">{preview.externalLegibilityScore}/100</strong> · {preview.severity} gap
          </p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Prescribed first Agent Job</p>
          <p className="mt-1 text-[13.5px] font-semibold text-slate-900">{preview.prescribedFirstDeployment.step2.split('.')[0]}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{preview.prescribedFirstDeployment.step3.split('—')[0]}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Agent interface</p>
          <p className="mt-1 text-[13.5px] font-semibold text-slate-900">{preview.agentLadder.label}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{preview.agentLadder.next}</p>
        </div>
      </div>
    </div>
  )

  return (
    <div ref={consoleRef} className={`diagnostic-console mx-auto w-full max-w-[860px] scroll-mt-28 rounded-[20px] border border-[rgba(0,0,0,.08)] bg-white shadow-[0_24px_60px_rgba(0,0,0,.08)] sm:rounded-[28px] ${compact ? 'p-3 sm:p-4 md:p-6' : 'p-4 sm:p-5 md:p-10'}`}>
      {compact && (
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{audit.name}</h3>
            <p className="text-[12px] text-slate-500">Private AI knowledge workers + domain-specific harness, installed inside your firm · about 3 minutes</p>
          </div>
          <span className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">LIVE DIAGNOSTIC</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">{audit.name} · Step {step + 1} of 4 · {STEP_LABELS[step]}</p>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-[#0D4A36]" />{step === 3 ? 'Final step' : `${Math.round(((step + 1) / 4) * 100)}%`}</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(((step + 1) / 4) * 100)} aria-label={`Step ${step + 1} of 4`}>
        <div className="h-full rounded-full bg-[#0D4A36] transition-all duration-500 ease-out" style={{ width: `${Math.round(((step + 1) / 4) * 100)}%` }}></div>
      </div>

      <div key={step} className="diagnostic-step mt-5 space-y-5">
        {step === 0 && <>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Let’s find your throughput bottleneck.</h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">We install private AI knowledge workers and domain-specific harnesses inside your firm’s infrastructure. Two quick facts, then we score where capacity is capped and prescribe your first Agent Job.</p>
          </div>
          {fieldset('Firm type', FIRM_TYPES, firmType, setFirmType)}
          <div className="grid gap-3 sm:grid-cols-2 mt-4">
            {fieldset('Team size', TEAM_SIZES, teamSize, setTeamSize)}
            {fieldset('Primary billing model', BILLING_MODELS, billingModel, setBillingModel)}
          </div>
        </>}

        {step === 1 && <>
          <div>
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Part 1 of 2 · Throughput Bottleneck & Capacity Leak</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Where is your firm’s throughput capped today? These answers drive your prescribed first Agent Job MCP deployment.</p>
          </div>
          {fieldset('If you signed 3 new flagship clients tomorrow, what breaks first?', BOTTLENECK_OPTIONS, throughputBottleneck, setThroughputBottleneck)}
          {fieldset('Partner routing load (hours/week)', ROUTING_OPTIONS, partnerRoutingLoad, setPartnerRoutingLoad)}
          {liveCalc()}
          {fieldset('When a partner spots a mistake in a draft, where does that correction go?', WORKPAPER_OPTIONS, workpaperQuality, setWorkpaperQuality)}
        </>}

        {step === 2 && <>
          <div>
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Part 2 of 2 · Governance, Stack & Approval Gates</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">How does your team approve work and use AI today? These answers configure your HITL card and MCP delivery path.</p>
          </div>
          {fieldset('Biggest blocker to AI execution', BLOCKER_OPTIONS, biggestBlocker, setBiggestBlocker)}
          {fieldset('Primary approval channel', APPROVAL_CHANNELS, approvalChannel, setApprovalChannel)}
          {fieldset('Current AI & agent readiness', AI_READINESS_OPTIONS, aiAgentReadiness, setAiAgentReadiness)}
        </>}

        {step === 3 && <>
          <div>
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Step 4 of 4 · External Legibility & Blueprint</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">One final question on how clients meet you, then your blueprint is ready.</p>
          </div>
          {fieldset('How do clients and prospects interact with your firm?', INTERACTION_OPTIONS, externalClientInteraction, setExternalClientInteraction)}

          {summaryCard}

          <div className="grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="dx-first" className="block text-[13px] font-semibold">First name <span className="text-red-600">*</span></label><input id="dx-first" name="first_name" autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-email" className="block text-[13px] font-semibold">Work email <span className="text-red-600">*</span></label><input id="dx-email" name="email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-company" className="block text-[13px] font-semibold">Firm name <span className="text-slate-400">(optional)</span></label><input id="dx-company" name="company_name" autoComplete="organization" value={companyName} onChange={(event) => setCompanyName(event.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
            <div><label htmlFor="dx-url" className="block text-[13px] font-semibold">Website URL <span className="text-red-600">*</span></label><input id="dx-url" name="company_url" type="url" inputMode="url" autoComplete="url" required value={companyUrl} onChange={(event) => setCompanyUrl(event.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3" /></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={submit} disabled={status !== 'idle'} className="glass-button glass-button--primary diagnostic-submit w-full sm:w-auto" aria-busy={status === 'submitting'}>
              {status === 'submitting' && <span className="diagnostic-spinner" aria-hidden="true" />}
              {status === 'submitting' ? 'Building your Agent Job blueprint…' : status === 'sent' ? 'Blueprint sent ✓' : 'Generate My Agent Job Blueprint →'}
            </button>
            <button type="button" onClick={copyAgentPrompt} className="glass-button w-full sm:w-auto">{copied ? 'Copied agent blueprint' : 'Copy This Diagnostic for Your AI Agent'}</button>
          </div>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}
          {sent && (
            <div className="diagnostic-success rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-5" aria-live="polite">
              <div className="flex items-start gap-3">
                <span className="diagnostic-check" aria-hidden="true">✓</span>
                <div>
                  <p className="text-[15px] font-semibold text-[#0D4A36]">Your blueprint is on its way.</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600">We are compiling your Throughput & Agent Job Blueprint PDF and emailing it to <strong>{email.trim()}</strong>, usually within two minutes.</p>
                </div>
              </div>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary mt-4 w-full sm:w-auto">Book your Agent Job Scoping Call →</a>
              <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">30-minute call with a Forward-Deployed Architect. You leave with the first Agent Job scoped and the 30-day plan agreed.</p>
            </div>
          )}
        </>}
      </div>

      {error && step < 3 && <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 && !sent ? <button type="button" onClick={() => { setError(''); setStep(step - 1) }} className="glass-button w-full sm:w-auto">Back</button> : <span className="hidden sm:block" />}
        {step < 3 ? <button type="button" onClick={next} className="glass-button glass-button--primary w-full sm:w-auto">Next →</button> : null}
      </div>
    </div>
  )
}