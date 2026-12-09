'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LLM_MODELS, TIER_LABELS, TIER_COLORS } from '@/lib/ai-cost-estimator/models'
import { scoreModels, allProviders, describePriorities, type Weights, type Filters, type ScoredModel } from '@/lib/model-recommender/scoring'

type Explanation = {
  headline: string
  why: string
  tradeoffs: string
  alternatives: string[]
}

const PRESETS: { id: string; label: string; weights: Weights; description: string }[] = [
  { id: 'balanced', label: 'Balanced', weights: { intelligence: 5, speed: 5, cost: 5, context: 3 }, description: 'Equal weight on quality, speed and cost.' },
  { id: 'chat', label: 'Live chat / voice', weights: { intelligence: 4, speed: 9, cost: 6, context: 2 }, description: 'Low latency and high throughput first.' },
  { id: 'batch', label: 'Batch / high volume', weights: { intelligence: 5, speed: 3, cost: 9, context: 4 }, description: 'Cheapest model that is smart enough.' },
  { id: 'agent', label: 'Coding agent', weights: { intelligence: 8, speed: 4, cost: 4, context: 7 }, description: 'Smart, long context, tool use.' },
  { id: 'rag', label: 'RAG / long docs', weights: { intelligence: 6, speed: 4, cost: 5, context: 9 }, description: 'Huge context window first.' },
  { id: 'frontier', label: 'Max quality', weights: { intelligence: 10, speed: 2, cost: 1, context: 5 }, description: 'Best intelligence regardless of cost.' },
]

