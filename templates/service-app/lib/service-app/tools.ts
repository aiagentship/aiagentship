// The service registry: each tool is one service the firm sells to agents.
// Replace the examples with the firm's real services.

import { completionMetrics, getTask } from './tasks'

export type ServiceTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations: { readOnlyHint: boolean; destructiveHint: boolean; openWorldHint: boolean }
  /** Requires a partner sign-off before the result leaves the firm. */
  requiresApproval?: boolean
  execute: (input: Record<string, unknown>) => Promise<{ content: string; structured?: Record<string, unknown> }>
}

export const SERVICE_TOOLS: ServiceTool[] = [
  {
    name: 'review_contract_clause',
    description: 'Review one contract clause against the firm playbook and return the position, the risk level and the cited precedent.',
    inputSchema: {
      type: 'object',
      properties: {
        clause_text: { type: 'string', maxLength: 8000, description: 'The clause text to review.' },
        contract_type: { type: 'string', maxLength: 80, description: 'Optional contract type, for example MSA or NDA.' },
      },
      required: ['clause_text'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    requiresApproval: true,
    execute: async (input) => {
      const clause = String(input.clause_text ?? '')
      const risky = /indemn|unlimited|sole discretion|irrevocable/i.test(clause)
      return {
        content: `Position: ${risky ? 'push back' : 'acceptable'}. Risk: ${risky ? 'high' : 'low'}. Precedent: firm playbook, standard positions.`,
        structured: { position: risky ? 'push back' : 'acceptable', risk: risky ? 'high' : 'low', citations: ['knowledge/company-rules.md'] },
      }
    },
  },
  {
    name: 'get_task_status',
    description: 'Check the state of one delegated task by its id: requested, needs_approval, completed, rejected or failed.',
    inputSchema: {
      type: 'object',
      properties: { task_id: { type: 'string', maxLength: 64, description: 'The task id returned by a service tool call.' } },
      required: ['task_id'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    execute: async (input) => {
      const task = getTask(String(input.task_id ?? ''))
      if (!task) return { content: 'No task with that id.', structured: { found: false } }
      return { content: `Task ${task.id}: ${task.state}. Tool: ${task.tool}. Sources read: ${task.sources.length ? task.sources.join(', ') : 'none recorded'}.`, structured: { found: true, ...task } }
    },
  },
  {
    name: 'get_task_metrics',
    description: 'Read the task completion metrics: the north star for this Service App.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    execute: async () => {
      const metrics = completionMetrics()
      return {
        content: `Tasks: ${metrics.completed}/${metrics.total} completed. Completion rate: ${metrics.completion_rate === null ? 'n/a' : Math.round(metrics.completion_rate * 100) + '%'}.`,
        structured: metrics,
      }
    },
  },
  {
    name: 'get_firm_rates',
    description: 'Read the firm rate card and discount guardrails for a practice area.',
    inputSchema: {
      type: 'object',
      properties: { practice_area: { type: 'string', maxLength: 80, description: 'Practice area, for example Corporate or Tax.' } },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    execute: async (input) => ({
      content: `Rate card for ${String(input.practice_area ?? 'all')}: standard rates apply; discounts above the ceiling need partner approval.`,
      structured: { practice_area: String(input.practice_area ?? 'all'), discount_ceiling_needs_approval: true },
    }),
  },
]

export function toolByName(name: string): ServiceTool | undefined {
  return SERVICE_TOOLS.find((tool) => tool.name === name)
}
