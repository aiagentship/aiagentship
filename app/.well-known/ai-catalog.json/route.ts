import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({ name: 'AI Agentship', description: 'Knowledge Systems for reliable Operator Agents.', resources: [{ type: 'agent-card', url: 'https://aiagentship.com/.well-known/agent-card.json' }, { type: 'openapi', url: 'https://aiagentship.com/openapi.json' }, { type: 'mcp', url: 'https://aiagentship.com/.well-known/mcp' }, { type: 'skill', url: 'https://aiagentship.com/agents.txt' }, { type: 'documentation', url: 'https://aiagentship.com/developers' }] })
}
