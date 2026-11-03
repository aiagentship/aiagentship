import { TOOL_DESCRIPTORS, WEBMCP_TOOL_DESCRIPTORS } from '@/lib/webmcp-tools'
import { BRAND, GUARDRAILS } from '@/lib/offer'
import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryJson } from '@/lib/discovery-response'
export function GET() {
  return discoveryJson({
    name: 'AI Agentship',
    version: '3.0.0',
    description: BRAND.metaDescription,
    homepage: absoluteUrl(),
    documentation: absoluteUrl('/agents'),
    remoteHttpMcpServer: { url: absoluteUrl('/api/mcp'), protocol: 'mcp', transport: 'streamable-http', readOnly: true },
    execution: {
      type: 'browser-webmcp',
      api: 'document.modelContext',
      discovery: 'getTools()',
      invocation: 'executeTool(descriptor, inputObject)',
      status: 'experimental',
      note: GUARDRAILS.webmcpNote,
    },
    tools: TOOL_DESCRIPTORS,
    webmcpTools: WEBMCP_TOOL_DESCRIPTORS,
    boundaries:
      'Tools inspect public data only. They do not complete purchases, send messages, submit forms, or book appointments. Sensitive actions require explicit human approval.',
  })
}
