'use client'

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  LLM_MODELS,
  TOOL_INTEGRATIONS,
  TASK_PRESETS,
  TIER_LABELS,
  TIER_COLORS,
  type LlmModel,
} from '@/lib/token-cost-estimator/models'
import { calcCosts, formatUsd } from '@/lib/token-cost-estimator/calc'

type Recommendation = {
  recommended_routing: string
  model_rationale: string
  cost_levers: string[]
  risk_notes: string
  summary: string
}

type FilterKey = 'all' | 'budget' | 'balanced' | 'premium' | 'frontier' | 'high-iq' | 'free'
type SortKey = 'cost' | 'intelligence' | 'speed' | 'value' | 'name'

const DEFAULT_MODELS = ['groq-gpt-oss-20b', 'groq-gpt-oss-120b', 'openai-gpt-4o-mini', 'openai-gpt-4o', 'deepseek-v3.2']

function numParam(sp: URLSearchParams, key: string, fallback: number): number {
  const v = sp.get(key)
  if (v === null) return fallback
  const n = Number(v)
  return Number.isFinite(n) ? n : fallback
}
function listParam(sp: URLSearchParams, key: string, fallback: string[]): string[] {
  const v = sp.get(key)
  if (!v) return fallback
  return v.split(',').filter(Boolean)
}

