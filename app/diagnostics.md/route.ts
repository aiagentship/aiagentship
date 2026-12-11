import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { discoveryText } from '@/lib/discovery-response'
import { absoluteUrl } from '@/lib/site-discovery'

export const dynamic = 'force-static'

export function GET() {
  const body = `# Diagnostics

> Four revenue leak diagnostics for service firms. Each one maps one expensive gap in the client to cash chain and returns a recovery plan preview.

Chain: client request -> input recovery -> delivery -> scope protection -> billing -> cash.

${REVENUE_AUDITS.map((audit) => `## ${audit.name}

- URL: ${absoluteUrl(`/diagnostics/${audit.slug}`)}
- Question: ${audit.headline}
- Who it is for: ${audit.who}
- Diagnoses: ${audit.diagnoses.join('; ')}
- You receive: ${audit.receive.join('; ')}
- First agent: ${audit.agentName} (${audit.agentRole})
- Paid next step: ${audit.paidNextStep}`).join('\n\n')}

## Pricing after the diagnostic

- Deployment: Recovery Map $10,000 (credited) or Capacity Map $7,500 (credited), then Recovery Sprint or Delivery Pilot from $25,000, Recovery Desk from $7,500/mo, Delivery Desk from $10,000/mo per department.
- Managed Harness Runtime: $500/mo including 100M orchestrated tokens, then $5 per 1M from 100M, $2.50 from 500M, and $1 above 2B.
- Zero LLM provider markup. You connect your own provider accounts and pay raw rates.
- Full pricing: ${absoluteUrl('/pricing.md')}

## Book

- AI Systems Recovery Plan call: https://cal.com/rajivbhusalapp/ai-recovery-plan-call

Source: ${absoluteUrl('/diagnostics')}
`
  return discoveryText(body, 'text/markdown')
}
