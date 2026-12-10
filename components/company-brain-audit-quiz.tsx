'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

const TEAM_SIZES = ['1–5', '6–20', '21–50', '50+'] as const
const ORGANIZATION_STAGES = ['Startup / Boutique', 'Growth Business', 'Enterprise'] as const
const KNOWLEDGE_SOURCES = ['Google Drive / SharePoint', 'Notion / Confluence', 'Slack / Teams', 'Call Transcripts', 'PDFs & Financial Spreadsheets'] as const
const BOTTLENECKS = [
  'Senior staff constantly re-explaining SOPs, pricing, or frameworks',
  'Agents and humans wasting hours hunting across Slack, Drive, and transcripts',
  'AI outputs sound generic because models lack internal company truth',
  'Slow analyst/operator onboarding onto proprietary playbooks',
] as const
const PERMISSIONS = ['Open across firm', 'Department-level silos', 'Strict deal/client confidentiality'] as const
const INTERFACES = ['Slack', 'Claude / ChatGPT via MCP', 'Full Company Harness'] as const

const STEPS = ['Knowledge Footprint', 'Context Bottlenecks', 'Governance & Interface', 'Instant Blueprint Output']

function toggle(list: string[], value: string) { return list.includes(value) ? list.filter((x) => x !== value) : [...list, value] }

