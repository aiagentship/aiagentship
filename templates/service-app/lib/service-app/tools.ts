// The service registry: each tool is one service the firm sells to agents.
// Replace the examples with the firm's real services.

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
