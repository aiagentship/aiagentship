import type { RevenueAudit } from '@/content/revenue-audits'

export const AGENT_SCOPE_MID: Record<string, number> = {
  'Single Workflow Agent': 1,
  'Multi-Agent Workforce': 6,
  'Custom Agent Factory': 50,
}

export const DIAGNOSTIC_ASSUMED_RATE = 150

export type RecoveryEstimate = {
  monthlyHours: number
  annualMargin: number
  leakScore: number
  severity: 'Critical' | 'High' | 'Moderate' | 'Low'
}

export function recoveryFor(audit: RevenueAudit, agentScope: string, bottleneck: string): RecoveryEstimate {
  const agents = AGENT_SCOPE_MID[agentScope] ?? 0
  const index = Math.max(0, audit.bottleneck.options.indexOf(bottleneck))
  const monthlyHours = agents ? Math.round(agents * 12 * (1 + index * 0.35)) : 0
  const annualMargin = Math.round((monthlyHours * DIAGNOSTIC_ASSUMED_RATE * 12) / 1000) * 1000
  const leakScore = Math.min(100, Math.round(30 + index * 20 + (agents >= 50 ? 20 : agents >= 6 ? 12 : agents > 0 ? 5 : 0)))
  const severity = leakScore >= 75 ? 'Critical' : leakScore >= 55 ? 'High' : leakScore >= 35 ? 'Moderate' : 'Low'
  return { monthlyHours, annualMargin, leakScore, severity }
}
