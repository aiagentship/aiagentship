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
  flagshipModels,
  tierFor,
  type LlmModel,
} from '@/lib/ai-cost-estimator/models'
import { calcCosts, formatUsd, COST_GOAL_LABELS, type CostGoal } from '@/lib/ai-cost-estimator/calc'

type Recommendation = {
  recommended_routing: string
  model_rationale: string
  cost_levers: string[]
  risk_notes: string
  summary: string
}

type FilterKey = 'all' | 'newest' | 'budget' | 'balanced' | 'premium' | 'frontier' | 'high-iq' | 'free'
type SortKey = 'newest' | 'cost' | 'intelligence' | 'speed' | 'value' | 'name'
type CmpSortKey = 'monthly' | 'perTask' | 'iq' | 'speed' | 'name'

const DEFAULT_MODELS = ['anthropic-fable-5.2', 'openai-gpt-6-luna', 'anthropic-sonnet-5.5', 'openai-gpt-6-1-sol', 'glm-5.3', 'nvidia-nemotron-120b']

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
  const [sort, setSort] = useState<SortKey>('newest')
  const [query, setQuery] = useState('')

  // Comparison table sort (results). Cheapest first by default.
  const [cmpSort, setCmpSort] = useState<{ key: CmpSortKey; dir: 'asc' | 'desc' }>({ key: 'monthly', dir: 'asc' })

  // What matters most to the user. Drives the recommended pick and the AI plan.
  const [goal, setGoal] = useState<CostGoal>((sp.get('goal') as CostGoal) || 'balanced')

  // User-added custom models (persisted in localStorage)
  const [customModels, setCustomModels] = useState<LlmModel[]>([])
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [cmName, setCmName] = useState('')
  const [cmProvider, setCmProvider] = useState('')
  const [cmInput, setCmInput] = useState(1)
  const [cmOutput, setCmOutput] = useState(4)
  const [cmIq, setCmIq] = useState(50)
  const [cmSpeed, setCmSpeed] = useState(80)
  const [cmContext, setCmContext] = useState(128)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('ai-cost-estimator:custom-models')
      if (raw) setCustomModels(JSON.parse(raw))
    } catch {}
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem('ai-cost-estimator:custom-models', JSON.stringify(customModels))
    } catch {}
  }, [customModels])

  const allModels = useMemo(() => [...LLM_MODELS, ...customModels], [customModels])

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
      params.set('goal', goal)
      router.replace(`/ai-cost-estimator?${params.toString()}`, { scroll: false })
    }, 400)
    return () => { if (syncTimer.current) clearTimeout(syncTimer.current) }
  }, [presetId, tasksPerMonth, avgInputTokens, avgOutputTokens, selectedModelIds, selectedToolIds, humanHours, hourlyRate, setupCost, goal, router])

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
        goal,
        tasksPerMonth,
        avgInputTokens,
        avgOutputTokens,
        selectedModelIds,
        selectedToolIds,
        humanHoursPerMonth: humanHours,
        hourlyRate,
        setupCostUsd: setupCost,
        models: allModels,
      }),
    [goal, tasksPerMonth, avgInputTokens, avgOutputTokens, selectedModelIds, selectedToolIds, humanHours, hourlyRate, setupCost, allModels],
  )

  const savingsPositive = result.monthlySavingsUsd > 0
  const bestValueModel = result.bestValueModelId ? allModels.find((m) => m.id === result.bestValueModelId) : null
  const recommendedModel = result.recommendedModelId ? allModels.find((m) => m.id === result.recommendedModelId) ?? null : null
  const recommendedCost = recommendedModel ? result.modelCosts.find((c) => c.model.id === recommendedModel.id) ?? null : null

  const filteredModels = useMemo(() => {
    let list = allModels.filter((m) => {
      if (query.trim()) {
        const q = query.toLowerCase()
        if (!m.name.toLowerCase().includes(q) && !m.provider.toLowerCase().includes(q)) return false
      }
      switch (filter) {
        case 'newest': return Boolean(m.latest)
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
      if (sort === 'newest') return (b.latest ? 1 : 0) - (a.latest ? 1 : 0) || b.intelligence - a.intelligence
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
  }, [allModels, filter, sort, query])

  // Max monthly among selected, for scaling the comparison bars
  const maxMonthly = useMemo(
    () => Math.max(1, ...result.modelCosts.map((m) => m.monthlyUsd)),
    [result.modelCosts],
  )

  // Comparison table rows, sorted by the user's chosen column
  const sortedComparison = useMemo(() => {
    const rows = [...result.modelCosts]
    const dir = cmpSort.dir === 'asc' ? 1 : -1
    rows.sort((a, b) => {
      switch (cmpSort.key) {
        case 'monthly': return (a.monthlyUsd - b.monthlyUsd) * dir
        case 'perTask': return (a.perTaskUsd - b.perTaskUsd) * dir
        case 'iq': return (a.model.intelligence - b.model.intelligence) * dir
        case 'speed': return (a.model.speedTps - b.model.speedTps) * dir
        case 'name': return a.model.name.localeCompare(b.model.name) * dir
      }
    })
    return rows
  }, [result.modelCosts, cmpSort])

  function toggleCmpSort(key: CmpSortKey) {
    setCmpSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        // Cost and per-task default to cheapest first; the rest default high to low.
        : { key, dir: key === 'monthly' || key === 'perTask' || key === 'name' ? 'asc' : 'desc' },
    )
  }
  function cmpSortIndicator(key: CmpSortKey) {
    if (cmpSort.key !== key) return <span className="opacity-40">↕</span>
    return <span>{cmpSort.dir === 'asc' ? '↑' : '↓'}</span>
  }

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
      const response = await fetch('/api/ai-cost-estimator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal,
          tasksPerMonth,
          avgInputTokens,
          avgOutputTokens,
          selectedModelIds,
          selectedToolIds,
          humanHoursPerMonth: humanHours,
          hourlyRate,
          setupCostUsd: setupCost,
          computed: {
            cheapestModel: result.cheapestModelId ? allModels.find((m) => m.id === result.cheapestModelId)?.name ?? '' : '',
            cheapestMonthly: formatUsd(result.aiMonthlyUsd - result.toolingMonthlyUsd),
            mostExpensiveModel: result.mostExpensiveModelId ? allModels.find((m) => m.id === result.mostExpensiveModelId)?.name ?? '' : '',
            mostExpensiveMonthly: result.modelCosts.length ? formatUsd(Math.max(...result.modelCosts.map((m) => m.monthlyUsd))) : '$0',
            toolingMonthly: formatUsd(result.toolingMonthlyUsd),
            aiMonthly: formatUsd(result.aiMonthlyUsd),
            humanMonthly: formatUsd(result.humanMonthlyUsd),
            monthlySavings: formatUsd(result.monthlySavingsUsd),
            savingsPct: result.savingsPct.toFixed(1) + '%',
            breakEvenMonths: result.breakEvenMonths === null ? 'never (no savings)' : result.breakEvenMonths === 0 ? 'immediate' : `${result.breakEvenMonths} months`,
            selectedModels: selectedModelsText,
            bestValueModel: result.bestValueModelId ? allModels.find((m) => m.id === result.bestValueModelId)?.name ?? '' : '',
            recommendedPick: recommendedModel?.name ?? '',
            recommendedReason: result.recommendedReason,
            qualityFloor: result.qualityFloorIq,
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
      ['Goal', COST_GOAL_LABELS[goal]],
      ['Recommended model', recommendedModel?.name ?? ''],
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

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">Free agent app · powered by Artificial Analysis benchmarks</span>
        <h1 className="mx-auto mt-3 max-w-3xl">AI Cost Estimator</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Compare {allModels.length} LLMs across cost, intelligence and speed. See what your monthly workload really costs, the break-even against human hours, and a routing plan. Free, no sign-up.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-[12px] text-text-dim">
          <span className="glass-chip">Anthropic · OpenAI · Google · Kimi · Qwen · GLM · DeepSeek · Groq · Meta · Mistral · NVIDIA</span>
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
              {(['all', 'newest', 'budget', 'balanced', 'premium', 'frontier', 'high-iq', 'free'] as FilterKey[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`glass-chip cursor-pointer ${filter === f ? 'glass-chip--accent' : ''}`}
                >
                  {f === 'newest' ? 'Newest' : f === 'high-iq' ? 'IQ ≥ 60' : f === 'free' ? 'Free tier' : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="glass-input px-3 py-2 text-[13px]"
            >
              <option value="newest">Sort: newest first</option>
              <option value="cost">Sort: cost</option>
              <option value="intelligence">Sort: intelligence</option>
              <option value="speed">Sort: speed</option>
              <option value="value">Sort: value (IQ/$)</option>
              <option value="name">Sort: name</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedModelIds(flagshipModels(allModels).map((m) => m.id))}
              className="glass-chip glass-chip--accent cursor-pointer"
              title="Newest frontier models from Anthropic, OpenAI, Google, Kimi, Qwen, GLM and DeepSeek"
            >
              Select newest flagships
            </button>
            <button type="button" onClick={() => setSelectedModelIds((prev) => Array.from(new Set([...prev, ...filteredModels.map((m) => m.id)])))} className="glass-chip cursor-pointer">
              Select all shown
            </button>
            <button type="button" onClick={() => setSelectedModelIds([])} className="glass-chip cursor-pointer">
              Clear selection
            </button>
            <button type="button" onClick={() => setShowCustomForm((v) => !v)} className="glass-chip cursor-pointer">
              {showCustomForm ? 'Hide custom model' : '+ Add custom model'}
            </button>
            <Link href="/model-recommender" className="glass-chip cursor-pointer">
              Not sure which models? Open the Model Recommender →
            </Link>
          </div>

          {showCustomForm && (
            <div className="glass-inset p-4 space-y-3">
              <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Add your own model</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input value={cmName} onChange={(e) => setCmName(e.target.value)} placeholder="Model name" className="glass-input px-3 py-2 text-[13px]" />
                <input value={cmProvider} onChange={(e) => setCmProvider(e.target.value)} placeholder="Provider" className="glass-input px-3 py-2 text-[13px]" />
                <input type="number" value={cmInput} onChange={(e) => setCmInput(Number(e.target.value))} placeholder="Input $/1M" className="glass-input px-3 py-2 text-[13px]" />
                <input type="number" value={cmOutput} onChange={(e) => setCmOutput(Number(e.target.value))} placeholder="Output $/1M" className="glass-input px-3 py-2 text-[13px]" />
                <input type="number" value={cmIq} onChange={(e) => setCmIq(Number(e.target.value))} placeholder="Intelligence 0-100" className="glass-input px-3 py-2 text-[13px]" />
                <input type="number" value={cmSpeed} onChange={(e) => setCmSpeed(Number(e.target.value))} placeholder="Speed tok/s" className="glass-input px-3 py-2 text-[13px]" />
                <input type="number" value={cmContext} onChange={(e) => setCmContext(Number(e.target.value))} placeholder="Context K" className="glass-input px-3 py-2 text-[13px]" />
                <button
                  type="button"
                  onClick={() => {
                    if (!cmName.trim()) return
                    const m: LlmModel = {
                      id: `custom-${cmName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
                      name: cmName.trim(),
                      provider: cmProvider.trim() || 'Custom',
                      inputPer1M: Math.max(0, cmInput),
                      outputPer1M: Math.max(0, cmOutput),
                      contextK: Math.max(1, cmContext),
                      intelligence: Math.min(100, Math.max(0, cmIq)),
                      speedTps: Math.max(0, cmSpeed),
                      tier: tierFor(Math.max(0, cmInput), Math.max(0, cmOutput)),
                      notes: 'custom',
                    }
                    setCustomModels((prev) => [...prev, m])
                    setSelectedModelIds((prev) => [...prev, m.id])
                    setCmName(''); setCmProvider(''); setShowCustomForm(false)
                  }}
                  className="glass-button glass-button--primary"
                >
                  Add
                </button>
              </div>
            </div>
          )}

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
                      <p className="text-[13.5px] font-semibold truncate">
                        {m.name}
                        {m.latest && (
                          <span className="ml-1.5 inline-block rounded-full bg-[rgba(232,163,23,.14)] px-1.5 py-px align-middle text-[9px] font-bold tracking-wide" style={{ color: 'var(--accent-ink)' }}>
                            NEW
                          </span>
                        )}
                      </p>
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

          {/* Goal + recommended pick */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">What matters most?</p>
              <div className="flex flex-wrap gap-1.5">
                {(['cheapest', 'value', 'balanced', 'quality'] as CostGoal[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoal(g)}
                    className={`glass-chip cursor-pointer ${goal === g ? 'glass-chip--accent' : ''}`}
                  >
                    {COST_GOAL_LABELS[g]}
                  </button>
                ))}
              </div>
            </div>
            {recommendedModel && (
              <div className="glass-inset p-4">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">
                  Recommended for you ({COST_GOAL_LABELS[goal]})
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <p className="text-[16px] font-semibold">{recommendedModel.name}</p>
                  <span className={`text-[11px] font-semibold ${TIER_COLORS[recommendedModel.tier]}`}>{TIER_LABELS[recommendedModel.tier]}</span>
                  <span className="text-[11.5px] text-text-dim">{recommendedModel.provider}</span>
                  {recommendedModel.notes && <span className="text-[11.5px] text-text-dim">· {recommendedModel.notes}</span>}
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{result.recommendedReason}</p>
                {recommendedCost && (
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-text-dim">
                    <span>IQ <strong className="text-foreground">{recommendedModel.intelligence}</strong></span>
                    <span>{recommendedModel.speedTps} tok/s</span>
                    <span>{recommendedModel.contextK >= 1000 ? `${(recommendedModel.contextK / 1000).toFixed(0)}M` : `${recommendedModel.contextK}K`} ctx</span>
                    <span><strong className="text-foreground">{formatUsd(recommendedCost.monthlyUsd)}</strong>/month</span>
                    <span>{formatUsd(recommendedCost.perTaskUsd)}/task</span>
                  </div>
                )}
              </div>
            )}
            {result.modelCosts.length === 0 && (
              <p className="text-[13px] text-text-dim">Select at least one model above to see a recommendation for your goal.</p>
            )}
          </div>

          {/* Comparison table: every selected model, cheapest to expensive by default */}
          {result.modelCosts.length > 0 && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">
                  Compare every model · {result.modelCosts.length} selected
                </p>
                <p className="text-[11.5px] text-text-dim">Tap a column header to re-sort (cheapest first by default)</p>
              </div>
              <div className="overflow-x-auto rounded-xl border border-hairline">
                <table className="w-full min-w-[640px] text-[13px]">
                  <thead>
                    <tr className="border-b border-hairline bg-white/10 text-[11.5px] uppercase tracking-wide text-text-dim">
                      <th className="px-3 py-2.5 text-left font-semibold">
                        <button type="button" className="cursor-pointer hover:text-foreground" onClick={() => toggleCmpSort('name')}>
                          Model {cmpSortIndicator('name')}
                        </button>
                      </th>
                      <th className="px-3 py-2.5 text-right font-semibold">
                        <button type="button" className="cursor-pointer hover:text-foreground" onClick={() => toggleCmpSort('monthly')}>
                          Monthly {cmpSortIndicator('monthly')}
                        </button>
                      </th>
                      <th className="px-3 py-2.5 text-right font-semibold">
                        <button type="button" className="cursor-pointer hover:text-foreground" onClick={() => toggleCmpSort('perTask')}>
                          Per task {cmpSortIndicator('perTask')}
                        </button>
                      </th>
                      <th className="px-3 py-2.5 text-right font-semibold">
                        <button type="button" className="cursor-pointer hover:text-foreground" onClick={() => toggleCmpSort('iq')}>
                          IQ {cmpSortIndicator('iq')}
                        </button>
                      </th>
                      <th className="px-3 py-2.5 text-right font-semibold">
                        <button type="button" className="cursor-pointer hover:text-foreground" onClick={() => toggleCmpSort('speed')}>
                          Speed {cmpSortIndicator('speed')}
                        </button>
                      </th>
                      <th className="px-3 py-2.5 text-right font-semibold">Context</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedComparison.map((mc, i) => {
                      const isCheapest = mc.model.id === result.cheapestModelId
                      const isBestValue = mc.model.id === result.bestValueModelId
                      const isRecommended = mc.model.id === result.recommendedModelId
                      const pct = (mc.monthlyUsd / maxMonthly) * 100
                      return (
                        <tr key={mc.model.id} className={`border-b border-hairline/60 last:border-0 ${isRecommended ? 'bg-[rgba(232,163,23,.07)]' : i % 2 === 1 ? 'bg-white/[.03]' : ''}`}>
                          <td className="px-3 py-2.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold">{mc.model.name}</span>
                              {mc.model.latest && (
                                <span className="rounded-full bg-[rgba(232,163,23,.14)] px-1.5 py-px text-[9px] font-bold tracking-wide" style={{ color: 'var(--accent-ink)' }}>
                                  NEW
                                </span>
                              )}
                              {isRecommended && <span className="text-[10px] font-semibold" style={{ color: 'var(--accent-ink)' }}>★ pick</span>}
                              {isCheapest && <span className="text-[10px] text-emerald-600">★ cheapest</span>}
                              {isBestValue && !isCheapest && <span className="text-[10px] text-amber-600">★ best value</span>}
                            </div>
                            <p className="text-[11px] text-text-dim">{mc.model.provider}</p>
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-white/10 sm:block">
                                <div
                                  className={`h-full rounded-full ${isCheapest ? 'bg-emerald-400/80' : 'bg-[rgba(232,163,23,.55)]'}`}
                                  style={{ width: `${Math.max(4, pct)}%` }}
                                />
                              </div>
                              <span className="tabular-nums font-medium">{formatUsd(mc.monthlyUsd)}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-right tabular-nums text-muted-foreground">{formatUsd(mc.perTaskUsd)}</td>
                          <td className="px-3 py-2.5 text-right tabular-nums">{mc.model.intelligence}</td>
                          <td className="px-3 py-2.5 text-right tabular-nums text-muted-foreground">{mc.model.speedTps}</td>
                          <td className="px-3 py-2.5 text-right tabular-nums text-muted-foreground">
                            {mc.model.contextK >= 1000 ? `${(mc.model.contextK / 1000).toFixed(0)}M` : `${mc.model.contextK}K`}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-[11.5px] text-text-dim">
                Monthly cost = your workload run entirely on that one model, at list prices. Per task = monthly ÷ {tasksPerMonth.toLocaleString()} tasks.
              </p>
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
              <h2 className="!text-2xl">5. AI recommendation</h2>
              <p className="mt-2 max-w-xl text-[14px] text-muted-foreground">
                Not sure how to split the work across models? Get an AI-written plan that says which of your selected
                models to use for what, what each one should cost at your volume, and where the risks are. Every figure
                it quotes comes from the math above.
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
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Which model for which job</p>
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
            review gates is what we build. If the numbers work for your firm, book 15-minute scoping call and we will scope it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">
              Audit Your Service-as-Software Potential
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
