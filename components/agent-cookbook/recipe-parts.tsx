'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  DIFFICULTY_LABELS,
  type CookbookRecipe,
  type RecipeBlueprint,
} from '@/lib/agent-cookbook/types'

/* ------------------------------------------------------------------ copy */

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        })
      }}
      className="glass-chip cursor-pointer"
      aria-live="polite"
    >
      {copied ? 'Copied' : label}
    </button>
  )
}

/* ------------------------------------------------------------------ meta */

export function RecipeMeta({ recipe }: { recipe: CookbookRecipe }) {
  const items: { label: string; value: string }[] = [
    { label: 'Trigger', value: recipe.trigger },
    { label: 'Required tools & APIs', value: recipe.tools.join(' · ') },
    { label: 'Built for', value: recipe.industry === 'General' ? 'Any industry' : recipe.industry },
    { label: 'Time-to-value (typical)', value: recipe.timeToValue },
    { label: 'Build size', value: DIFFICULTY_LABELS[recipe.difficulty] },
  ]
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="glass-inset p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">{item.label}</p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed">{item.value}</p>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ flow */

export function RecipeFlow({ steps }: { steps: CookbookRecipe['steps'] }) {
  return (
    <ol className="relative ml-3 space-y-0 border-l-2 border-dashed" style={{ borderColor: 'var(--hairline)' }}>
      {steps.map((step, i) => (
        <li key={i} className="relative pb-6 pl-6 last:pb-0">
          <span
            className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white"
            style={{ background: 'var(--primary)' }}
            aria-hidden
          >
            {i + 1}
          </span>
          <div className="rounded-xl border border-hairline bg-white/[.04] p-4">
            <p className="text-[13px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
              {step.agent}
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed">{step.action}</p>
            <p className="mt-2 flex items-start gap-1.5 text-[12px] text-text-dim">
              <span aria-hidden style={{ color: 'var(--primary)' }}>↓</span>
              <span>{step.handoff}</span>
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/* ----------------------------------------------------------------- code */

function prettyJson(raw: string): string {
  try {
    return JSON.stringify(JSON.parse(raw), null, 2)
  } catch {
    return raw
  }
}

export function RecipeCode({ skill, workflow }: { skill: string; workflow: string }) {
  const [tab, setTab] = useState<'skill' | 'workflow'>('skill')
  const text = tab === 'skill' ? skill : prettyJson(workflow)
  return (
    <div className="overflow-hidden rounded-2xl border border-hairline">
      <div className="flex items-center justify-between gap-2 border-b border-hairline bg-white/[.06] px-3 py-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('skill')}
            className={`glass-chip cursor-pointer ${tab === 'skill' ? 'glass-chip--accent' : ''}`}
          >
            SKILL.md
          </button>
          <button
            type="button"
            onClick={() => setTab('workflow')}
            className={`glass-chip cursor-pointer ${tab === 'workflow' ? 'glass-chip--accent' : ''}`}
          >
            Workflow JSON
          </button>
        </div>
        <CopyButton text={text} label={`Copy ${tab === 'skill' ? 'SKILL.md' : 'JSON'}`} />
      </div>
      <pre
        className="max-h-[480px] overflow-auto bg-[rgba(13,32,30,.94)] px-4 py-4 text-[12.5px] leading-relaxed text-[#E7EFEA]"
        style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}
      >
        <code>{text}</code>
      </pre>
    </div>
  )
}

/* ------------------------------------------------------------ blueprint */

const UNLOCK_KEY = 'cookbook:unlocked'

function readUnlocked(): string[] {
  try {
    return JSON.parse(localStorage.getItem(UNLOCK_KEY) || '[]')
  } catch {
    return []
  }
}

export function BlueprintGate({
  slug,
  title,
  blueprint,
  recipeData,
}: {
  slug: string
  title: string
  blueprint: RecipeBlueprint
  recipeData?: CookbookRecipe
}) {
  const [unlocked, setUnlocked] = useState(false)
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'running' | 'error'>('idle')
  const [error, setError] = useState('')
  const [emailSent, setEmailSent] = useState(false)

  useEffect(() => {
    if (readUnlocked().includes(slug)) setUnlocked(true)
  }, [slug])

  async function unlock() {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setState('error')
      setError('Enter a valid email address.')
      return
    }
    setState('running')
    setError('')
    try {
      const response = await fetch('/api/agent-cookbook/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, recipe: slug, title, ...(recipeData ? { recipeData } : {}) }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'Could not unlock the blueprint.')
      setEmailSent(Boolean(body.emailSent))
      setUnlocked(true)
      try {
        localStorage.setItem(UNLOCK_KEY, JSON.stringify([...new Set([...readUnlocked(), slug])]))
      } catch {}
    } catch (err) {
      setState('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (unlocked) {
    return (
      <div className="space-y-4 rounded-2xl p-5" style={{ border: '1px solid rgba(232,163,23,.45)', background: 'rgba(232,163,23,.1)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12.5px] font-semibold uppercase tracking-wide" style={{ color: 'var(--accent-ink)' }}>
            Blueprint · unlocked
          </p>
          {emailSent && <span className="text-[12px] text-text-dim">A copy is on its way to your inbox.</span>}
        </div>
        <p className="text-[14px] leading-relaxed text-muted-foreground">{blueprint.architecture}</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <BlueprintList heading="Guardrails" items={blueprint.guardrails} />
          <BlueprintList heading="Metrics worth watching" items={blueprint.metrics} />
          <BlueprintList heading="Failure modes" items={blueprint.failureModes} />
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl p-5" style={{ border: '1px dashed rgba(232,163,23,.55)', background: 'rgba(232,163,23,.07)' }}>
      <p className="text-[12.5px] font-semibold uppercase tracking-wide" style={{ color: 'var(--accent-ink)' }}>
        Locked: the deeper blueprint
      </p>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
        Architecture, guardrails, metrics worth watching and the failure modes that break first.
        Unlock it with your email and we will send the blueprint with the recipe link.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor={`unlock-${slug}`}>
          Email address
        </label>
        <input
          id={`unlock-${slug}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') unlock()
          }}
          placeholder="you@company.com"
          className="glass-input min-w-0 flex-1 px-4 py-3 text-[14px]"
        />
        <button type="button" onClick={unlock} disabled={state === 'running'} className="glass-button glass-button--primary">
          {state === 'running' ? 'Unlocking…' : 'Unlock blueprint'}
        </button>
      </div>
      {state === 'error' && (
        <p role="alert" className="mt-2 text-[13px]" style={{ color: 'var(--destructive)' }}>
          {error}
        </p>
      )}
      <p className="mt-2 text-[11.5px] text-text-dim">One email per unlock. Unsubscribe by replying to any message.</p>
    </div>
  )
}

function BlueprintList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">{heading}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-[13px] leading-relaxed">
            <span aria-hidden style={{ color: 'var(--primary)' }}>·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ----------------------------------------------------------------- card */

export function RecipeCard({ recipe }: { recipe: CookbookRecipe }) {
  return (
    <Link
      href={`/agent-cookbook/${recipe.slug}`}
      className="group flex flex-col rounded-2xl border border-hairline bg-white/[.04] p-4 transition hover:bg-white/[.09] hover:shadow-[0_10px_30px_rgba(15,61,62,.12)]"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="glass-chip py-0.5 text-[10.5px]">{recipe.department}</span>
        {recipe.industry !== 'General' && (
          <span className="glass-chip py-0.5 text-[10.5px]">{recipe.industry}</span>
        )}
        <span className="text-[11px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
          {recipe.bottleneck}
        </span>
      </div>
      <h3 className="mt-2.5 text-[15.5px] font-semibold leading-snug">{recipe.title}</h3>
      <p className="mt-1.5 line-clamp-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">{recipe.summary}</p>
      <div className="mt-3 flex flex-wrap gap-1">
        {recipe.stack.slice(0, 4).map((s) => (
          <span key={s} className="rounded-full border border-hairline px-2 py-0.5 text-[10.5px] text-text-dim">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-hairline pt-3 text-[11.5px] text-text-dim">
        <span>{recipe.timeToValue} · {DIFFICULTY_LABELS[recipe.difficulty]}</span>
        <span className="font-semibold transition group-hover:translate-x-0.5" style={{ color: 'var(--accent-ink)' }}>
          Open recipe →
        </span>
      </div>
    </Link>
  )
}