export function CompanyBrainAuditQuiz({ initialCompanyName = '', initialWebsiteUrl = '' }: { initialCompanyName?: string; initialWebsiteUrl?: string }) {
  const [step, setStep] = useState(0)
  const [companyName, setCompanyName] = useState(initialCompanyName)
  const [url, setUrl] = useState(initialWebsiteUrl)
  const [teamSize, setTeamSize] = useState('')
  const [organizationStage, setOrganizationStage] = useState('')
  const [sources, setSources] = useState<string[]>([])
  const [bottlenecks, setBottlenecks] = useState<string[]>([])
  const [permission, setPermission] = useState('')
  const [primaryInterface, setPrimaryInterface] = useState('')
  const [email, setEmail] = useState('')
  const [bookingUrl, setBookingUrl] = useState('https://cal.com/rajivbhusalapp/scopingcall')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const [error, setError] = useState('')

  const score = useMemo(() => Math.min(100, 35 + sources.length * 8 + bottlenecks.length * 5 + (permission ? 12 : 0) + (primaryInterface ? 10 : 0) + (companyName.trim() && url.trim() ? 10 : 0)), [bottlenecks.length, companyName, permission, primaryInterface, sources.length, url])
  const progress = Math.round((step / 3) * 100)
  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'

  function validationError(current: number) {
    if (current === 0) {
      if (!companyName.trim()) return 'Enter company name.'
      if (!url.trim()) return 'Enter company URL.'
      if (!teamSize) return 'Select team size.'
      if (!organizationStage) return 'Select organization stage.'
      if (sources.length === 0) return 'Select at least one knowledge source.'
    }
    if (current === 1 && bottlenecks.length === 0) return 'Select at least one context bottleneck.'
    if (current === 2) {
      if (!permission || !primaryInterface) return 'Select permission model and primary interface.'
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid work email.'
    }
    return ''
  }

  async function next() {
    const message = validationError(step)
    if (message) { setError(message); return }
    setError('')
    if (step === 2) {
      setStatus('submitting')
      try {
        const response = await fetch('/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            audit_type: 'company-brain',
            source_page: typeof window !== 'undefined' ? window.location.pathname : '/audits/company-brain',
            company_name: companyName.trim(),
            website_url: url.trim(),
            email: email.trim(),
            team_size: teamSize,
            organization_stage: organizationStage,
            answers: {
              knowledge_sources: sources,
              context_bottlenecks: bottlenecks,
              permission_model: permission,
              primary_interface: primaryInterface,
            },
          }),
        })
        const data = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(data.error || 'Submission failed. Please try again.')
        setBookingUrl(typeof data.booking_url === 'string' && data.booking_url ? data.booking_url : 'https://cal.com/rajivbhusalapp/scopingcall')
        setStatus('idle')
        setStep(3)
      } catch (err) {
        setStatus('error')
        setError(err instanceof Error ? err.message : 'Submission failed. Please try again.')
      }
      return
    }
    setStep((s) => Math.min(3, s + 1))
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
      <span className="section-eyebrow">60-SECOND COMPANY BRAIN AUDIT · SHARED AGENT KNOWLEDGE</span>
      <h3 className="mt-3 text-lg font-semibold leading-snug">Stop letting generic AI guess. Map your Company Brain in 60 seconds.</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-500">Diagnose your knowledge silos, identify which sources every agent needs first, and generate a two weeks deployment blueprint.</p>
      <p className="mt-3 text-[13px] text-slate-500">Step {step + 1} of 4: {STEPS[step]}</p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Step ${step + 1} of 4`}><div className="h-full rounded-full bg-slate-900 transition-transform" style={{ width: `${progress}%`, transformOrigin: 'left' }} /></div>
      <div className="mt-5 space-y-5">
        {step === 0 && <>
          <div><label htmlFor="cb-company" className="block text-sm font-semibold">Company Name <span className="text-red-600">*</span></label><input id="cb-company" name="company_name" autoComplete="organization" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={`${inputCls} mt-2`} /></div>
          <div><label htmlFor="cb-url" className="block text-sm font-semibold">Company URL <span className="text-red-600">*</span></label><input id="cb-url" name="website_url" type="url" inputMode="url" autoComplete="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" className={`${inputCls} mt-2`} /></div>
          <fieldset><legend className="text-sm font-semibold">Team Size <span className="text-red-600">*</span></legend><div className="mt-2 flex flex-wrap gap-2">{TEAM_SIZES.map((t) => <Chip key={t} active={teamSize === t} onClick={() => setTeamSize(t)}>{t}</Chip>)}</div></fieldset>
          <fieldset><legend className="text-sm font-semibold">Organization Stage <span className="text-red-600">*</span></legend><div className="mt-2 flex flex-wrap gap-2">{ORGANIZATION_STAGES.map((stage) => <Chip key={stage} active={organizationStage === stage} onClick={() => setOrganizationStage(stage)}>{stage}</Chip>)}</div></fieldset>
          <fieldset><legend className="text-sm font-semibold">Knowledge Sources <span className="text-red-600">*</span></legend><div className="mt-2 flex flex-wrap gap-2">{KNOWLEDGE_SOURCES.map((s) => <Chip key={s} active={sources.includes(s)} onClick={() => setSources((v) => toggle(v, s))}>{s}</Chip>)}</div></fieldset>
        </>}
        {step === 1 && <fieldset><legend className="text-sm font-semibold">Context Bottlenecks <span className="text-red-600">*</span></legend><div className="mt-2 grid gap-2">{BOTTLENECKS.map((b) => <Chip key={b} active={bottlenecks.includes(b)} onClick={() => setBottlenecks((v) => toggle(v, b))}>{b}</Chip>)}</div></fieldset>}
        {step === 2 && <>
          <fieldset><legend className="text-sm font-semibold">Permission Model <span className="text-red-600">*</span></legend><div className="mt-2 grid gap-2">{PERMISSIONS.map((p) => <Chip key={p} active={permission === p} onClick={() => setPermission(p)}>{p}</Chip>)}</div></fieldset>
          <fieldset><legend className="text-sm font-semibold">Primary Interface <span className="text-red-600">*</span></legend><div className="mt-2 flex flex-wrap gap-2">{INTERFACES.map((i) => <Chip key={i} active={primaryInterface === i} onClick={() => setPrimaryInterface(i)}>{i}</Chip>)}</div></fieldset>
          <div><label htmlFor="cb-email" className="block text-sm font-semibold">Work Email <span className="text-red-600">*</span></label><input id="cb-email" name="email" type="email" autoComplete="email" spellCheck={false} required value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} mt-2`} /></div>
        </>}
        {step === 3 && <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-lg font-semibold">Your Company Brain Blueprint</h3>
          <p className="text-[13.5px] font-semibold text-slate-800">Your custom Company Brain PDF Blueprint is being compiled.</p>
          <p className="text-[13px] leading-relaxed text-slate-600">Live site &amp; industry verification is running now, check {email} in ~30 seconds.</p>
          <div className="grid gap-3 sm:grid-cols-2"><Metric label="Company Brain Readiness Score" value={`${score} / 100`} /><Metric label="Organization Stage" value={organizationStage || 'Not selected'} /><Metric label="two weeks Rollout Plan" value="Connect -> Structure -> Permission -> MCP -> Evaluate" /></div>
          <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Priority Connector Stack</p><p className="mt-1 text-[13px] text-slate-700">{sources.join(', ') || 'Select sources in Step 1'}</p></div>
          <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Vault &amp; Permission Schema</p><p className="mt-1 text-[13px] text-slate-700">company-brain/ + {permission || 'permission model'} + {primaryInterface || 'primary interface'}</p></div>
          <div className="flex flex-wrap gap-2">
            <Link href={bookingUrl} className="glass-button glass-button--primary">Book Your Company Brain Scoping Call →</Link>
            <Link href={organizationStage ? `/audits/company-harness?stage=${encodeURIComponent(organizationStage)}` : '/audits/company-harness'} className="glass-button">Generate Full Scope &amp; Quote →</Link>
            <Link href="/workflows" className="glass-button">Explore Production Workflows →</Link>
          </div>
        </div>}
        {error && <p role="alert" className="text-[14px] text-red-600">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-3">{step > 0 ? <button type="button" className="glass-button" onClick={() => setStep(step - 1)} disabled={status === 'submitting'}>Back</button> : <span />}{step < 3 ? <button type="button" className="glass-button glass-button--primary" onClick={next} disabled={status === 'submitting'}>{status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : 'Next'}</button> : null}</div>
      </div>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-sm font-semibold">{value}</p></div> }
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) { return <button type="button" aria-pressed={active} onClick={onClick} className={`glass-chip cursor-pointer rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold transition-colors ${active ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{children}</button> }
