import { z } from 'zod'

export const ModelRecommendationExplanationSchema = z.object({
  headline: z.string().min(10).max(160),
  why: z.string().min(20).max(500),
  tradeoffs: z.string().min(10).max(400),
  alternatives: z.array(z.string().min(5).max(120)).min(1).max(3),
})

export type ModelRecommendationExplanation = z.infer<typeof ModelRecommendationExplanationSchema>
