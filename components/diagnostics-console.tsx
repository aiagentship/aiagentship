'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { REVENUE_AUDITS, type RevenueAudit } from '@/content/revenue-audits'
import { readinessFor } from '@/lib/diagnostics'
import { BOOKING_URL } from '@/lib/offer'

const FIRM_TYPES = [
  'B2B Expert Operators / Fractional Leaders',
  'AI-Native Accounting, Tax & CFO Firms',
  'Accounting, Tax & Bookkeeping Firms',
  'R&D Tax & Credit Advisory Firms',
  'Fractional CFO Advisory Firms',
  'Management & Boutique Consulting Firms',
  'Law Firms & Legal Operations',
  'Marketing, Creative & Growth Agencies',
  'Regulatory Compliance & Advisory Firms',
  'Recruitment & Executive Search Firms',
  'M&A, PE & Due Diligence Advisory',
] as const

const TEAM_SIZES = ['1–10 people', '11–50 people', '51–200 people', '200+ people'] as const
const WHO_BUYS = ['Enterprise teams already running AI tools', 'SMBs', 'Regulated organizations', 'A mix of all'] as const
const REPEATABLE = ['Contract review & redlining', 'Tax return prep & review', 'Due diligence data rooms', 'Compliance evidence & filings', 'Financial statement tie-outs', 'Proposal & RFP responses', 'Recurring advisory memos'] as const
const UNBILLED = ['Rarely', 'Weekly', 'Daily', 'Constantly'] as const
const MISSING_DOCS = ['0–2 days', '3–7 days', '8–14 days', '15+ days (chronic stalling)'] as const
const CLIENTS_AI = ['Yes, most clients already use AI for first-pass reviews', 'Some do', 'Rarely', 'Not sure'] as const
const SIGNOFF = ['All client deliverables', 'Financial statements & filings', 'Legal opinions & contracts', 'Only final invoices'] as const
const APPROVAL_CHANNELS = ['Slack', 'Microsoft Teams', 'Telegram', 'Email'] as const

const STEP_LABELS = ['Firm & Buyer Profile', 'Repeatable Expertise & Leakage', 'Client AI Adoption & Risk Gate', 'Your Blueprint']

const AGENT_PROMPT = 'Read https://aiagentship.com and https://aiagentship.com/what-we-ship/company-harness. I am a professional services firm that wants to sell expertise as software. Ask me about my repeatable advisory deliverables, how often partners answer unbilled quick questions, whether my clients already use AI for first-pass work, and which outputs require partner sign-off. You can also connect to the AI Agentship MCP Service App at https://aiagentship.com/api/mcp and call get_service_app_readiness_audit, then score_service_app_readiness with my exact answers. Prescribe my first Service App, a monetization model (workspace subscription, metered calls, or hybrid with sign-off tier), and whether I should start with a Service App or a Full AI-Native Firm. Use AI Agentship’s Service-as-Software criteria. Do not submit forms, send email or book a call without my explicit approval.'

const EMPTY_AUDIT: RevenueAudit = REVENUE_AUDITS[0]

