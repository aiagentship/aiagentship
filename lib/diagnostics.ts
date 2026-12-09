import type { RevenueAudit } from '@/content/revenue-audits'

export const DIAGNOSTIC_TEAM_MID: Record<string, number> = {
  '5–15 staff': 10,
  '16–40 staff': 28,
  '41–100 staff': 70,
  '100+ staff': 150,
}

export const DIAGNOSTIC_ASSUMED_RATE = 150

export type RecoveryEstimate = {
  monthlyHours: number
  annualMargin: number
  leakScore: number
  severity: 'Critical' | 'High' | 'Moderate' | 'Low'
}

export function recoveryFor(audit: RevenueAudit, teamSize: string, bottleneck: string): RecoveryEstimate {
  const teamMid = DIAGNOSTIC_TEAM_MID[teamSize] ?? 0
  const index = Math.max(0, audit.bottleneck.options.indexOf(bottleneck))
  const monthlyHours = teamMid ? Math.round(teamMid * 4.33 * 0.35 * (1 + index * 0.35)) : 0
  const annualMargin = Math.round((monthlyHours * DIAGNOSTIC_ASSUMED_RATE * 12) / 1000) * 1000
  const leakScore = Math.min(100, Math.round(30 + index * 20 + (teamMid >= 70 ? 20 : teamMid >= 28 ? 12 : teamMid > 0 ? 5 : 0)))
  const severity = leakScore >= 75 ? 'Critical' : leakScore >= 55 ? 'High' : leakScore >= 35 ? 'Moderate' : 'Low'
  return { monthlyHours, annualMargin, leakScore, severity }
}
