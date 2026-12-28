import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { discoveryText } from '@/lib/discovery-response'
import { BOOKING_URL } from '@/lib/offer'
import { absoluteUrl } from '@/lib/site-discovery'

export const dynamic = 'force-static'

export function GET() {
  const body = `# Diagnostics

> The AI-Native Ops Diagnostics for service firms. It scores two halves of the company, internal systems and external client-facing operations, and returns a throughput blueprint preview. The AI-Native Website Audit is the technical deep-dive on the external website layer.

Internal: Company Brain -> Company Harness -> Agent Factory -> Delivery.
External: Documents -> Client experience -> Website.

${REVENUE_AUDITS.map((audit) => `## ${audit.name}

- URL: ${absoluteUrl(`/diagnostics/${audit.slug}`)}
- Question: ${audit.headline}
- Who it is for: ${audit.who}
- Diagnoses: ${audit.diagnoses.join('; ')}
- You receive: ${audit.receive.join('; ')}
- First agent: ${audit.agentName} (${audit.agentRole})
- Paid next step: ${audit.paidNextStep}`).join('\n\n')}

## Pricing after the diagnostic

- Canonical pricing lives at ${absoluteUrl('/pricing')} and ${absoluteUrl('/pricing.md')}. This page does not quote it twice.
- Zero LLM provider markup. You connect your own provider accounts and pay raw rates.

## Book

- Scoping call: ${BOOKING_URL}

Source: ${absoluteUrl('/diagnostics')}
`
  return discoveryText(body, 'text/markdown')
}
