import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() {
  return discoveryText(`# Agent Factory - AI Agentship

## Agent Factory

The Agent Factory mints, tests, versions, and deploys department-specific Domain-Trained Expert Agents from shared Company Brain context and SKILL.md blueprints.

- Agent Factory: ${absoluteUrl('/agent-factory')}
- AI Departments: ${absoluteUrl('/ai-departments')}
- Company Brain: ${absoluteUrl('/what-we-ship/company-brain')}
- Company Harness: ${absoluteUrl('/what-we-ship/company-harness')}
- Workflows: ${absoluteUrl('/workflows')}
- Pricing: ${absoluteUrl('/pricing')}

Source: ${absoluteUrl('/agent-factory')}
Updated: 2026-12-26
`, 'text/plain')
}
