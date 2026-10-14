import { TOOL_DESCRIPTORS } from '@/lib/webmcp-tools'
import { SITE_DESCRIPTION } from '@/lib/site-content'
import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryJson } from '@/lib/discovery-response'
export function GET() {
  return discoveryJson({ name: 'AI Agentship', version: '2.0.0', description: SITE_DESCRIPTION, homepage: absoluteUrl(), execution: { type: 'browser-webmcp', api: 'document.modelContext', discovery: 'getTools()', invocation: 'executeTool(descriptor, inputObject)', remoteHttpMcpServer: false }, documentation: absoluteUrl('/agents'), tools: TOOL_DESCRIPTORS })
}
