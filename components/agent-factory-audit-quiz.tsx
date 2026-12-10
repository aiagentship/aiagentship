'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

const TEAM_SIZES = ['1–5', '6–20', '21–50', '50+'] as const
const ORGANIZATION_STAGES = ['Startup / Boutique', 'Growth Business', 'Enterprise'] as const
const DEPARTMENTS = ['Sales & RFP', 'Finance & Diligence', 'Operations & Delivery', 'Legal & Compliance', 'Executive Intelligence'] as const
const BOTTLENECKS = [
  'Manual document review and copy-paste',
  'Fragmented knowledge across Drive, Notion, Slack, and transcripts',
  'Slow proposal and RFP turnaround',
  'Generic AI output without firm context',
  'Approval bottlenecks before client delivery',
] as const
const APPROVAL_GATES = ['Slack', 'Telegram', 'Both'] as const
const STEPS = ['Company footprint', 'Departments & bottleneck', 'Approval gate & work email', 'Confirmation & booking']

function toggle(list: string[], value: string) { return list.includes(value) ? list.filter((x) => x !== value) : [...list, value] }

export function AgentFactoryAuditQuiz() {
  const [step, setStep] = useState(0)
  const [companyName, setCompanyName] = useState('')
  const [url, setUrl] = useState('')
  const [teamSize, setTeamSize] = useState('')
  const [organizationStage, setOrganizationStage] = useState('')
  const [departments, setDepartments] = useState<string[]>([])
  const [bottleneck, setBottleneck] = useState('')
  const [gate, setGate] = useState('')
  const [email, setEmail] = useState('')
  const [bookingUrl, setBookingUrl] = useState('https://cal.com/rajivbhusalapp/scopingcall')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const [error, setError] = useState('')

  const progress = useMemo(() => Math.round((step / 3) * 100), [step])
  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'

  function validationError(current: number): string {
    if (current === 0) {
      if (!companyName.trim()) return 'Enter company name.'
      if (!url.trim()) return 'Enter company URL.'
      if (!teamSize) return 'Select team size.'
      if (!organizationStage) return 'Select organization stage.'
    }
    if (current === 1) {
      if (departments.length === 0) return 'Select at least one target department.'
      if (!bottleneck) return 'Select your primary bottleneck.'
    }
    if (current === 2) {
      if (!gate) return 'Select your approval gate preference.'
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
            audit_type: 'agent-factory',
            source_page: typeof window !== 'undefined' ? window.location.pathname : '/audits/agent-factory',
            company_name: companyName.trim(),
            website_url: url.trim(),
            email: email.trim(),
            team_size: teamSize,
            organization_stage: organizationStage,
            answers: {
              target_departments: departments,
              primary_bottleneck: bottleneck,
              approval_gate: gate,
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
      <span className="section-eyebrow">60-SECOND AGENT FACTORY AUDIT · DOMAIN-TRAINED EXPERT AGENTS</span>
      <h3 className="mt-3 text-lg font-semibold leading-snug">Mint Domain-Trained Expert Agents across every department in two weeks.</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-500">Identify which manual workflows to turn into Domain-Trained Expert Agents, map your SKILL.md playbooks and Precision RAG vs. Fine-Tuning needs, and design your Slack &amp; Telegram HITL calibration loop.</p>
      <p className="mt-3 text-[13px] text-slate-500">Step {step + 1} of 4: {STEPS[step]}</p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Step ${step + 1} of 4`}><div className="h-full rounded-full bg-slate-900 transition-transform" style={{ width: `${progress}%`, transformOrigin: 'left' }} /></div>

      <div className="mt-5 space-y-5">
        {step === 0 && <>
          <div><label htmlFor="af-company" className="block text-sm font-semibold">Company Name <span className="text-red-600">*</span></label><input id="af-company" name="company_name" autoComplete="organization" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={`${inputCls} mt-2`} /></div>
          <div><label htmlFor="af-url" className="block text-sm font-semibold">Website URL <span className="text-red-600">*</span></label><input id="af-url" name="website_url" type="url" inputMode="url" autoComplete="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" className={`${inputCls} mt-2`} /></div>
          <fieldset><legend className="text-sm font-semibold">Team Size <span className="text-red-600">*</span></legend><div className="mt-2 flex flex-wrap gap-2">{TEAM_SIZES.map((t) => <Chip key={t} active={teamSize === t} onClick={() => setTeamSize(t)}>{t}</Chip>)}</div></fieldset>
          <fieldset><legend className="text-sm font-semibold">Organization Stage <span className="text-red-600">*</span></legend><div className="mt-2 flex flex-wrap gap-2">{ORGANIZATION_STAGES.map((s) => <Chip key={s} active={organizationStage === s} onClick={() => setOrganizationStage(s)}>{s}</Chip>)}</div></fieldset>
        </>}

        {step === 1 && <>
          <fieldset><legend className="text-sm font-semibold">Target Departments <span className="text-red-600">*</span></legend><p className="mt-1 text-[12.5px] text-slate-500">Select every department that should get an Expert Agent.</p><div className="mt-2 flex flex-wrap gap-2">{DEPARTMENTS.map((d) => <Chip key={d} active={departments.includes(d)} onClick={() => setDepartments((v) => toggle(v, d))}>{d}</Chip>)}</div></fieldset>
          <fieldset><legend className="text-sm font-semibold">Primary Bottleneck <span className="text-red-600">*</span></legend><div className="mt-2 grid gap-2">{BOTTLENECKS.map((b) => <Chip key={b} active={bottleneck === b} onClick={() => setBottleneck(b)}>{b}</Chip>)}</div></fieldset>
        </>}

        {step === 2 && <>
          <fieldset><legend className="text-sm font-semibold">Approval Gate Preference <span className="text-red-600">*</span></legend><div className="mt-2 flex flex-wrap gap-2">{APPROVAL_GATES.map((g) => <Chip key={g} active={gate === g} onClick={() => setGate(g)}>{g}</Chip>)}</div></fieldset>
          <div><label htmlFor="af-email" className="block text-sm font-semibold">Work Email <span className="text-red-600">*</span></label><input id="af-email" name="email" type="email" autoComplete="email" spellCheck={false} required value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} mt-2`} /></div>
        </>}

        {step === 3 && <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-lg font-semibold">Your Agent Factory Blueprint</h3>
          <p className="text-[13.5px] font-semibold text-slate-800">Your custom Agent Factory PDF Blueprint is being compiled.</p>
          <p className="text-[13px] leading-relaxed text-slate-600">Live site &amp; industry verification is running now, check {email} in ~30 seconds.</p>
          <div className="grid gap-3 sm:grid-cols-3"><Metric label="Departments" value={String(departments.length)} /><Metric label="Approval gate" value={gate} /><Metric label="Organization stage" value={organizationStage} /></div>
          <div className="flex flex-wrap gap-2">
            <Link href={bookingUrl} className="glass-button glass-button--primary">Book Your Agent Factory Scoping Call →</Link>
            <Link href="/workflows" className="glass-button">Explore Production Workflows →</Link>
          </div>
        </div>}

        {error && <p role="alert" className="text-[14px] text-red-600">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {step > 0 && step < 3 ? <button type="button" className="glass-button" onClick={() => setStep(step - 1)} disabled={status === 'submitting'}>Back</button> : <span />}
          {step < 3 ? <button type="button" className="glass-button glass-button--primary" onClick={next} disabled={status === 'submitting'}>{status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : step === 2 ? 'Generate My Agent Factory Blueprint →' : 'Next'}</button> : null}
        </div>
      </div>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-sm font-semibold">{value}</p></div> }
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) { return <button type="button" aria-pressed={active} onClick={onClick} className={`glass-chip cursor-pointer rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold transition-colors ${active ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{children}</button> }
