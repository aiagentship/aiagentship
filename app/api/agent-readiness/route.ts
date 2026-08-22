import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({ name: 'AI Agentship', ready: true, description: 'Governed Knowledge Systems that train AI agents on how organizations operate.', resources: { agents: 'https://aiagentship.com/agents.txt', llms: 'https://aiagentship.com/llms.txt', developerPortal: 'https://aiagentship.com/developers', agentCard: 'https://aiagentship.com/.well-known/agent-card.json', apiCatalog: 'https://aiagentship.com/.well-known/api-catalog', openapi: 'https://aiagentship.com/openapi.json', auth: 'https://aiagentship.com/auth.md' }, capabilities: ['agent-training', 'knowledge-systems', 'agentops-governance', 'tool-governance', 'multi-team-implementation'] }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