function EstimatorInner() {
  const sp = useSearchParams()
  const router = useRouter()

  const [presetId, setPresetId] = useState(sp.get('preset') || 'email-triage')
  const [tasksPerMonth, setTasksPerMonth] = useState(numParam(sp, 'tasks', 1000))
  const [avgInputTokens, setAvgInputTokens] = useState(numParam(sp, 'in', 1500))
  const [avgOutputTokens, setAvgOutputTokens] = useState(numParam(sp, 'out', 400))
  const [selectedModelIds, setSelectedModelIds] = useState<string[]>(listParam(sp, 'models', DEFAULT_MODELS))
  const [selectedToolIds, setSelectedToolIds] = useState<string[]>(listParam(sp, 'tools', ['mcp-self']))
  const [humanHours, setHumanHours] = useState(numParam(sp, 'hours', 40))
  const [hourlyRate, setHourlyRate] = useState(numParam(sp, 'rate', 75))
  const [setupCost, setSetupCost] = useState(numParam(sp, 'setup', 2500))

  const [filter, setFilter] = useState<FilterKey>('all')
  const [sort, setSort] = useState<SortKey>('cost')
  const [query, setQuery] = useState('')

  const [recState, setRecState] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null)
  const [recError, setRecError] = useState('')
  const [copied, setCopied] = useState(false)
  const [shareCopied, setShareCopied] = useState(false)

  // Sync state -> URL (debounced-ish via effect)
  const syncTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    if (syncTimer.current) clearTimeout(syncTimer.current)
    syncTimer.current = setTimeout(() => {
      const params = new URLSearchParams()
      params.set('preset', presetId)
      params.set('tasks', String(tasksPerMonth))
      params.set('in', String(avgInputTokens))
      params.set('out', String(avgOutputTokens))
      params.set('models', selectedModelIds.join(','))
      params.set('tools', selectedToolIds.join(','))
      params.set('hours', String(humanHours))
      params.set('rate', String(hourlyRate))
      params.set('setup', String(setupCost))
      router.replace(`/token-cost-estimator?${params.toString()}`, { scroll: false })
    }, 400)
    return () => { if (syncTimer.current) clearTimeout(syncTimer.current) }
  }, [presetId, tasksPerMonth, avgInputTokens, avgOutputTokens, selectedModelIds, selectedToolIds, humanHours, hourlyRate, setupCost, router])

  function applyPreset(id: string) {
    setPresetId(id)
    const p = TASK_PRESETS.find((x) => x.id === id)
    if (p && p.id !== 'custom') {
      setAvgInputTokens(p.avgInputTokens)
      setAvgOutputTokens(p.avgOutputTokens)
    }
  }
  function toggleModel(id: string) {
    setSelectedModelIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }
  function toggleTool(id: string) {
    setSelectedToolIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const result = useMemo(
    () =>
      calcCosts({
        tasksPerMonth,
        avgInputTokens,
        avgOutputTokens,
        selectedModelIds,
        selectedToolIds,
        humanHoursPerMonth: humanHours,
        hourlyRate,
        setupCostUsd: setupCost,
      }),
    [tasksPerMonth, avgInputTokens, avgOutputTokens, selectedModelIds, selectedToolIds, humanHours, hourlyRate, setupCost],
  )

  const filteredModels = useMemo(() => {
    let list = LLM_MODELS.filter((m) => {
      if (query.trim()) {
        const q = query.toLowerCase()
        if (!m.name.toLowerCase().includes(q) && !m.provider.toLowerCase().includes(q)) return false
      }
      switch (filter) {
        case 'budget': return m.tier === 'budget'
        case 'balanced': return m.tier === 'balanced'
        case 'premium': return m.tier === 'premium'
        case 'frontier': return m.tier === 'frontier'
        case 'high-iq': return m.intelligence >= 60
        case 'free': return m.inputPer1M === 0 && m.outputPer1M === 0
        default: return true
      }
    })
    list = [...list].sort((a, b) => {
      if (sort === 'cost') return (a.inputPer1M + a.outputPer1M) - (b.inputPer1M + b.outputPer1M)
      if (sort === 'intelligence') return b.intelligence - a.intelligence
      if (sort === 'speed') return b.speedTps - a.speedTps
      if (sort === 'value') {
        const va = a.intelligence / Math.max(a.inputPer1M + a.outputPer1M, 0.001)
        const vb = b.intelligence / Math.max(b.inputPer1M + b.outputPer1M, 0.001)
        return vb - va
      }
      return a.name.localeCompare(b.name)
    })
    return list
  }, [filter, sort, query])

  // Cost ladder: max monthly among selected for scaling bars
  const maxMonthly = useMemo(
    () => Math.max(1, ...result.modelCosts.map((m) => m.monthlyUsd)),
    [result.modelCosts],
  )

  async function getRecommendation() {
    if (selectedModelIds.length === 0) {
      setRecError('Select at least one model.')
      return
    }
    setRecState('running')
    setRecError('')
    setRecommendation(null)
    const selectedModelsText = result.modelCosts
      .map((mc) => `${mc.model.name} (${mc.model.provider}): ${formatUsd(mc.monthlyUsd)}/mo, ${formatUsd(mc.perTaskUsd)}/task, intelligence ${mc.model.intelligence}/100, ${mc.model.speedTps} tok/s`)
      .join('\n')
    try {
      const response = await fetch('/api/token-cost-estimator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tasksPerMonth,
          avgInputTokens,
          avgOutputTokens,
          selectedModelIds,
          selectedToolIds,
          humanHoursPerMonth: humanHours,
          hourlyRate,
          setupCostUsd: setupCost,
          computed: {
            cheapestModel: result.cheapestModelId ? LLM_MODELS.find((m) => m.id === result.cheapestModelId)?.name ?? '' : '',
            cheapestMonthly: formatUsd(result.aiMonthlyUsd - result.toolingMonthlyUsd),
            mostExpensiveModel: result.mostExpensiveModelId ? LLM_MODELS.find((m) => m.id === result.mostExpensiveModelId)?.name ?? '' : '',
            mostExpensiveMonthly: result.modelCosts.length ? formatUsd(Math.max(...result.modelCosts.map((m) => m.monthlyUsd))) : '$0',
            toolingMonthly: formatUsd(result.toolingMonthlyUsd),
            aiMonthly: formatUsd(result.aiMonthlyUsd),
            humanMonthly: formatUsd(result.humanMonthlyUsd),
            monthlySavings: formatUsd(result.monthlySavingsUsd),
            savingsPct: result.savingsPct.toFixed(1) + '%',
            breakEvenMonths: result.breakEvenMonths === null ? 'never (no savings)' : result.breakEvenMonths === 0 ? 'immediate' : `${result.breakEvenMonths} months`,
            selectedModels: selectedModelsText,
            bestValueModel: result.bestValueModelId ? LLM_MODELS.find((m) => m.id === result.bestValueModelId)?.name ?? '' : '',
          },
        }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'The recommendation could not be generated.')
      setRecommendation(body.recommendation as Recommendation)
      setRecState('done')
    } catch (err) {
      setRecState('error')
      setRecError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  function copyShareLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setShareCopied(true)
      setTimeout(() => setShareCopied(false), 2000)
    })
  }

  function exportCsv() {
    const rows = [
      ['Model', 'Provider', 'Tier', 'Intelligence', 'Speed (tok/s)', 'Monthly USD', 'Per task USD'],
      ...result.modelCosts
        .slice()
        .sort((a, b) => a.monthlyUsd - b.monthlyUsd)
        .map((mc) => [
          mc.model.name,
          mc.model.provider,
          mc.model.tier,
          String(mc.model.intelligence),
          String(mc.model.speedTps),
          mc.monthlyUsd.toFixed(4),
          mc.perTaskUsd.toFixed(6),
        ]),
      [],
      ['Workload', 'Tasks/month', tasksPerMonth],
      ['Avg input tokens', avgInputTokens],
      ['Avg output tokens', avgOutputTokens],
      ['Human hours/month', humanHours],
      ['Hourly rate', hourlyRate],
      ['Setup cost', setupCost],
      ['AI cost/month (cheapest + tooling)', result.aiMonthlyUsd.toFixed(2)],
      ['Human labor/month', result.humanMonthlyUsd.toFixed(2)],
      ['Monthly savings', result.monthlySavingsUsd.toFixed(2)],
      ['Break-even (months)', result.breakEvenMonths === null ? 'never' : String(result.breakEvenMonths)],
    ]
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ai-cost-estimate.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const savingsPositive = result.monthlySavingsUsd > 0
  const bestValueModel = result.bestValueModelId ? LLM_MODELS.find((m) => m.id === result.bestValueModelId) : null

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">Free agent app · powered by Artificial Analysis benchmarks</span>
        <h1 className="mx-auto mt-3 max-w-3xl">AI Cost Estimator</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Compare {LLM_MODELS.length} LLMs across cost, intelligence and speed. See what your monthly workload really costs, the break-even against human hours, and a routing plan. Free, no sign-up.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-[12px] text-text-dim">
          <span className="glass-chip">Groq · OpenAI · Anthropic · Google · DeepSeek · Meta · Mistral · Qwen · NVIDIA</span>
        </div>
      </header>

      {/* Workload */}
      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-5xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-2xl">1. Your workload</h2>
            <div className="flex flex-wrap gap-2">
              {TASK_PRESETS.map((p) => (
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
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Tasks / month" value={tasksPerMonth} onChange={setTasksPerMonth} min={0} />
            <Field label="Avg input tokens / task" value={avgInputTokens} onChange={setAvgInputTokens} min={0} />
            <Field label="Avg output tokens / task" value={avgOutputTokens} onChange={setAvgOutputTokens} min={0} />
            <Field label="Human hours / month" value={humanHours} onChange={setHumanHours} min={0} />
            <Field label="Hourly rate (USD)" value={hourlyRate} onChange={setHourlyRate} min={0} />
            <Field label="One-time setup cost (USD)" value={setupCost} onChange={setSetupCost} min={0} />
          </div>
          <p className="text-[12.5px] text-text-dim">
            Total tokens / month: <strong className="text-foreground">{(result.totalInputTokens + result.totalOutputTokens).toLocaleString()}</strong>
            {' '}({result.totalInputTokens.toLocaleString()} in · {result.totalOutputTokens.toLocaleString()} out)
          </p>
        </div>
      </section>

      {/* Model picker */}
      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-2xl">2. Models to compare</h2>
            <span className="text-[13px] text-text-dim">{selectedModelIds.length} selected · {filteredModels.length} shown</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search models or providers…"
              className="glass-input flex-1 min-w-[200px] px-4 py-2 text-[14px]"
            />
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'budget', 'balanced', 'premium', 'frontier', 'high-iq', 'free'] as FilterKey[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`glass-chip cursor-pointer ${filter === f ? 'glass-chip--accent' : ''}`}
                >
                  {f === 'high-iq' ? 'IQ ≥ 60' : f === 'free' ? 'Free tier' : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="glass-input px-3 py-2 text-[13px]"
            >
              <option value="cost">Sort: cost</option>
              <option value="intelligence">Sort: intelligence</option>
              <option value="speed">Sort: speed</option>
              <option value="value">Sort: value (IQ/$)</option>
              <option value="name">Sort: name</option>
            </select>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 max-h-[420px] overflow-y-auto pr-1">
            {filteredModels.map((m) => {
              const selected = selectedModelIds.includes(m.id)
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleModel(m.id)}
                  className={`text-left rounded-xl border p-3 transition ${selected ? 'border-emerald-400/60 bg-emerald-400/5' : 'border-hairline bg-white/0 hover:bg-white/5'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold truncate">{m.name}</p>
                      <p className="text-[11.5px] text-text-dim truncate">{m.provider}</p>
                    </div>
                    <span className={`text-[11px] font-semibold ${TIER_COLORS[m.tier]}`}>{TIER_LABELS[m.tier]}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px]">
                    <span className="text-text-dim">IQ <strong className="text-foreground">{m.intelligence}</strong></span>
                    <span className="text-text-dim">{m.speedTps} tok/s</span>
                    <span className="text-text-dim">{m.contextK >= 1000 ? `${(m.contextK / 1000).toFixed(0)}M` : `${m.contextK}K`} ctx</span>
                  </div>
                  <p className="mt-1 text-[11.5px] text-text-dim">
                    ${m.inputPer1M.toFixed(2)} / ${m.outputPer1M.toFixed(2)} per 1M
                    {m.estimated && <span className="ml-1 italic">(est.)</span>}
                    {m.notes && <span className="ml-1">· {m.notes}</span>}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Tooling */}
      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8 space-y-4">
          <h2 className="!text-2xl">3. Tooling & integrations</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_INTEGRATIONS.map((t) => (
              <label key={t.id} className="flex items-center gap-2 text-[13.5px] cursor-pointer rounded-lg border border-hairline p-3 hover:bg-white/5">
                <input
                  type="checkbox"
                  checked={selectedToolIds.includes(t.id)}
                  onChange={() => toggleTool(t.id)}
                />
                <span className="flex-1">
                  {t.name}
                  {t.notes && <span className="ml-1 text-[11px] text-text-dim">({t.notes})</span>}
                </span>
                <span className="text-text-dim">{formatUsd(t.monthlyUsd)}/mo</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-2xl">4. Results</h2>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={copyShareLink} className="glass-button">
                {shareCopied ? 'Link copied' : 'Share'}
              </button>
              <button type="button" onClick={exportCsv} className="glass-button">
                Export CSV
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Tasks / month" value={tasksPerMonth.toLocaleString()} />
            <Stat label="Total tokens / month" value={(result.totalInputTokens + result.totalOutputTokens).toLocaleString()} />
            <Stat label="Human labor / month" value={formatUsd(result.humanMonthlyUsd)} />
            <Stat label="AI cost / month (cheapest)" value={formatUsd(result.aiMonthlyUsd)} accent />
          </div>

          {/* Cost ladder */}
          {result.modelCosts.length > 0 && (
            <div className="space-y-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Monthly cost by model</p>
              <div className="space-y-1.5">
                {result.modelCosts
                  .slice()
                  .sort((a, b) => a.monthlyUsd - b.monthlyUsd)
                  .map((mc) => {
                    const pct = (mc.monthlyUsd / maxMonthly) * 100
                    const isCheapest = mc.model.id === result.cheapestModelId
                    const isBestValue = mc.model.id === result.bestValueModelId
                    return (
                      <div key={mc.model.id} className="flex items-center gap-3">
                        <div className="w-40 shrink-0 truncate text-[12.5px]">
                          {mc.model.name}
                          {isCheapest && <span className="ml-1 text-[10px] text-emerald-400">★ cheapest</span>}
                          {isBestValue && !isCheapest && <span className="ml-1 text-[10px] text-amber-400">★ best value</span>}
                        </div>
                        <div className="flex-1 h-6 rounded bg-white/5 overflow-hidden">
                          <div
                            className={`h-full rounded ${isCheapest ? 'bg-emerald-400/70' : 'bg-sky-400/50'}`}
                            style={{ width: `${Math.max(2, pct)}%` }}
                          />
                        </div>
                        <div className="w-24 shrink-0 text-right text-[12.5px] tabular-nums">
                          {formatUsd(mc.monthlyUsd)}
                        </div>
                        <div className="w-16 shrink-0 text-right text-[11px] text-text-dim tabular-nums">
                          IQ {mc.model.intelligence}
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Stat label="Tooling / month" value={formatUsd(result.toolingMonthlyUsd)} />
            <Stat label="Monthly savings" value={formatUsd(result.monthlySavingsUsd)} tone={savingsPositive ? 'good' : 'bad'} />
            <Stat label="Savings vs. labor" value={`${result.savingsPct.toFixed(1)}%`} tone={savingsPositive ? 'good' : 'bad'} />
            <Stat label="Annual savings" value={formatUsd(result.annualSavingsUsd)} />
            <Stat label="Break-even" value={result.breakEvenMonths === null ? 'No savings' : result.breakEvenMonths === 0 ? 'Immediate' : `${result.breakEvenMonths} months`} />
            {bestValueModel && (
              <Stat label="Best value model" value={bestValueModel.name} accent />
            )}
          </div>

          {savingsPositive ? (
            <p className="text-[13.5px] text-muted-foreground">
              Switching to the cheapest viable model saves about <strong className="text-foreground">{formatUsd(result.monthlySavingsUsd)}/month</strong> ({result.savingsPct.toFixed(1)}% of current labor cost). The best value pick is <strong className="text-foreground">{bestValueModel?.name}</strong> (intelligence per dollar).
            </p>
          ) : (
            <p className="text-[13.5px]" style={{ color: 'var(--destructive)' }}>
              At these numbers the AI stack costs more than the human hours it replaces. Raise volume, lower the model tier, or trim tooling.
            </p>
          )}
        </div>
      </section>

      {/* AI recommendation */}
      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="!text-2xl">5. AI routing recommendation</h2>
              <p className="mt-2 text-[14px] text-muted-foreground">
                Get a model-by-model routing plan, cost levers and risk notes tailored to these numbers.
              </p>
            </div>
            <button
              type="button"
              onClick={getRecommendation}
              disabled={recState === 'running'}
              className="glass-button glass-button--primary"
            >
              {recState === 'running' ? 'Analyzing…' : 'Get recommendation'}
            </button>
          </div>

          {recState === 'error' && (
            <p role="alert" className="mt-4 text-[14px]" style={{ color: 'var(--destructive)' }}>
              {recError}
            </p>
          )}

          {recommendation && recState === 'done' && (
            <div className="mt-6 space-y-4">
              <p className="text-[15px] font-semibold">{recommendation.summary}</p>
              <div className="glass-inset p-4">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Recommended routing</p>
                <p className="mt-2 text-[14px] leading-relaxed">{recommendation.recommended_routing}</p>
              </div>
              <div className="glass-inset p-4">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Why this mix</p>
                <p className="mt-2 text-[14px] leading-relaxed">{recommendation.model_rationale}</p>
              </div>
              <div className="glass-inset p-4">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Cost levers</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] leading-relaxed">
                  {recommendation.cost_levers.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </div>
              <div className="glass-inset p-4">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Risks to watch</p>
                <p className="mt-2 text-[14px] leading-relaxed">{recommendation.risk_notes}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="!py-10">
        <div className="glass-panel p-8">
          <h2 className="!text-2xl">Want this built for real?</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            This estimator shows the math. Turning it into a running agent workforce with the right brain, tools and
            review gates is what we build. If the numbers work for your firm, book a call and we will scope it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/ai-native-org-audit" className="glass-button glass-button--primary">
              Run the AI-Native Org Audit
            </Link>
            <Link href="/services" className="glass-button">
              See what a build includes
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Field({ label, value, onChange, min }: { label: string; value: number; onChange: (v: number) => void; min?: number }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold">{label}</label>
      <input
        type="number"
        min={min ?? 0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="glass-input w-full px-4 py-3 text-[14px]"
      />
    </div>
  )
}

function Stat({ label, value, tone, accent }: { label: string; value: string; tone?: 'good' | 'bad'; accent?: boolean }) {
  const color = tone === 'good' ? 'text-emerald-400' : tone === 'bad' ? 'text-red-400' : accent ? 'text-amber-400' : ''
  return (
    <div className="glass-inset p-4">
      <p className="text-[12px] text-text-dim">{label}</p>
      <p className={`mt-1 text-[18px] font-semibold ${color}`}>{value}</p>
    </div>
  )
}

export function TokenCostEstimatorClient() {
  return (
    <Suspense fallback={<div className="page-hero">Loading estimator…</div>}>
      <EstimatorInner />
    </Suspense>
  )
}
