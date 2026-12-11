'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

const TEAM_SIZES = ['1–5', '6–20', '21–50', '50+'] as const
const ORGANIZATION_STAGES = ['Startup / Boutique', 'Growth Business', 'Enterprise'] as const
const AI_SETUPS = [
  'Team manually typing prompts into ChatGPT / Claude web',
  'Operators / devs using Claude Code, Codex, or Cursor manually',
  'Basic Zapier / Make workflows that break frequently',
  'Starting fresh: want production agent infrastructure from day one',
] as const
const WEEKLY_HOURS = ['5-10 hrs/wk', '10-25 hrs/wk', '25-50+ hrs/wk'] as const

const TOOLS = [
  'Google Workspace / Drive',
  'Notion / Confluence',
  'Slack / Microsoft Teams',
  'Fireflies / Call Transcripts',
  'HubSpot / Salesforce',
  'Linear / Jira',
  'Internal Financial / Deal Models',
] as const

const WORKFLOWS = [
  'Executive & Corporate Intelligence Expert (Two-page decision drafts in Slack)',
  'Deal, RFP & Revenue Expert Agent (Cited account trackers & priced SOWs)',
  'Financial Tie-Out & Diligence Expert (Verified diligence packs & tie-outs)',
  'Market & Competitive Intelligence Expert Agent (Daily cited research trackers)',
  'Operations & Scope Governance Expert (Transcript-to-project scope & briefs)',
] as const

const STEPS = ['Organization & current AI usage', 'Company Brain sources', 'Domain-Trained Expert Agent workflows', 'Contact & instant blueprint']

type Blueprint = {
  agent_readiness_score?: number
  annual_hours_reclaimed?: number
  estimated_dollar_value_reclaimed?: number
  recommended_mcp_connectors?: string[]
  custom_skills_packs?: string[]
  sandboxed_agent_computer?: { spec?: string; monthlyComputeEstimate?: string }
  fixed_7_day_deployment_quote?: { price?: string; label?: string }
  domain_expert_agents?: string[]
}

