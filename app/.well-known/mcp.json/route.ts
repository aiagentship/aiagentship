import { TOOL_DESCRIPTORS, WEBMCP_TOOL_DESCRIPTORS } from '@/lib/webmcp-tools'
import { BRAND, GUARDRAILS } from '@/lib/offer'
import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryJson } from '@/lib/discovery-response'
export function GET() {
  return discoveryJson({
    name: 'AI Agentship',
    version: '4.0.0',
    description: BRAND.metaDescription,
    homepage: absoluteUrl(),
    documentation: absoluteUrl('/agents'),
    icons: [{ src: absoluteUrl('/logo.png'), mimeType: 'image/png', sizes: ['any'] }],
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
    resources: [
      { name: 'Company definitions', url: absoluteUrl('/company.md'), type: 'text/markdown' },
      { name: 'Agent access guide', url: absoluteUrl('/agents.txt'), type: 'text/plain' },
      { name: 'Full public content', url: absoluteUrl('/llms-full.txt'), type: 'text/plain' },
      { name: 'AI content index', url: absoluteUrl('/ai-index.json'), type: 'application/json' },
      { name: 'JSON-LD graph', url: absoluteUrl('/schema.json'), type: 'application/json' },
      { name: 'Workflows', url: absoluteUrl('/workflows'), type: 'text/html' },
      { name: 'Agent Factory', url: absoluteUrl('/agent-factory'), type: 'text/html' },
      { name: 'AI Departments', url: absoluteUrl('/ai-departments'), type: 'text/html' },
    ],
    boundaries:
      'Read tools inspect approved public content only. Audit tools may navigate the browser to the audit page but never submit a form, send a message, book a call, or take payment. Every action requires explicit human confirmation on the destination page.',
  })
}
