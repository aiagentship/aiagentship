import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({ name: 'AI Agentship MCP', description: 'Discovery-only MCP entrypoint for AI Agentship resources.', transport: 'streamable-http', status: 'documentation-only', server_card: 'https://aiagentship.com/.well-known/mcp/server-card.json', documentation: 'https://aiagentship.com/developers' })
}
