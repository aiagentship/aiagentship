import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() {
  return discoveryText(`# Agentic Document Processing - AI Agentship

## Agentic Document Processing (ADP)

Human-grade visual parsing of messy PDFs, tables, contracts, invoices, and data rooms with bounding-box citations and deterministic tie-outs.

- ADP: ${absoluteUrl('/adp')}
- Company Brain: ${absoluteUrl('/what-we-ship/company-brain')}
- Company Harness: ${absoluteUrl('/what-we-ship/company-harness')}
- Pricing: ${absoluteUrl('/pricing')}
- Diagnostics: ${absoluteUrl('/diagnostics')}

Source: ${absoluteUrl('/adp')}
Updated: 2026-12-26
`, 'text/plain')
}
