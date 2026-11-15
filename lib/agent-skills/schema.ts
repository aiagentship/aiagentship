import { z } from 'zod'

/**
 * Output of the Agent Skill Generator.
 *
 * `skill_markdown` is a complete, copy-paste-ready SKILL.md file: frontmatter
 * plus the standard sections used by Claude Code, OpenCode, Cursor and similar
 * agent harnesses. `summary` is one sentence for the UI; `suggested_filename`
 * is a slug the visitor can save the file as.
 */
export const AgentSkillSchema = z.object({
  skill_markdown: z.string().min(200).max(8000),
  summary: z.string().min(10).max(240),
  suggested_filename: z.string().min(3).max(80),
})

export type AgentSkill = z.infer<typeof AgentSkillSchema>
