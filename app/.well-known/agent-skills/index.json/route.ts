export const dynamic = 'force-static'

export function GET() {
  return Response.json({ $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json', skills: [{ name: 'ai-agentship-discovery', type: 'skill-md', description: 'Discover AI Agentship public capabilities, sections, and contact path.', url: 'https://aiagentship.com/agents.txt', digest: 'sha256:0000000000000000000000000000000000000000000000000000000000000000' }] }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
