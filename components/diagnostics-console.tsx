'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { REVENUE_AUDITS, type AuditField, type RevenueAudit } from '@/content/revenue-audits'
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

const PRICING_AND_REALIZATION = [
  'Fixed-Fee SOWs — 90%+ realization (tight)',
  'Fixed-Fee SOWs — 80–90% (mild leakage)',
  'Fixed-Fee SOWs — 70–80% (heavy write-downs)',
  'Fixed-Fee SOWs — Under 70% / Not tracked',
  'Monthly Retainers — 90%+ realization (tight)',
  'Monthly Retainers — 80–90% (mild leakage)',
  'Monthly Retainers — 70–80% (heavy write-downs)',
  'Monthly Retainers — Under 70% / Not tracked',
  'Time & Materials — 90%+ realization (tight)',
  'Time & Materials — 80–90% (mild leakage)',
  'Time & Materials — 70–80% (heavy write-downs)',
  'Time & Materials — Under 70% / Not tracked',
  'RFP / Tender-Driven — 90%+ realization (tight)',
  'RFP / Tender-Driven — 80–90% (mild leakage)',
  'RFP / Tender-Driven — 70–80% (heavy write-downs)',
  'RFP / Tender-Driven — Under 70% / Not tracked',
] as const

const APPROVAL_CHANNELS = ['Slack', 'Microsoft Teams', 'Telegram', 'Email'] as const

const STEP_LABELS = [
  'Firm Profile & Commercial Model',
  'Throughput Bottleneck & Capacity Leak',
  'Governance, Stack & Approval Gates',
  'External Legibility & Blueprint Unlock',
]

const AGENT_PROMPT = 'Read https://aiagentship.com/what-we-ship/company-brain and https://aiagentship.com/what-we-ship/company-harness. Assess how AI-native our firm is on both sides: the internal systems that run our company and our external, client-facing operation. On the external side, ask how our clients interact with us today (agents, agent-produced work, an agent product they use, or a product their own agents can call), whether client agents can use us directly, and how our website, intake and documents support that. Use AI Agentship’s Company Brain, Company Harness, Agent Factory and Agentic Document Processing criteria, and summarize the throughput gap and the first AI-Native App we should build.'

const APPROVE_EDIT_REJECT_PREVIEW = (channel: string, firmType: string) => {
  const channelLabels: Record<string, string> = {
    Slack: 'Slack',
    'Microsoft Teams': 'Microsoft Teams',
    Telegram: 'Telegram',
    Email: 'Email',
  }
  return `AI Agentship — Approve · Edit · Reject Card (${channelLabels[channel] || channel})
Firm: ${firmType}

┌─────────────────────────────────────────────────────────┐
│  Client Input Recovery Agent — Action Required          │
│  ─────────────────────────────────────────────────────  │
│  Client: Acme Manufacturing                             │
│  Missing: Signed SOW, PO number, data room access       │
│  Deadline: 2026-01-15 (3 days remaining)                │
│                                                         │
│  Evidence:                                              │
│  • Email thread: client-request-#442                    │
│  • Data room: /deals/acme-2026-q1 (3 docs uncited)      │
│                                                         │
│  [ Approve ]   [ Edit scope ]   [ Reject & reassign ]   │
│                                                         │
│  Your edit feeds back into SKILL.md → next run sharper  │
└─────────────────────────────────────────────────────────┘`
}

const EMPTY_AUDIT: RevenueAudit = REVENUE_AUDITS[0]

