import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() {
  return discoveryText(`# Delivery OS - AI Agentship

## Delivery OS

The AI-Native Company build: internal and external apps for one department on one Company Brain and Harness.

- Delivery OS: ${absoluteUrl('/delivery-os')}
- Company Brain: ${absoluteUrl('/what-we-ship/company-brain')}
- Company Harness & Agent Factory: ${absoluteUrl('/what-we-ship/company-harness')}
- Agentic Document Processing: ${absoluteUrl('/what-we-ship/document-processing')}
- AI Departments: ${absoluteUrl('/ai-departments')}
- Workflows: ${absoluteUrl('/workflows')}
- Pricing: ${absoluteUrl('/pricing')}
- Diagnostics: ${absoluteUrl('/diagnostics')})

Source: ${absoluteUrl('/delivery-os')}
Updated: 2026-12-26
`, 'text/plain')
}