export function CompanyHarnessAuditQuiz({ compact = false, initialCompanyName = '', initialWebsiteUrl = '', initialOrganizationStage = '' }: { compact?: boolean; initialCompanyName?: string; initialWebsiteUrl?: string; initialOrganizationStage?: string }) {
  const [step, setStep] = useState(0)
  const [companyName, setCompanyName] = useState(initialCompanyName)
  const [websiteUrl, setWebsiteUrl] = useState(initialWebsiteUrl)
  const [teamSize, setTeamSize] = useState('')
  const [organizationStage, setOrganizationStage] = useState(initialOrganizationStage)
  const [currentAiSetup, setCurrentAiSetup] = useState('')
  const [weeklyPromptingHours, setWeeklyPromptingHours] = useState('')
  const [toolStack, setToolStack] = useState<string[]>([])
  const [priorityWorkflows, setPriorityWorkflows] = useState<string[]>([])
  const [fullName, setFullName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [bookingUrl, setBookingUrl] = useState('https://cal.com/rajivbhusalapp/scopingcall')

  const toggle = (list: string[], setList: (v: string[]) => void, val: string) =>
    setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val])

  const progress = useMemo(() => Math.round((step / 3) * 100), [step])
  const inputCls = 'glass-input w-full px-4 py-3 text-[15px]'

  function validationError(currentStep: number): string {
    if (currentStep === 0) {
      if (!companyName.trim()) return 'Enter your company name.'
      if (!websiteUrl.trim()) return 'Enter your company website URL.'
      if (!teamSize) return 'Select your team size.'
      if (!organizationStage) return 'Select your organization stage.'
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
          organization_stage: organizationStage,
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
      setBlueprint(data.blueprint ?? {})
      setBookingUrl(typeof data.booking_url === 'string' && data.booking_url ? data.booking_url : 'https://cal.com/rajivbhusalapp/scopingcall')
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.')
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
        <span className="section-eyebrow">Company Harness &amp; Domain-Trained Expert Agent Blueprint</span>
        <h3 className="mt-3 text-xl font-semibold">Your Company Harness &amp; Domain-Trained Expert Agent Blueprint</h3>
        <p className="mt-2 text-[13.5px] font-semibold text-slate-800">Your custom Company Harness PDF Blueprint is being compiled.</p>
        <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
          Live site &amp; industry verification is running now, check {workEmail} in ~30 seconds. On-screen summary below. Numbers are planning estimates from your answers, not guarantees.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Metric label="Agent Readiness Score" value={`${blueprint?.agent_readiness_score ?? '-'} / 100`} />
          <Metric label="Annual hours reclaimed" value={`${(blueprint?.annual_hours_reclaimed ?? 0).toLocaleString()} hrs/yr`} />
          <Metric label="Estimated dollar value reclaimed" value={`$${(blueprint?.estimated_dollar_value_reclaimed ?? 0).toLocaleString()}`} />
          <Metric label="First engagement" value={blueprint?.fixed_7_day_deployment_quote?.price ?? '$10,000'} />
          <Metric label="Agent Computer" value={blueprint?.sandboxed_agent_computer?.spec ?? '2 vCPU / 4GB RAM'} />
          <Metric label="Role evaluation" value="Job criteria, evidence standards, approval thresholds, handoffs, and cost per completed task" />
        </div>
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13px] text-muted-foreground">
          <p><strong>Domain-Trained Expert Agent roles:</strong> {(blueprint?.domain_expert_agents ?? WORKFLOWS).slice(0, 5).join('; ')}</p>
          <p className="mt-2"><strong>MCP connectors:</strong> {(blueprint?.recommended_mcp_connectors ?? []).join(', ') || 'Scoped from your stack'}</p>
          <p className="mt-2"><strong>Skills Packs:</strong> {(blueprint?.custom_skills_packs ?? []).join(', ') || 'Scoped from your workflows'}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={bookingUrl} className="glass-button glass-button--primary">Book Your Company Harness Scoping Call →</Link>
          <Link href="/workflows" className="glass-button">Explore Production Workflows →</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8 ${compact ? '' : ''}`}>
      <span className="section-eyebrow">60-SECOND COMPANY BRAIN &amp; HARNESS AUDIT</span>
      <h3 className="mt-3 text-lg font-semibold leading-snug">Start with one high-value workflow. Scale to a company-wide knowledge workforce.</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-text-dim">Map your first department Domain-Trained Expert Agent, required Company Brain sources, MCP connectors, and two weeks deployment investment in under a minute.</p>
      <p className="mt-3 text-[13px] text-text-dim">Step {step + 1} of 4: {STEPS[step]}</p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Step ${step + 1} of 4`}>
        <div className="h-full rounded-full bg-slate-900 transition-transform" style={{ width: `${progress}%` }} />
      </div>

      <form onSubmit={onSubmit} className="mt-5 space-y-5">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="cha-company" className="block text-sm font-semibold">Company Name <Required /></label>
              <input id="cha-company" name="company_name" autoComplete="organization" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={`${inputCls} mt-2`} />
            </div>
            <div>
              <label htmlFor="cha-website" className="block text-sm font-semibold">Company Website URL <Required /></label>
              <input id="cha-website" name="website_url" type="url" inputMode="url" autoComplete="url" required value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} placeholder="https://yourcompany.com" className={`${inputCls} mt-2`} />
            </div>
            <div>
              <p className="text-sm font-semibold">Team Size <Required /></p>
              <div className="mt-2 flex flex-wrap gap-2">
                {TEAM_SIZES.map((t) => <Chip key={t} active={teamSize === t} onClick={() => setTeamSize(t)}>{t}</Chip>)}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Organization Stage <Required /></p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ORGANIZATION_STAGES.map((stage) => <Chip key={stage} active={organizationStage === stage} onClick={() => setOrganizationStage(stage)}>{stage}</Chip>)}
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
            <p className="text-sm font-semibold">Where Your Firm&rsquo;s Frameworks, Transcripts &amp; Intelligence Live</p>
            <p className="mt-1 text-[12.5px] text-text-dim">Company Brain sources. Select all that apply.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TOOLS.map((t) => <Chip key={t} active={toolStack.includes(t)} onClick={() => toggle(toolStack, setToolStack, t)}>{t}</Chip>)}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-sm font-semibold">Which Domain-Trained Expert Agent Workflow Should Run First?</p>
            <p className="mt-1 text-[12.5px] text-text-dim">Select primary and expansion agents. Choose any that apply.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {WORKFLOWS.map((w) => <Chip key={w} active={priorityWorkflows.includes(w)} onClick={() => toggle(priorityWorkflows, setPriorityWorkflows, w)}>{w}</Chip>)}
            </div>
          </div>
        )}

        {step === 3 && (
          <>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13.5px] text-muted-foreground">
              <p className="font-semibold">Your fixed two weeks deployment investment</p>
              <p className="mt-1">{(teamSize === '21–50' || teamSize === '50+') ? 'From $25,000 Recovery Sprint' : '$10,000 Recovery Map (credited toward your Sprint)'} for {teamSize || 'your team'}.</p>
            </div>
            <div>
              <label htmlFor="cha-name" className="block text-sm font-semibold">Full Name <Required /></label>
              <input id="cha-name" name="full_name" autoComplete="name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className={`${inputCls} mt-2`} />
            </div>
            <div>
              <label htmlFor="cha-email" className="block text-sm font-semibold">Work Email <Required /></label>
              <input id="cha-email" name="work_email" type="email" autoComplete="email" spellCheck={false} required value={workEmail} onChange={(e) => setWorkEmail(e.target.value)} className={`${inputCls} mt-2`} />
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
              {status === 'submitting' ? 'Dispatching to Forward Deployed Operator Engine…' : 'Generate My Company Harness Blueprint →'}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

function Required() {
  return <span className="text-red-600" aria-hidden="true">*</span>
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-[11px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick}
      className={`glass-chip cursor-pointer px-3 py-1.5 text-left text-[12.5px] font-semibold transition ${active ? 'glass-chip--accent' : 'hover:border-slate-900'}`}>
      {children}
    </button>
  )
}
