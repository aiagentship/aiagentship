'use client'

import { useMemo, useState } from 'react'

const TEAM_SIZES = ['1–5 people', '6–20 people', '21–50 people', '50+ people'] as const
const AI_SETUPS = [
  'Team manually typing prompts into ChatGPT / Claude web',
  'Operators / devs using Claude Code, Codex, or Cursor manually',
  'Basic Zapier / Make workflows that break frequently',
  'Starting fresh — want production agent infrastructure from day one',
] as const
const WEEKLY_HOURS = ['5–10 hrs/wk', '10–25 hrs/wk', '25–50+ hrs/wk'] as const

const TOOLS = [
  'Google Workspace / Drive',
  'Notion / Docs',
  'Slack / Microsoft Teams',
  'Fireflies / Call Transcripts',
  'Linear / Jira / ClickUp',
  'HubSpot / Salesforce',
  'GitHub / Codebase',
  'Stripe / QuickBooks',
] as const

const WORKFLOWS = [
  'Sales & Post-Call SOW / Proposal Generation',
  'Zero-Touch Client Onboarding & Project Kickoff',
  'Customer Support & Inbox Triage',
  'Daily Executive & Pipeline Briefings',
  'High-Volume PDF & Financial Reconciliation (ADP Module)',
] as const

const STEPS = ['Company & current AI usage', 'Knowledge & tool stack', 'Priority workflows', 'Blueprint delivery']

