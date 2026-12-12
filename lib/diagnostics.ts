import type { AuditField, RevenueAudit } from '@/content/revenue-audits'

export const AGENT_SCOPE_MID: Record<string, number> = {
  'Single Workflow Agent': 1,
  'Multi-Agent Workforce': 6,
  'Custom Agent Factory': 50,
}

export const RATE_MID: Record<string, number> = {
  'Under $100': 75,
  '$100–$200': 150,
  '$200–$350': 275,
  '$350+': 425,
}

export const DIAGNOSTIC_ASSUMED_RATE = 150
const BOTTLENECK_WEIGHT = 3
const FIELD_WEIGHT = 2

export type ScoreInput = {
  id: string
  label: string
  answer: string | string[]
  normalized: number
  weight: number
  points: number
}

export type RecoveryEstimate = {
  monthlyHours: number
  monthlyUsd: number
  annualMargin: number
  leakScore: number
  severity: 'Critical' | 'High' | 'Moderate' | 'Low'
  calculation: {
    weightedPoints: number
    maxPoints: number
    normalizedRatio: number
    agentCount: number
    blendedRate: number
    hoursPerAgentPerWeek: number
    formula: string
    inputs: ScoreInput[]
  }
}

function normalizeField(field: AuditField, value: string | string[] | undefined): number {
  if (field.scored === false) return 0
  if (field.type === 'multi') {
    const selected = Array.isArray(value) ? value.length : 0
    const ceiling = Math.min(3, field.options.length)
    return ceiling > 0 ? Math.min(1, selected / ceiling) : 0
  }
  const index = field.options.indexOf(String(value ?? ''))
  if (index < 0) return 0
  const ratio = field.options.length > 1 ? index / (field.options.length - 1) : 0
  return field.reverse ? 1 - ratio : ratio
}

export function recoveryFor(
  audit: RevenueAudit,
  input: { agentScope: string; bottleneck: string; rate: string; answers: Record<string, string | string[]> },
): RecoveryEstimate {
  const inputs: ScoreInput[] = []

  const bottleneckIndex = audit.bottleneck.options.indexOf(input.bottleneck)
  const bottleneckRatio = bottleneckIndex >= 0 && audit.bottleneck.options.length > 1 ? bottleneckIndex / (audit.bottleneck.options.length - 1) : 0
  inputs.push({
    id: audit.bottleneck.id,
    label: audit.bottleneck.label,
    answer: input.bottleneck,
    normalized: bottleneckRatio,
    weight: BOTTLENECK_WEIGHT,
    points: bottleneckRatio * BOTTLENECK_WEIGHT,
  })

  for (const field of [...audit.step2, ...audit.step3]) {
    const answer = input.answers[field.id] ?? (field.type === 'multi' ? [] : '')
    const normalized = normalizeField(field, answer)
    inputs.push({
      id: field.id,
      label: field.label,
      answer,
      normalized,
      weight: field.scored === false ? 0 : FIELD_WEIGHT,
      points: normalized * (field.scored === false ? 0 : FIELD_WEIGHT),
    })
  }

  const maxPoints = inputs.reduce((sum, item) => sum + item.weight, 0)
  const weightedPoints = inputs.reduce((sum, item) => sum + item.points, 0)
  const normalizedRatio = maxPoints > 0 ? weightedPoints / maxPoints : 0
  const leakScore = Math.round(normalizedRatio * 100)
  const severity = leakScore >= 75 ? 'Critical' : leakScore >= 55 ? 'High' : leakScore >= 35 ? 'Moderate' : 'Low'
  const agentCount = AGENT_SCOPE_MID[input.agentScope] ?? 0
  const blendedRate = RATE_MID[input.rate] ?? DIAGNOSTIC_ASSUMED_RATE
  const hoursPerAgentPerWeek = 1 + normalizedRatio * 3
  const monthlyHours = Math.round(agentCount * 4.33 * hoursPerAgentPerWeek)
  const monthlyUsd = Math.round(monthlyHours * blendedRate)
  const annualMargin = monthlyUsd * 12

  return {
    monthlyHours,
    monthlyUsd,
    annualMargin,
    leakScore,
    severity,
    calculation: {
      weightedPoints: Number(weightedPoints.toFixed(2)),
      maxPoints,
      normalizedRatio: Number(normalizedRatio.toFixed(4)),
      agentCount,
      blendedRate,
      hoursPerAgentPerWeek: Number(hoursPerAgentPerWeek.toFixed(2)),
      formula: 'leak_score = round(100 × weighted_points / max_points); monthly_hours = agent_count × 4.33 × (1 + 3 × ratio); monthly_usd = monthly_hours × blended_rate',
      inputs,
    },
  }
}