export function DiagnosticsConsole({ initialType = 'ai_native_readiness', compact = false, prefill }: { initialType?: string; compact?: boolean; prefill?: { firmType?: string; agentScope?: string; bottleneck?: string } }) {
  const audit = useMemo<RevenueAudit>(() => REVENUE_AUDITS.find((item) => item.type === initialType) ?? EMPTY_AUDIT, [initialType])
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState(prefill?.firmType ?? '')
  const [teamSize, setTeamSize] = useState('')
  const [pricingAndRealization, setPricingAndRealization] = useState('')
  const [throughputBottleneck, setThroughputBottleneck] = useState(prefill?.bottleneck ?? '')
  const [partnerRoutingLoad, setPartnerRoutingLoad] = useState('')
  const [workpaperQuality, setWorkpaperQuality] = useState('')
  const [clientIntakeQuality, setClientIntakeQuality] = useState('')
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
  const [showResults, setShowResults] = useState(false)
  const [preview, setPreview] = useState<any>(null)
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
  }, [step, showResults])

  const answers = useMemo(() => ({
    firm_type: firmType,
    team_size: teamSize,
    pricing_and_realization: pricingAndRealization,
    throughput_bottleneck: throughputBottleneck,
    partner_routing_load: partnerRoutingLoad,
    workpaper_quality: workpaperQuality,
    client_intake_quality: clientIntakeQuality,
    biggest_blocker: biggestBlocker,
    approval_channel: approvalChannel,
    ai_agent_readiness: aiAgentReadiness,
    external_client_interaction: externalClientInteraction,
  }), [firmType, teamSize, pricingAndRealization, throughputBottleneck, partnerRoutingLoad, workpaperQuality, clientIntakeQuality, biggestBlocker, approvalChannel, aiAgentReadiness, externalClientInteraction])

  useEffect(() => {
    setPreview(readinessFor(audit, answers))
  }, [audit, answers])

  const setFieldValue = (id: string, value: string) => {
    switch (id) {
      case 'firm_type': setFirmType(value); break
      case 'team_size': setTeamSize(value); break
      case 'pricing_and_realization': setPricingAndRealization(value); break
      case 'throughput_bottleneck': setThroughputBottleneck(value); break
      case 'partner_routing_load': setPartnerRoutingLoad(value); break
      case 'workpaper_quality': setWorkpaperQuality(value); break
      case 'client_intake_quality': setClientIntakeQuality(value); break
      case 'biggest_blocker': setBiggestBlocker(value); break
      case 'approval_channel': setApprovalChannel(value); break
      case 'ai_agent_readiness': setAiAgentReadiness(value); break
      case 'external_client_interaction': setExternalClientInteraction(value); break
    }
  }

  const fieldAnswered = (id: string) => {
    switch (id) {
      case 'firm_type': return Boolean(firmType)
      case 'team_size': return Boolean(teamSize)
      case 'pricing_and_realization': return Boolean(pricingAndRealization)
      case 'throughput_bottleneck': return Boolean(throughputBottleneck)
      case 'partner_routing_load': return Boolean(partnerRoutingLoad)
      case 'workpaper_quality': return Boolean(workpaperQuality)
      case 'client_intake_quality': return Boolean(clientIntakeQuality)
      case 'biggest_blocker': return Boolean(biggestBlocker)
      case 'approval_channel': return Boolean(approvalChannel)
      case 'ai_agent_readiness': return Boolean(aiAgentReadiness)
      case 'external_client_interaction': return Boolean(externalClientInteraction)
      default: return false
    }
  }

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!teamSize) return 'Select your team size.'
      if (!pricingAndRealization) return 'Select your billing model and realization rate.'
    }
    if (current === 1) {
      if (!throughputBottleneck) return 'Select your primary delivery bottleneck.'
      if (!partnerRoutingLoad) return 'Select partner routing load.'
      if (!workpaperQuality) return 'Select workpaper quality.'
      if (!clientIntakeQuality) return 'Select client intake quality.'
    }
    if (current === 2) {
      if (!biggestBlocker) return 'Select biggest blocker to AI execution.'
      if (!approvalChannel) return 'Select primary approval channel.'
      if (!aiAgentReadiness) return 'Select current AI & agent readiness.'
    }
    if (current === 3) {
      if (!externalClientInteraction) return 'Select external client interaction.'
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
      company_name: companyName.trim(),
      company_url: companyUrl.trim(),
      firm_type: firmType,
      firm_size: teamSize,
      readiness: preview,
      leak_score: preview?.overallGap,
      severity_tier: preview?.severity,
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
      setShowResults(true)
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

  const fieldset = (label: string, options: readonly string[], value: string | string[], onChange: (value: string | string[]) => void, isMulti = false) => (
    <fieldset className="diagnostic-field">
      <legend className="text-[13px] font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => {
          const selected = isMulti ? Array.isArray(value) && value.includes(option) : value === option
          return (
            <label key={option} className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold text-slate-900 transition-colors sm:w-auto ${selected ? 'border-[#0D4A36] bg-[#F1F7F3]' : 'border-slate-200 bg-white hover:border-slate-900'}`}>
              <input
                type={isMulti ? 'checkbox' : 'radio'}
                name={label}
                checked={selected}
                onChange={() => onChange(option)}
                className="h-4 w-4 shrink-0 accent-[#0D4A36]"
              />
              <span>{option}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )

  const renderStep0 = () => (
    <>
      <div>
        <h3 className="text-xl font-semibold tracking-tight">Let’s place your firm on the AI-Native Ops map.</h3>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Two quick facts about your firm and how you bill — then we score where capacity is capped.</p>
      </div>
      {fieldset('Firm type', FIRM_TYPES, firmType, (v) => setFirmType(v as string))}
      <div className="grid gap-3 sm:grid-cols-2 mt-4">
        {fieldset('Team size', TEAM_SIZES, teamSize, (v) => setTeamSize(v as string))}
        {fieldset('Pricing model & realization rate', PRICING_AND_REALIZATION, pricingAndRealization, (v) => setPricingAndRealization(v as string))}
      </div>
    </>
  )

  const renderStep1 = () => (
    <>
      <div>
        <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Part 1 of 2 · Throughput Bottleneck & Capacity Leak</p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Where is your firm’s throughput capped today? These answers drive your prescribed first Agent Job MCP deployment.</p>
      </div>
      {fieldset('Primary delivery bottleneck', audit.step2[0].options, throughputBottleneck, (v) => setThroughputBottleneck(v as string))}
      {fieldset('Partner routing load', audit.step2[1].options, partnerRoutingLoad, (v) => setPartnerRoutingLoad(v as string))}
      {fieldset('Workpaper quality (partner rework)', audit.step2[2].options, workpaperQuality, (v) => setWorkpaperQuality(v as string))}
      {fieldset('Client intake quality', audit.step2[3].options, clientIntakeQuality, (v) => setClientIntakeQuality(v as string))}
    </>
  )

  const renderStep2 = () => (
    <>
      <div>
        <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Part 2 of 2 · Governance, Stack & Approval Gates</p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">How does your team approve work and use AI today? These answers configure your HITL card and MCP delivery path.</p>
      </div>
      {fieldset('Biggest blocker to AI execution', audit.step3[0].options, biggestBlocker, (v) => setBiggestBlocker(v as string))}
      {fieldset('Primary approval channel', APPROVAL_CHANNELS, approvalChannel, (v) => setApprovalChannel(v as string))}
      {fieldset('Current AI & agent readiness', audit.step3[2].options, aiAgentReadiness, (v) => setAiAgentReadiness(v as string))}
    </>
  )

  const renderStep3 = () => (
    <>
      <div>
        <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Step 4 of 4 · External Legibility & Blueprint Unlock</p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">One final question on how clients meet you, then your blueprint is generated.</p>
      </div>
      {fieldset('External client interaction', audit.step4[0].options, externalClientInteraction, (v) => setExternalClientInteraction(v as string))}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F7FAF8] p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Send your blueprint</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">Get your Throughput & Agent Job Blueprint</h3>
            <p className="mt-1 text-[13px] text-slate-600">Enter your work email and company website. We’ll compile your blueprint and email it to you.</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="dx-email" className="block text-[13px] font-semibold">Work email <span className="text-red-600">*</span></label>
            <input id="dx-email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" />
          </div>
          <div>
            <label htmlFor="dx-url" className="block text-[13px] font-semibold">Company website / domain <span className="text-red-600">*</span></label>
            <input id="dx-url" name="company_url" type="url" inputMode="url" autoComplete="url" value={companyUrl} onChange={(e) => setCompanyUrl(e.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="dx-company" className="block text-[13px] font-semibold">Firm name (optional)</label>
            <input id="dx-company" name="company_name" autoComplete="organization" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" />
          </div>
        </div>
      </div>
    </>
  )

  const renderResults = () => {
    if (!preview) return null
    const p = preview
    const deployment = p.prescribedFirstDeployment
    return (
      <div className="rounded-2xl border border-slate-200 bg-[#F7FAF8] p-6 md:p-8">
        <div className="mb-6">
          <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Your Throughput & Agent Job Blueprint</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Blueprint ready — trapped capacity: {p.trappedPartnerCapacity}</h2>
        </div>

        {/* Dual readiness score */}
        <div className="grid gap-4 sm:grid-cols-2 mb-6">
          <div className="rounded-2xl border border-[#0D4A36]/30 bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Internal Ops Score</p>
            <p className="mt-2 text-4xl font-bold text-slate-900">{p.internalOpsScore}<span className="text-base font-medium text-slate-500"> /100</span></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#0D4A36]" style={{ width: `${p.internalOpsScore}%` }} /></div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">External Legibility Score</p>
            <p className="mt-2 text-4xl font-bold text-slate-900">{p.externalLegibilityScore}<span className="text-base font-medium text-slate-500"> /100</span></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#0D4A36]" style={{ width: `${p.externalLegibilityScore}%` }} /></div>
          </div>
        </div>

        {/* Trapped partner capacity */}
        <div className="rounded-2xl border-2 border-[#0D4A36] bg-[#F7FAF8] p-6 mb-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Estimated Trapped Partner Capacity</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">${p.trappedPartnerCapacityDollars.toLocaleString()}<span className="text-lg font-medium text-slate-500"> /yr</span></p>
              <p className="mt-1 text-[13px] text-slate-600">Senior partner time spent routing instead of billing — recoverable with the first Agent Job.</p>
            </div>
            <span className="rounded-full border border-[#0D4A36]/25 bg-white px-3 py-1 text-[11px] font-semibold text-[#0D4A36]">{p.severity} capacity gap</span>
          </div>
        </div>

        {/* Prescribed first deployment */}
        <div className="mb-6">
          <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Prescribed First Deployment</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">The Wedge: One Company Brain + One Agent Job MCP</h3>
          <div className="mt-4 space-y-3">
            <div className="flex gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D4A36]/10 text-[#0D4A36] font-bold text-xs">1</span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Install Permissioned Company Brain</p>
                <p className="text-[12.5px] text-slate-600">{deployment.step1}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D4A36]/10 text-[#0D4A36] font-bold text-xs">2</span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Deploy Agent Job via MCP Server</p>
                <p className="text-[12.5px] text-slate-600">{deployment.step2}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D4A36]/10 text-[#0D4A36] font-bold text-xs">3</span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Wire Approval Gate</p>
                <p className="text-[12.5px] text-slate-600">{deployment.step3}</p>
              </div>
            </div>
          </div>

          {/* Interactive AER card preview */}
          <div className="mt-6 rounded-xl border border-[#0D4A36]/20 bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-3">Human-in-the-Loop Preview — {approvalChannel} Approval Gate</p>
            <div className="font-mono text-xs text-slate-700 bg-[#F8FAFC] p-4 rounded-lg border border-slate-100 overflow-x-auto whitespace-pre-wrap">
              {aerCardPreview(approvalChannel, firmType)}
            </div>
          </div>
        </div>

        {/* Email capture */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="dx-email" className="block text-[13px] font-semibold">Work email <span className="text-red-600">*</span></label>
            <input id="dx-email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" />
          </div>
          <div>
            <label htmlFor="dx-url" className="block text-[13px] font-semibold">Company website / domain <span className="text-red-600">*</span></label>
            <input id="dx-url" name="company_url" type="url" inputMode="url" autoComplete="url" value={companyUrl} onChange={(e) => setCompanyUrl(e.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="dx-company" className="block text-[13px] font-semibold">Firm name (optional)</label>
            <input id="dx-company" name="company_name" autoComplete="organization" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" />
          </div>
        </div>
        <div className="mt-4">
          <button type="button" onClick={submit} disabled={status !== 'idle'} className="glass-button glass-button--primary w-full sm:w-auto" aria-busy={status === 'submitting'}>
            {status === 'submitting' && <span className="diagnostic-spinner" aria-hidden="true" />}
            {status === 'sent' ? 'Blueprint sent ✓' : 'Generate My Agent Job Blueprint →'}
          </button>
          <button type="button" onClick={copyAgentPrompt} className="glass-button w-full sm:w-auto mt-2">{copied ? 'Copied agent blueprint' : 'Copy This Diagnostic for Your AI Agent'}</button>
        </div>
        {error && <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}
        {status === 'sent' && (
          <div className="mt-4 diagnostic-success rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-5" aria-live="polite">
            <div className="flex items-start gap-3">
              <span className="diagnostic-check" aria-hidden="true">✓</span>
              <div>
                <p className="text-[15px] font-semibold text-[#0D4A36]">Your blueprint is on its way.</p>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">We are compiling your Throughput & Agent Job Blueprint PDF and emailing it to <strong>{email.trim()}</strong>, usually within two minutes.</p>
              </div>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-slate-600">Bring this blueprint to your scoping call with a Forward-Deployed Architect.</p>
          </div>
        )}
      </div>
    )
  }

  const aerCardPreview = (channel: string, firm: string) => {
    const channelLabels: Record<string, string> = {
      Slack: 'Slack',
      'Microsoft Teams': 'Microsoft Teams',
      Telegram: 'Telegram',
      Email: 'Email',
    }
    return `AI Agentship — Approve · Edit · Reject Card (${channelLabels[channel] || channel})
Firm: ${firm}

┌─────────────────────────────────────────────────────────┐
│  Client Input Recovery Agent — Action Required          │
│  ─────────────────────────────────────────────────────  │
│  Client: Acme Manufacturing                             │
│  Missing: Signed SOW, PO number, data room access       │
│  Deadline: 2026-01-15 (3 days remaining)                │
│                                                         │
│  Evidence:                                              │
│  • Email thread: client-request-#442                    │
│  • Data room: /deals/acme-2026-q1 (3 docs uncited)      │
│                                                         │
│  [ Approve ]   [ Edit scope ]   [ Reject & reassign ]   │
│                                                         │
│  Your edit feeds back into SKILL.md → next run sharper  │
└─────────────────────────────────────────────────────────┘`
  }

  return (
    <div ref={consoleRef} className={`diagnostic-console mx-auto w-full max-w-[860px] scroll-mt-28 rounded-[20px] border border-[rgba(0,0,0,.08)] bg-white shadow-[0_24px_60px_rgba(0,0,0,.08)] sm:rounded-[28px] ${compact ? 'p-3 sm:p-4 md:p-6' : 'p-4 sm:p-5 md:p-10'}`}>
      {compact && (
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{audit.name}</h3>
            <p className="text-[12px] text-slate-500">Throughput & Bottleneck Diagnostic · about 3 minutes</p>
          </div>
          <span className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">LIVE DIAGNOSTIC</span>
        </div>
      )}

      {showResults ? renderResults() : (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">{audit.name} · Step {step + 1} of 4 · {STEP_LABELS[step]}</p>
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-[#0D4A36]" />{step === 3 ? 'Final step' : `${Math.round(((step + 1) / 4) * 100)}%`}</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(((step + 1) / 4) * 100)} aria-label={`Step ${step + 1} of 4`}>
            <div className="h-full rounded-full bg-[#0D4A36] transition-all duration-500 ease-out" style={{ width: `${Math.round(((step + 1) / 4) * 100)}%` }}></div>
          </div>

          <div key={step} className="diagnostic-step mt-5 space-y-5">
            {step === 0 && renderStep0()}
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
          </div>

          {error && step < 3 && <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            {step > 0 && status !== 'sent' ? <button type="button" onClick={() => { setError(''); setStep(step - 1) }} className="glass-button w-full sm:w-auto">Back</button> : <span className="hidden sm:block" />}
            {step < 3 ? <button type="button" onClick={next} className="glass-button glass-button--primary w-full sm:w-auto">Next →</button> : null}
          </div>
        </>
      )}
    </div>
  )
}