export function DiagnosticsConsole({ initialType = 'ai_native_readiness', compact = false, prefill }: { initialType?: string; compact?: boolean; prefill?: { firmType?: string; agentScope?: string; bottleneck?: string } }) {
  const audit = useMemo<RevenueAudit>(() => REVENUE_AUDITS.find((item) => item.type === initialType) ?? EMPTY_AUDIT, [initialType])
  const [step, setStep] = useState(0)
  const [firmType, setFirmType] = useState(prefill?.firmType ?? '')
  const [teamSize, setTeamSize] = useState('')
  const [whoBuys, setWhoBuys] = useState('')
  const [repeatable, setRepeatable] = useState(prefill?.bottleneck ?? '')
  const [unbilled, setUnbilled] = useState('')
  const [missingDocs, setMissingDocs] = useState('')
  const [clientsAi, setClientsAi] = useState('')
  const [signoff, setSignoff] = useState('')
  const [approvalChannel, setApprovalChannel] = useState('')
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyUrl, setCompanyUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle')
  const [error, setError] = useState('')
  const [bookingUrl, setBookingUrl] = useState(BOOKING_URL)
  const [copied, setCopied] = useState(false)
  const [copiedResults, setCopiedResults] = useState(false)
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
    who_buys: whoBuys,
    repeatable_deliverable: repeatable,
    unbilled_quick_questions: unbilled,
    missing_docs_days: missingDocs,
    clients_use_ai: clientsAi,
    partner_signoff_required: signoff,
    approval_channel: approvalChannel,
  }), [firmType, teamSize, whoBuys, repeatable, unbilled, missingDocs, clientsAi, signoff, approvalChannel])

  const preview = useMemo(() => readinessFor(audit, answers), [audit, answers])

  function validationError(current: number): string {
    if (current === 0) {
      if (!firmType) return 'Select your firm type.'
      if (!teamSize) return 'Select your team size.'
      if (!whoBuys) return 'Select who buys from you.'
    }
    if (current === 1) {
      if (!repeatable) return 'Select your repeatable advisory deliverable.'
      if (!unbilled) return 'Select how often unbilled quick questions happen.'
      if (!missingDocs) return 'Select how long engagements stall on missing inputs.'
    }
    if (current === 2) {
      if (!clientsAi) return 'Select whether clients already use AI.'
      if (!signoff) return 'Select which outputs require partner sign-off.'
      if (!approvalChannel) return 'Select where agents should pause for sign-off.'
    }
    if (current === 3) {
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

  const agentInstruction = () =>
    [
      'You are my AI agent. I just completed AI Agentship’s Service-as-Software Readiness Audit at https://aiagentship.com/diagnostics/ai-native-ops. Work from my results below.',
      `Firm: ${firmType} (${teamSize}); who buys from us: ${whoBuys}.`,
      `Repeatable deliverable: ${repeatable}; unbilled quick questions: ${unbilled}; engagements stall on missing inputs: ${missingDocs}.`,
      `Clients already use AI for first-pass work: ${clientsAi}; outputs requiring partner sign-off: ${signoff}; approval channel: ${approvalChannel}.`,
      `Scores: Internal Ops ${preview.internalOpsScore}/100; External Legibility ${preview.externalLegibilityScore}/100; estimated recurring revenue capacity $${preview.trappedPartnerCapacityDollars.toLocaleString()}/yr.`,
      `First Service App candidate: ${preview.firstApp.name} — ${preview.firstApp.why} MCP tools: ${preview.firstApp.mcpTools.join(', ')}.`,
      `Monetization model: ${preview.monetizationModel}. Studio track: ${preview.studioTrack}.`,
      `Prescribed deployment: ${preview.prescribedFirstDeployment.step1} ${preview.prescribedFirstDeployment.step2} ${preview.prescribedFirstDeployment.step3}`,
      'Next: connect to the AI Agentship MCP Service App at https://aiagentship.com/api/mcp (call get_service_app_readiness_audit and score_service_app_readiness to re-score or iterate, and get_service_app_install for the install contract). Draft my first Service App plan from this blueprint. Do not submit forms, send email or book a call without my explicit approval.',
      `Booking link from my results: ${bookingUrl}`,
    ].join('\n')

  async function copyResultsInstruction() {
    try {
      await navigator.clipboard.writeText(agentInstruction())
      setCopiedResults(true)
      window.setTimeout(() => setCopiedResults(false), 1600)
    } catch {
      setCopiedResults(false)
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

  const aerCardPreview = (channel: string, firm: string) => {
    return `AI Agentship - Approve / Edit / Reject Card (${channel})
Firm: ${firm}

+-----------------------------------------------------------+
|  Service App - Action Required                            |
|  ---------------------------------------------------------|
|  Client agent requested: Contract review, 12 pages        |
|  Draft ready with 7 redlines and 3 precedent citations    |
|  Fee: metered call (1 credit)                              |
|                                                           |
|  [ Approve & release ]  [ Edit redlines ]  [ Reject ]     |
|                                                           |
|  Your edit feeds back into SKILL.md -> next call sharper   |
+-----------------------------------------------------------+`
  }

  const liveCalc = () => {
    if (!repeatable && !unbilled) return null
    return (
      <div className="rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-4" aria-live="polite">
        <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Live estimate</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-500">Recurring revenue capacity</p>
            <p className="text-xl font-bold text-slate-900">${preview.trappedPartnerCapacityDollars.toLocaleString()}<span className="text-xs font-medium text-slate-500">/yr</span></p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-500">First Service App candidate</p>
            <p className="text-sm font-semibold text-[#0D4A36]">{preview.firstApp.name}</p>
          </div>
        </div>
      </div>
    )
  }

  const renderResults = () => (
    <div className="rounded-2xl border border-slate-200 bg-[#F7FAF8] p-6 md:p-8">
      <div className="mb-6">
        <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Your Service-as-Software Blueprint</p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Blueprint ready - recurring capacity: ${preview.trappedPartnerCapacityDollars.toLocaleString()}/yr</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <div className="rounded-2xl border border-[#0D4A36]/30 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Internal Ops Score</p>
          <p className="mt-2 text-4xl font-bold text-slate-900">{preview.internalOpsScore}<span className="text-base font-medium text-slate-500"> /100</span></p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#0D4A36]" style={{ width: `${preview.internalOpsScore}%` }} /></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">External Legibility Score</p>
          <p className="mt-2 text-4xl font-bold text-slate-900">{preview.externalLegibilityScore}<span className="text-base font-medium text-slate-500"> /100</span></p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#0D4A36]" style={{ width: `${preview.externalLegibilityScore}%` }} /></div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border-2 border-[#0D4A36] bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">1. Top Service App Candidate</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{preview.firstApp.name}</p>
          <p className="mt-1 text-[13px] text-slate-600">{preview.firstApp.why}</p>
          <p className="mt-2 text-[12px] text-slate-500">MCP tools: {preview.firstApp.mcpTools.join(', ')}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">2. Recommended Pricing for Your Service App</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{preview.monetizationModel}</p>
          <ul className="mt-3 space-y-2">
            {preview.pricingOptions.map((o) => (
              <li key={o.name} className={`rounded-lg border px-3 py-2 text-[12.5px] ${o.recommended ? 'border-[#0D4A36] bg-[#F1F7F3]' : 'border-slate-200'}`}>
                <span className="font-semibold text-slate-900">{o.name}</span>
                <span className="ml-2 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500">{o.rails}</span>
                {o.recommended && <span className="ml-2 text-[10px] font-bold text-[#0D4A36]">RECOMMENDED</span>}
                <span className="mt-1 block text-slate-600">{o.when}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">3. Recommended Studio Track</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{preview.studioTrack}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Human-in-the-Loop Preview - {approvalChannel}</p>
          <div className="mt-3 font-mono text-xs text-slate-700 bg-[#F8FAFC] p-4 rounded-lg border border-slate-100 overflow-x-auto whitespace-pre-wrap">{aerCardPreview(approvalChannel, firmType)}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">4. Give this blueprint to your AI agent</p>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-600">This diagnostic is also a callable Service App. Copy the instruction below into Claude, Codex or your own agent: it carries your answers and scores, points the agent at the AI Agentship MCP audit tools, and tells it not to submit, email or book without your approval.</p>
          <div className="mt-3 max-h-56 overflow-y-auto font-mono text-xs leading-relaxed text-slate-700 bg-[#F8FAFC] p-4 rounded-lg border border-slate-100 whitespace-pre-wrap">{agentInstruction()}</div>
          <button type="button" onClick={copyResultsInstruction} className="glass-button glass-button--primary mt-4 w-full sm:w-auto">{copiedResults ? 'Copied agent instruction ✓' : 'Copy agent instruction for your AI agent'}</button>
        </div>
      </div>

      {sent && (
        <div className="mt-4 diagnostic-success rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-5" aria-live="polite">
          <div className="flex items-start gap-3">
            <span className="diagnostic-check" aria-hidden="true">✓</span>
            <div>
              <p className="text-[15px] font-semibold text-[#0D4A36]">Your blueprint is on its way.</p>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-600">We are compiling your Service-as-Software Blueprint PDF and emailing it to <strong>{email.trim()}</strong>, usually within two minutes.</p>
            </div>
          </div>
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary mt-4 w-full sm:w-auto">Book a scoping call →</a>
        </div>
      )}
    </div>
  )

  return (
    <div ref={consoleRef} className={`diagnostic-console mx-auto w-full max-w-[860px] scroll-mt-28 rounded-[20px] border border-[rgba(0,0,0,.08)] bg-white shadow-[0_24px_60px_rgba(0,0,0,.08)] sm:rounded-[28px] ${compact ? 'p-3 sm:p-4 md:p-6' : 'p-4 sm:p-5 md:p-10'}`}>
      {compact && (
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold">{audit.name}</h2>
            <p className="text-[12px] text-slate-500">Headless Service Apps · Readiness Audit · about 3 minutes</p>
          </div>
          <span className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">LIVE DIAGNOSTIC</span>
        </div>
      )}

      {sent ? renderResults() : (
        <>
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
                <h3 className="text-xl font-semibold tracking-tight">Let’s productize your service.</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">We build headless Service Apps around your firm’s proprietary rules. Three quick facts, then we name the practice area to launch first, the pricing model and your studio track.</p>
              </div>
              {fieldset('Firm type', FIRM_TYPES, firmType, setFirmType)}
              <div className="grid gap-3 sm:grid-cols-2 mt-4">
                {fieldset('Team size', TEAM_SIZES, teamSize, setTeamSize)}
                {fieldset('Who buys from you today?', WHO_BUYS, whoBuys, setWhoBuys)}
              </div>
            </>}

            {step === 1 && <>
              <div>
                <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Step 2 of 4 · Repeatable Expertise & Leakage</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Which deliverable follows repeatable rules, and how much expertise leaks for free?</p>
              </div>
              {fieldset('Which advisory deliverable follows repeatable rules or precedents?', REPEATABLE, repeatable, setRepeatable)}
              {fieldset('How often do partners answer unbilled quick questions that could become metered agent calls?', UNBILLED, unbilled, setUnbilled)}
              {liveCalc()}
              {fieldset('Days engagements stall on missing client documents, credentials or approvals', MISSING_DOCS, missingDocs, setMissingDocs)}
            </>}

            {step === 2 && <>
              <div>
                <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Step 3 of 4 · Client AI Adoption & Risk Gate</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Do your clients already ask AI first, and what must a partner sign off on?</p>
              </div>
              {fieldset('Do your clients already use AI tools for first-pass reviews?', CLIENTS_AI, clientsAi, setClientsAi)}
              {fieldset('Which outputs strictly require a partner’s formal sign-off before release?', SIGNOFF, signoff, setSignoff)}
              {fieldset('Where should agents pause for human sign-off?', APPROVAL_CHANNELS, approvalChannel, setApprovalChannel)}
            </>}

            {step === 3 && <>
              <div>
                <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Step 4 of 4 · Your Blueprint</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">Enter your details and we generate your Service-as-Software blueprint.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label htmlFor="dx-first" className="block text-[13px] font-semibold">First name <span className="text-red-600">*</span></label><input id="dx-first" name="first_name" autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
                <div><label htmlFor="dx-email" className="block text-[13px] font-semibold">Work email <span className="text-red-600">*</span></label><input id="dx-email" name="email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
                <div><label htmlFor="dx-company" className="block text-[13px] font-semibold">Firm name <span className="text-slate-400">(optional)</span></label><input id="dx-company" name="company_name" autoComplete="organization" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="glass-input mt-1.5 w-full px-4 py-3" /></div>
                <div><label htmlFor="dx-url" className="block text-[13px] font-semibold">Website URL <span className="text-red-600">*</span></label><input id="dx-url" name="company_url" type="url" inputMode="url" autoComplete="url" required value={companyUrl} onChange={(e) => setCompanyUrl(e.target.value)} placeholder="https://yourfirm.com" className="glass-input mt-1.5 w-full px-4 py-3" /></div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={submit} disabled={status !== 'idle'} className="glass-button glass-button--primary diagnostic-submit w-full sm:w-auto" aria-busy={status === 'submitting'}>
                  {status === 'submitting' && <span className="diagnostic-spinner" aria-hidden="true" />}
                  {status === 'submitting' ? 'Building your blueprint…' : status === 'sent' ? 'Blueprint sent ✓' : 'Generate My Agent Job Blueprint →'}
                </button>
                <button type="button" onClick={copyAgentPrompt} className="glass-button w-full sm:w-auto">{copied ? 'Copied agent blueprint' : 'Copy This Diagnostic for Your AI Agent'}</button>
              </div>
              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}
            </>}
          </div>

          {error && step < 3 && <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</p>}

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            {step > 0 && !sent ? <button type="button" onClick={() => { setError(''); setStep(step - 1) }} className="glass-button w-full sm:w-auto">Back</button> : <span className="hidden sm:block" />}
            {step < 3 ? <button type="button" onClick={next} className="glass-button glass-button--primary w-full sm:w-auto">Next →</button> : null}
          </div>
        </>
      )}
    </div>
  )
}