'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  LLM_MODELS,
  TOOL_INTEGRATIONS,
  TASK_PRESETS,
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

export function TokenCostEstimatorClient() {
  const [presetId, setPresetId] = useState('email-triage')
  const [tasksPerMonth, setTasksPerMonth] = useState(1000)
  const [avgInputTokens, setAvgInputTokens] = useState(1500)
  const [avgOutputTokens, setAvgOutputTokens] = useState(400)
  const [selectedModelIds, setSelectedModelIds] = useState<string[]>([
    'groq-gpt-oss-20b',
    'groq-gpt-oss-120b',
    'openai-gpt-4o-mini',
    'openai-gpt-4o',
  ])
  const [selectedToolIds, setSelectedToolIds] = useState<string[]>(['mcp-self'])
  const [humanHours, setHumanHours] = useState(40)
  const [hourlyRate, setHourlyRate] = useState(75)
  const [setupCost, setSetupCost] = useState(2500)

  const [recState, setRecState] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null)
  const [recError, setRecError] = useState('')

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

  async function getRecommendation() {
    if (selectedModelIds.length === 0) {
      setRecError('Select at least one model.')
      return
    }
    setRecState('running')
    setRecError('')
    setRecommendation(null)
    const selectedModelsText = result.modelCosts
      .map((mc) => `${mc.model.name} (${mc.model.provider}): ${formatUsd(mc.monthlyUsd)}/mo, ${formatUsd(mc.perTaskUsd)}/task`)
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
            cheapestModel: result.cheapestModelId
              ? LLM_MODELS.find((m) => m.id === result.cheapestModelId)?.name ?? ''
              : '',
            cheapestMonthly: formatUsd(result.aiMonthlyUsd - result.toolingMonthlyUsd),
            mostExpensiveModel: result.mostExpensiveModelId
              ? LLM_MODELS.find((m) => m.id === result.mostExpensiveModelId)?.name ?? ''
              : '',
            mostExpensiveMonthly: result.modelCosts.length
              ? formatUsd(Math.max(...result.modelCosts.map((m) => m.monthlyUsd)))
              : '$0',
            toolingMonthly: formatUsd(result.toolingMonthlyUsd),
            aiMonthly: formatUsd(result.aiMonthlyUsd),
            humanMonthly: formatUsd(result.humanMonthlyUsd),
            monthlySavings: formatUsd(result.monthlySavingsUsd),
            savingsPct: result.savingsPct.toFixed(1) + '%',
            breakEvenMonths:
              result.breakEvenMonths === null
                ? 'never (no savings)'
                : result.breakEvenMonths === 0
                  ? 'immediate'
                  : `${result.breakEvenMonths} months`,
            selectedModels: selectedModelsText,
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

  const savingsPositive = result.monthlySavingsUsd > 0

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">Free agent app</span>
        <h1 className="mx-auto mt-3 max-w-3xl">AI Cost Estimator</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Compare what your monthly workload costs across LLMs, add your tooling, and see the break-even against the human hours it replaces. Free, no sign-up.
        </p>
      </header>

      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-4xl p-5 sm:p-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Task preset</label>
              <select
                value={presetId}
                onChange={(e) => applyPreset(e.target.value)}
                className="glass-input w-full px-4 py-3 text-[14px]"
              >
                {TASK_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Tasks per month</label>
              <input
                type="number"
                min={0}
                value={tasksPerMonth}
                onChange={(e) => setTasksPerMonth(Number(e.target.value))}
                className="glass-input w-full px-4 py-3 text-[14px]"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Avg input tokens / task</label>
              <input
                type="number"
                min={0}
                value={avgInputTokens}
                onChange={(e) => setAvgInputTokens(Number(e.target.value))}
                className="glass-input w-full px-4 py-3 text-[14px]"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Avg output tokens / task</label>
              <input
                type="number"
                min={0}
                value={avgOutputTokens}
                onChange={(e) => setAvgOutputTokens(Number(e.target.value))}
                className="glass-input w-full px-4 py-3 text-[14px]"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Human hours / month on this work</label>
              <input
                type="number"
                min={0}
                value={humanHours}
                onChange={(e) => setHumanHours(Number(e.target.value))}
                className="glass-input w-full px-4 py-3 text-[14px]"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold">Hourly rate (USD)</label>
              <input
                type="number"
                min={0}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="glass-input w-full px-4 py-3 text-[14px]"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="block text-sm font-semibold">One-time setup cost (USD)</label>
              <input
                type="number"
                min={0}
                value={setupCost}
                onChange={(e) => setSetupCost(Number(e.target.value))}
                className="glass-input w-full px-4 py-3 text-[14px]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold">Models to compare</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {LLM_MODELS.map((m) => (
                <label key={m.id} className="flex items-center gap-2 text-[13.5px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedModelIds.includes(m.id)}
                    onChange={() => toggleModel(m.id)}
                  />
                  <span>
                    {m.name} <span className="text-text-dim">({m.provider})</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold">Tooling / integrations (monthly)</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {TOOL_INTEGRATIONS.map((t) => (
                <label key={t.id} className="flex items-center gap-2 text-[13.5px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedToolIds.includes(t.id)}
                    onChange={() => toggleTool(t.id)}
                  />
                  <span>
                    {t.name} <span className="text-text-dim">({formatUsd(t.monthlyUsd)}/mo)</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-4xl p-5 sm:p-8">
          <h2 className="!text-2xl">Results</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Tasks / month" value={tasksPerMonth.toLocaleString()} />
            <Stat label="Total tokens / month" value={(result.totalInputTokens + result.totalOutputTokens).toLocaleString()} />
            <Stat label="Human labor / month" value={formatUsd(result.humanMonthlyUsd)} />
            <Stat label="AI cost / month (cheapest)" value={formatUsd(result.aiMonthlyUsd)} />
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-[13.5px]">
              <thead>
                <tr className="text-left text-text-dim">
                  <th className="py-2 pr-4 font-semibold">Model</th>
                  <th className="py-2 pr-4 font-semibold">Provider</th>
                  <th className="py-2 pr-4 font-semibold">Monthly</th>
                  <th className="py-2 pr-4 font-semibold">Per task</th>
                </tr>
              </thead>
              <tbody>
                {result.modelCosts
                  .slice()
                  .sort((a, b) => a.monthlyUsd - b.monthlyUsd)
                  .map((mc) => (
                    <tr key={mc.model.id} className="border-t border-hairline">
                      <td className="py-2 pr-4">
                        {mc.model.name}
                        {mc.model.id === result.cheapestModelId && (
                          <span className="ml-2 text-[11px] text-emerald-400">cheapest</span>
                        )}
                      </td>
                      <td className="py-2 pr-4 text-text-dim">{mc.model.provider}</td>
                      <td className="py-2 pr-4">{formatUsd(mc.monthlyUsd)}</td>
                      <td className="py-2 pr-4 text-text-dim">{formatUsd(mc.perTaskUsd)}</td>
                    </tr>
                  ))}
                {result.modelCosts.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-4 text-text-dim">Select at least one model above.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Stat label="Tooling / month" value={formatUsd(result.toolingMonthlyUsd)} />
            <Stat
              label="Monthly savings"
              value={formatUsd(result.monthlySavingsUsd)}
              tone={savingsPositive ? 'good' : 'bad'}
            />
            <Stat
              label="Savings vs. labor"
              value={`${result.savingsPct.toFixed(1)}%`}
              tone={savingsPositive ? 'good' : 'bad'}
            />
            <Stat label="Annual savings" value={formatUsd(result.annualSavingsUsd)} />
            <Stat
              label="Break-even"
              value={
                result.breakEvenMonths === null
                  ? 'No savings'
                  : result.breakEvenMonths === 0
                    ? 'Immediate'
                    : `${result.breakEvenMonths} months`
              }
            />
          </div>

          {savingsPositive ? (
            <p className="mt-4 text-[13.5px] text-muted-foreground">
              At this volume, switching to the cheapest viable model saves about{' '}
              <strong>{formatUsd(result.monthlySavingsUsd)}/month</strong> ({result.savingsPct.toFixed(1)}% of current labor cost).
            </p>
          ) : (
            <p className="mt-4 text-[13.5px]" style={{ color: 'var(--destructive)' }}>
              At these numbers the AI stack costs more than the human hours it replaces. Raise volume, lower the model tier, or trim tooling.
            </p>
          )}
        </div>
      </section>

      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-4xl p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="!text-2xl">AI routing recommendation</h2>
              <p className="mt-2 text-[14px] text-muted-foreground">
                Get a model-by-model routing plan, cost levers, and risk notes tailored to these numbers.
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

function Stat({ label, value, tone }: { label: string; value: string; tone?: 'good' | 'bad' }) {
  const color = tone === 'good' ? 'text-emerald-400' : tone === 'bad' ? 'text-red-400' : ''
  return (
    <div className="glass-inset p-4">
      <p className="text-[12px] text-text-dim">{label}</p>
      <p className={`mt-1 text-[18px] font-semibold ${color}`}>{value}</p>
    </div>
  )
}