export function ModelRecommenderClient() {
  const router = useRouter()
  const [weights, setWeights] = useState<Weights>({ intelligence: 5, speed: 5, cost: 5, context: 3 })
  const [presetId, setPresetId] = useState('balanced')
  const [minIq, setMinIq] = useState(0)
  const [maxPrice, setMaxPrice] = useState(50)
  const [openOnly, setOpenOnly] = useState(false)
  const [freeOnly, setFreeOnly] = useState(false)
  const [reasoningOnly, setReasoningOnly] = useState(false)
  const [selectedProviders, setSelectedProviders] = useState<string[]>([])

  // The user's actual job / use case, so the AI explanation fits their work.
  const [job, setJob] = useState('')

  const [expState, setExpState] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [explanation, setExplanation] = useState<Explanation | null>(null)
  const [expError, setExpError] = useState('')

  const filters: Filters = {
    minIntelligence: minIq,
    maxBlendedPrice: maxPrice,
    openWeightsOnly: openOnly,
    freeTierOnly: freeOnly,
    reasoningOnly,
    providers: selectedProviders,
  }

  const ranked = useMemo(() => scoreModels(weights, filters), [weights, minIq, maxPrice, openOnly, freeOnly, reasoningOnly, selectedProviders])

  const providers = useMemo(() => allProviders(), [])

  function applyPreset(id: string) {
    setPresetId(id)
    const p = PRESETS.find((x) => x.id === id)
    if (p) setWeights(p.weights)
  }
  function toggleProvider(p: string) {
    setSelectedProviders((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]))
  }

  async function explainTop() {
    if (ranked.length === 0) return
    setExpState('running')
    setExpError('')
    setExplanation(null)
    const top = ranked.slice(0, 5)
    const topModelsText = top
      .map((s) => `#${s.rank} ${s.model.name} (${s.model.provider}) - score ${s.score}/100 (IQ +${s.breakdown.intelligence}, speed +${s.breakdown.speed}, cost +${s.breakdown.cost}, context +${s.breakdown.context}), IQ ${s.model.intelligence}, ${s.model.speedTps} tok/s, $${((s.model.inputPer1M + s.model.outputPer1M) / 2).toFixed(2)}/1M blended, ${s.model.contextK}K ctx${s.model.notes ? ', ' + s.model.notes : ''}`)
      .join('\n')
    try {
      const response = await fetch('/api/model-recommender', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weights,
          job: job.trim(),
          filters: `min IQ ${minIq}, max blended price $${maxPrice}/1M, open-weights only: ${openOnly}, free tier only: ${freeOnly}, reasoning only: ${reasoningOnly}, providers: ${selectedProviders.length ? selectedProviders.join(', ') : 'all'}`,
          topModels: topModelsText,
        }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'Could not generate an explanation.')
      setExplanation(body.explanation)
      setExpState('done')
    } catch (err) {
      setExpState('error')
      setExpError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  const maxScore = ranked.length ? ranked[0].score : 1
  const prioritiesText = describePriorities(weights)

  function compareInEstimator() {
    const ids = ranked.slice(0, 6).map((s) => s.model.id)
    if (ids.length === 0) return
    router.push(`/ai-cost-estimator?models=${ids.join(',')}&goal=balanced`)
  }

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">Free agent app · powered by Artificial Analysis-style benchmarks</span>
        <h1 className="mx-auto mt-3 max-w-3xl">AI Model Recommender</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Describe your job, set your priorities for intelligence, speed, cost and context, and get a ranked list of the
          best models for your work across {LLM_MODELS.length} models from every major provider. Free, no sign-up.
        </p>
      </header>

      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-5xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-2xl">1. Your priorities</h2>
            <span className="text-[12.5px] text-text-dim">{prioritiesText}</span>
          </div>

          <div className="space-y-2">
            <label htmlFor="job-desc" className="block text-sm font-semibold">
              Describe your job <span className="font-normal text-text-dim">(recommended)</span>
            </label>
            <textarea
              id="job-desc"
              value={job}
              onChange={(e) => setJob(e.target.value)}
              rows={3}
              maxLength={1200}
              placeholder="Example: I run a 6-person law firm. I want an AI assistant that drafts contract summaries from long PDFs, checks them for errors, and replies to client emails. Work happens in English, accuracy matters more than price, and nothing goes out without my review."
              className="glass-input w-full resize-y px-4 py-3 text-[14px] leading-relaxed"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11.5px] text-text-dim">
                The more you say about your work, the better the explanation fits you. This shapes the AI write-up; the ranked list still follows your sliders.
              </p>
              <span className="text-[11px] tabular-nums text-text-dim">{job.length}/1200</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Draft and review client contracts from long PDFs',
                'Answer customer support tickets all day, fast and cheap',
                'Build internal coding agents that touch our codebase',
                'Summarise meeting recordings into action items',
              ].map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setJob((prev) => (prev.trim() ? `${prev.trim()} ${ex}.` : `${ex}.`))}
                  className="glass-chip cursor-pointer text-left"
                >
                  + {ex}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p.id)}
                className={`glass-chip cursor-pointer ${presetId === p.id ? 'glass-chip--accent' : ''}`}
                title={p.description}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {(['intelligence', 'speed', 'cost', 'context'] as const).map((k) => (
              <div key={k} className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold capitalize">{k === 'cost' ? 'Cost (cheap)' : k}</label>
                  <span className="text-[13px] tabular-nums text-text-dim">{weights[k]}/10</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={weights[k]}
                  onChange={(e) => setWeights((w) => ({ ...w, [k]: Number(e.target.value) }))}
                  className="w-full"
                />
                <p className="text-[11.5px] text-text-dim">
                  {k === 'intelligence' && 'How much you care about raw capability and accuracy.'}
                  {k === 'speed' && 'Output tokens/sec and low time-to-first-token.'}
                  {k === 'cost' && 'Prefer cheaper models (higher = cost matters more).'}
                  {k === 'context' && 'Need long context windows for RAG / long docs.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8 space-y-5">
          <h2 className="!text-2xl">2. Filters</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Min intelligence</label>
              <input type="number" min={0} max={100} value={minIq} onChange={(e) => setMinIq(Number(e.target.value))} className="glass-input w-full px-4 py-2 text-[14px]" />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Max blended $/1M</label>
              <input type="number" min={0} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="glass-input w-full px-4 py-2 text-[14px]" />
            </div>
            <div className="flex flex-col gap-2 justify-end">
              <label className="flex items-center gap-2 text-[13.5px] cursor-pointer">
                <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
                Open weights only
              </label>
              <label className="flex items-center gap-2 text-[13.5px] cursor-pointer">
                <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} />
                Free tier only
              </label>
              <label className="flex items-center gap-2 text-[13.5px] cursor-pointer">
                <input type="checkbox" checked={reasoningOnly} onChange={(e) => setReasoningOnly(e.target.checked)} />
                Reasoning models only
              </label>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Providers</label>
              <div className="max-h-32 overflow-y-auto space-y-1">
                {providers.map((p) => (
                  <label key={p} className="flex items-center gap-2 text-[12.5px] cursor-pointer">
                    <input type="checkbox" checked={selectedProviders.includes(p)} onChange={() => toggleProvider(p)} />
                    {p}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <p className="text-[12.5px] text-text-dim">{ranked.length} models match your filters.</p>
        </div>
      </section>

      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-2xl">3. Recommendations</h2>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={explainTop} disabled={expState === 'running' || ranked.length === 0} className="glass-button glass-button--primary">
                {expState === 'running' ? 'Analyzing…' : 'Explain top pick'}
              </button>
              <button type="button" onClick={compareInEstimator} disabled={ranked.length === 0} className="glass-button">
                Compare top picks in Cost Estimator →
              </button>
            </div>
          </div>

          {expState === 'error' && (
            <p role="alert" className="text-[14px]" style={{ color: 'var(--destructive)' }}>{expError}</p>
          )}
          {explanation && expState === 'done' && (
            <div className="glass-inset p-4 space-y-3">
              <p className="text-[15px] font-semibold">{explanation.headline}</p>
              <p className="text-[14px] leading-relaxed">{explanation.why}</p>
              <p className="text-[13.5px] text-muted-foreground leading-relaxed">{explanation.tradeoffs}</p>
              <ul className="list-disc pl-5 text-[13.5px] space-y-1">
                {explanation.alternatives.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          )}

          {ranked.length === 0 && (
            <p className="text-[14px] text-text-dim">No models match your filters. Loosen the constraints.</p>
          )}

          <div className="space-y-2">
            {ranked.slice(0, 12).map((s) => {
              const blended = (s.model.inputPer1M + s.model.outputPer1M) / 2
              const barPct = (s.score / maxScore) * 100
              return (
                <div key={s.model.id} className="rounded-xl border border-hairline p-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[12px] font-bold text-text-dim w-6">#{s.rank}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[14px] font-semibold">{s.model.name}</p>
                        <span className={`text-[11px] font-semibold ${TIER_COLORS[s.model.tier]}`}>{TIER_LABELS[s.model.tier]}</span>
                        <span className="text-[11px] text-text-dim">{s.model.provider}</span>
                        {s.model.notes && <span className="text-[11px] text-text-dim">· {s.model.notes}</span>}
                      </div>
                      <div className="mt-1.5 flex items-center gap-3">
                        <div className="flex-1 h-2 rounded bg-white/5 overflow-hidden">
                          <div className="h-full rounded bg-amber-400/70" style={{ width: `${Math.max(2, barPct)}%` }} />
                        </div>
                        <span className="text-[13px] font-semibold tabular-nums w-14 text-right">{s.score}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-text-dim">
                        <span>IQ <strong className="text-foreground">{s.model.intelligence}</strong></span>
                        <span>{s.model.speedTps} tok/s</span>
                        <span>{s.model.contextK >= 1000 ? `${(s.model.contextK / 1000).toFixed(0)}M` : `${s.model.contextK}K`} ctx</span>
                        <span>${blended.toFixed(2)}/1M blended</span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-3 text-[10.5px] text-text-dim">
                        <span>IQ +{s.breakdown.intelligence.toFixed(1)}</span>
                        <span>Speed +{s.breakdown.speed.toFixed(1)}</span>
                        <span>Cost +{s.breakdown.cost.toFixed(1)}</span>
                        <span>Ctx +{s.breakdown.context.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="!py-10">
        <div className="glass-panel p-8">
          <h2 className="!text-2xl">Want this built for real?</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            A recommender picks the model. Turning it into a running agent workforce with the right brain, tools and
            review gates is what we build. If a model fits your use case, book 15-minute scoping call and we will scope it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/ai-cost-estimator" className="glass-button glass-button--primary">
              Estimate your AI costs
            </Link>
            <Link href="/audits/revenue/billable-hour-leak" className="glass-button">
              Run the Billable-Hour Leak Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
