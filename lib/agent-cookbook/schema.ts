import { z } from 'zod'
import { DEPARTMENTS, INDUSTRIES } from './types.ts'

/**
 * Output of the Agent Cookbook's custom recipe generator.
 *
 * Mirrors the curated CookbookRecipe shape so a generated recipe renders with
 * the same recipe card: trigger, tools, time-to-value, handoff steps, a
 * copy-ready SKILL.md, a portable JSON workflow spec, and a blueprint that the
 * email gate unlocks.
 */
export const GeneratedRecipeSchema = z.object({
  title: z.string().min(8).max(120),
  department: z.enum(DEPARTMENTS),
  industry: z.enum(INDUSTRIES),
  bottleneck: z.string().min(3).max(40),
  summary: z.string().min(40).max(400),
  trigger: z.string().min(10).max(300),
  tools: z.array(z.string().min(2).max(80)).min(2).max(6),
  stack: z.array(z.string().min(2).max(40)).min(1).max(5),
  timeToValue: z.string().min(4).max(60),
  difficulty: z.enum(['quick-win', 'weekend', 'project']),
  steps: z
    .array(
      z.object({
        agent: z.string().min(2).max(60),
        action: z.string().min(10).max(300),
        handoff: z.string().min(5).max(200),
      }),
    )
    .min(3)
    .max(7),
  skill: z.string().min(400).max(7000),
  workflow: z.string().min(100).max(7000),
  blueprint: z.object({
    architecture: z.string().min(60).max(900),
    guardrails: z.array(z.string().min(10).max(240)).min(2).max(5),
    metrics: z.array(z.string().min(10).max(240)).min(2).max(5),
    failureModes: z.array(z.string().min(10).max(240)).min(2).max(5),
  }),
})

export type GeneratedRecipe = z.infer<typeof GeneratedRecipeSchema>