export function CompanyHarnessAuditQuiz({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0)
  const [companyName, setCompanyName] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [teamSize, setTeamSize] = useState('')
  const [currentAiSetup, setCurrentAiSetup] = useState('')
  const [weeklyPromptingHours, setWeeklyPromptingHours] = useState('')
  const [toolStack, setToolStack] = useState<string[]>([])
  const [priorityWorkflows, setPriorityWorkflows] = useState<string[]>([])
  const [fullName, setFullName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  const toggle = (list: string[], setList: (v: string[]) => void, val: string) =>
    setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val])

  const progress = useMemo(() => Math.round((step / 3) * 100), [step])
  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'

  function validationError(currentStep: number): string {
    if (currentStep === 0) {
      if (!companyName.trim()) return 'Enter your company name.'
      if (!websiteUrl.trim()) return 'Enter your company website.'
      if (!teamSize) return 'Select your team size.'
      if (!currentAiSetup) return 'Select your current AI setup.'
      if (!weeklyPromptingHours) return 'Select weekly prompting hours.'
    }
    if (currentStep === 3) {
      if (!fullName.trim()) return 'Enter your full name.'
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(workEmail.trim())) return 'Enter a valid work email.'
    }
    return ''
  }

  function goNext() {
    const message = validationError(step)
    if (message) { setError(message); return }
    setError('')
    setStep((s) => Math.min(3, s + 1))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const message = validationError(0) || validationError(3)
    if (message) { setError(message); return }

    setStatus('submitting'); setError('')
    try {
      const res = await fetch('/api/harness-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_name: companyName.trim(),
          website_url: websiteUrl.trim(),
          team_size: teamSize,
          current_ai_setup: currentAiSetup,
          weekly_prompting_hours: weeklyPromptingHours,
          tool_stack: toolStack,
          priority_workflows: priorityWorkflows,
          full_name: fullName.trim(),
          work_email: workEmail.trim(),
          source: typeof window !== 'undefined' ? window.location.href : '/',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Submission failed. Please try again.')
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.')
    }
  }

  if (status === 'done') {
    return (
      <div className="glass-panel glass-strong p-6 md:p-8 text-center">
        <h3 className="text-xl font-semibold">Your Company Harness Blueprint is on the way.</h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
          We sent your blueprint, Agent Readiness Score, reclaimed-hours estimate, recommended MCP connectors, Skills Packs, Sandboxed Agent Computer spec, and fixed 7-day deployment quote to {workEmail}.
        </p>
      </div>
    )
  }

  return (
    <div className={`glass-panel glass-strong p-6 md:p-8 ${compact ? '' : ''}`}>
      <span className="section-eyebrow">60-Second Company Harness Audit</span>
      <h3 className="mt-3 text-lg font-semibold">Generate My Company Harness Blueprint</h3>
      <p className="mt-2 text-[13px] text-text-dim">Step {step + 1} of 4: {STEPS[step]}</p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Step ${step + 1} of 4`}>
        <div className="h-full rounded-full bg-[#111111] transition-all" style={{ width: `${progress}%` }} />
      </div>

      <form onSubmit={onSubmit} className="mt-4 space-y-5">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="cha-company" className="block text-sm font-semibold">Company Name <Required /></label>
              <input id="cha-company" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={`${inputCls} mt-2`} />
            </div>
            <div>
              <label htmlFor="cha-website" className="block text-sm font-semibold">Company Website URL <Required /></label>
              <input id="cha-website" type="text" inputMode="url" required value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} placeholder="https://yourcompany.com" className={`${inputCls} mt-2`} />
            </div>
            <div>
              <p className="text-sm font-semibold">Team Size <Required /></p>
              <div className="mt-2 flex flex-wrap gap-2">
                {TEAM_SIZES.map((t) => <Chip key={t} active={teamSize === t} onClick={() => setTeamSize(t)}>{t}</Chip>)}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Current AI Setup <Required /></p>
              <div className="mt-2 grid gap-2">
                {AI_SETUPS.map((a) => <Chip key={a} active={currentAiSetup === a} onClick={() => setCurrentAiSetup(a)}>{a}</Chip>)}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Weekly Prompting Hours <Required /></p>
              <div className="mt-2 flex flex-wrap gap-2">
                {WEEKLY_HOURS.map((h) => <Chip key={h} active={weeklyPromptingHours === h} onClick={() => setWeeklyPromptingHours(h)}>{h}</Chip>)}
              </div>
            </div>
          </>
        )}

        {step === 1 && (
          <div>
            <p className="text-sm font-semibold">Where your knowledge and work live</p>
            <p className="mt-1 text-[12.5px] text-text-dim">MCP stack mapping</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TOOLS.map((t) => <Chip key={t} active={toolStack.includes(t)} onClick={() => toggle(toolStack, setToolStack, t)}>{t}</Chip>)}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-sm font-semibold">Which workflows should run without you first?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {WORKFLOWS.map((w) => <Chip key={w} active={priorityWorkflows.includes(w)} onClick={() => toggle(priorityWorkflows, setPriorityWorkflows, w)}>{w}</Chip>)}
            </div>
          </div>
        )}

        {step === 3 && (
          <>
            <div className="rounded-xl border border-hairline p-4 text-[13.5px] text-muted-foreground">
              <p className="font-semibold">Your fixed 7-day deployment quote</p>
              <p className="mt-1">{teamSize === '21–50 people' || teamSize === '50+ people' ? '$10,000 Multi-Department Harness' : '$5,000 Core Single-Team Harness'} for {teamSize || 'your team'}.</p>
            </div>
            <div>
              <label htmlFor="cha-name" className="block text-sm font-semibold">Full Name <Required /></label>
              <input id="cha-name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className={`${inputCls} mt-2`} />
            </div>
            <div>
              <label htmlFor="cha-email" className="block text-sm font-semibold">Work Email <Required /></label>
              <input id="cha-email" type="email" required value={workEmail} onChange={(e) => setWorkEmail(e.target.value)} className={`${inputCls} mt-2`} />
            </div>
          </>
        )}

        {error && <p role="alert" className="text-[14px]" style={{ color: 'var(--destructive)' }}>{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="glass-button">Back</button> : <span />}
          {step < 3 ? (
            <button type="button" onClick={goNext} className="glass-button glass-button--primary">Next</button>
          ) : (
            <button type="submit" disabled={status === 'submitting'} className="glass-button glass-button--primary">
              {status === 'submitting' ? 'Generating blueprint…' : 'Generate My Company Harness Blueprint →'}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

function Required() {
  return <span className="text-destructive" aria-hidden="true">*</span>
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick}
      className={`glass-chip cursor-pointer px-3 py-1.5 text-left text-[12.5px] font-semibold transition ${active ? 'glass-chip--accent' : 'hover:border-white/90'}`}>
      {children}
    </button>
  )
}
