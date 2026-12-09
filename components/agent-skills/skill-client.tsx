'use client'

import { useState } from 'react'
import Link from 'next/link'

type SkillResult = {
  skill_markdown: string
  summary: string
  suggested_filename: string
}

const AUTONOMY_OPTIONS = [
  { value: 'suggests', label: 'Suggests only (proposes, never acts)' },
  { value: 'drafts', label: 'Drafts for review (default)' },
  { value: 'acts-with-approval', label: 'Acts, but asks before anything leaves the company' },
  { value: 'acts-autonomously', label: 'Acts autonomously within its scope' },
]

export function AgentSkillClient() {
  const [name, setName] = useState('')
  const [purpose, setPurpose] = useState('')
  const [triggers, setTriggers] = useState('')
  const [tools, setTools] = useState('')
  const [knowledge, setKnowledge] = useState('')
  const [autonomy, setAutonomy] = useState('drafts')
  const [outputs, setOutputs] = useState('')
  const [guardrails, setGuardrails] = useState('')

  const [state, setState] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [result, setResult] = useState<SkillResult | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  async function generate() {
    if (!name.trim() || !purpose.trim()) {
      setError('Give the agent a name and a purpose to start.')
      return
    }
    setState('running')
    setError('')
    setResult(null)
    try {
      const response = await fetch('/api/agent-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          purpose,
          triggers,
          tools,
          knowledge,
          autonomy,
          outputs,
          guardrails,
        }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'The skill could not be generated. Please try again.')
      setResult(body.skill as SkillResult)
      setState('done')
    } catch (err) {
      setState('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  function copy() {
    if (!result) return
    navigator.clipboard.writeText(result.skill_markdown).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function download() {
    if (!result) return
    const blob = new Blob([result.skill_markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = result.suggested_filename || 'agent-skill.md'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const field = (id: string, label: string, value: string, onChange: (v: string) => void, placeholder: string, rows?: number) => (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
      {rows ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className="glass-input w-full px-4 py-3 text-[14px] leading-relaxed"
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="glass-input w-full px-4 py-3 text-[14px]"
        />
      )}
    </div>
  )

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">Free agent app</span>
        <h1 className="mx-auto mt-3 max-w-3xl">Agent Skill Generator</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Describe an agent you want and get a complete, copy-paste-ready SKILL.md for Claude Code, OpenCode, Cursor and similar harnesses. No sign-up, no cost.
        </p>
      </header>

      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-3xl p-5 sm:p-8 space-y-5">
          {field('name', 'Agent name', name, setName, 'e.g. Proposal Writer')}
          {field('purpose', 'What it does', purpose, setPurpose, 'Drafts client proposals from a brief, using past proposals and the firm template.', 3)}
          {field('triggers', 'When it should run', triggers, setTriggers, 'New qualified lead, RFP received, or on request from the account lead.', 2)}
          {field('tools', 'Tools and integrations it may use', tools, setTools, 'Google Docs, CRM, Zapier (comma separated)')}
          {field('knowledge', 'Knowledge it may read', knowledge, setKnowledge, 'services, past proposals, pricing policy (comma separated)')}
          <div className="space-y-2">
            <label htmlFor="autonomy" className="block text-sm font-semibold">Autonomy level</label>
            <select
              id="autonomy"
              value={autonomy}
              onChange={(e) => setAutonomy(e.target.value)}
              className="glass-input w-full px-4 py-3 text-[14px]"
            >
              {AUTONOMY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          {field('outputs', 'What it should produce', outputs, setOutputs, 'A proposal draft in Google Docs, routed to a human for pricing review.', 2)}
          {field('guardrails', 'Guardrails (what it must never do)', guardrails, setGuardrails, 'Never quote a price, never send anything to a client, never invent case studies.', 2)}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={generate}
              disabled={state === 'running'}
              className="glass-button glass-button--primary"
            >
              {state === 'running' ? 'Generating…' : 'Generate skill'}
            </button>
            {state === 'running' && (
              <span className="text-[13.5px] text-text-dim" aria-live="polite">
                Writing the skill…
              </span>
            )}
          </div>

          {state === 'error' && (
            <p role="alert" className="text-[14px]" style={{ color: 'var(--destructive)' }}>
              {error}
            </p>
          )}
        </div>
      </section>

      {result && state === 'done' && (
        <section className="!py-10 space-y-6">
          <div className="glass-panel p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="section-eyebrow">Generated skill</p>
                <p className="mt-2 text-[14px] text-muted-foreground">{result.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={copy} className="glass-button">
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button type="button" onClick={download} className="glass-button glass-button--primary">
                  Download {result.suggested_filename}
                </button>
              </div>
            </div>
            <pre className="mt-6 overflow-x-auto rounded-xl border border-hairline bg-black/40 p-4 text-[13px] leading-relaxed whitespace-pre-wrap">
              <code>{result.skill_markdown}</code>
            </pre>
            <p className="mt-4 text-[12.5px] text-text-dim">
              Save as <code className="text-foreground">{result.suggested_filename}</code> in your project's skills folder (e.g. <code className="text-foreground">.claude/skills/</code>, <code className="text-foreground">.opencode/skills/</code>, or <code className="text-foreground">.cursor/rules/</code>) and the agent will pick it up.
            </p>
          </div>

          <div className="glass-panel p-6 sm:p-8">
            <h2 className="!text-2xl">Want this running as a real agent?</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              A skill file is the spec. Turning it into a working agent with the right brain, tools and review gates is what we build. If this skill maps to a real workflow in your firm, book 15-minute scoping call and we will scope it.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/audits/revenue/billable-hour-leak" className="glass-button glass-button--primary">
                Run the Billable-Hour Leak Audit
              </Link>
              <Link href="/services" className="glass-button">
                See what a build includes
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
