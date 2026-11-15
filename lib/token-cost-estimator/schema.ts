import { z } from 'zod'

export const TokenCostRecommendationSchema = z.object({
  recommended_routing: z.string().min(20).max(600),
  model_rationale: z.string().min(20).max(600),
  cost_levers: z.array(z.string().min(5).max(160)).min(2).max(5),
  risk_notes: z.string().min(10).max(400),
  summary: z.string().min(10).max(240),
})

export type TokenCostRecommendation = z.infer<typeof TokenCostRecommendationSchema>
