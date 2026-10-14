export const dynamic = 'force-static'

export function GET() {
  return Response.json({ $schema: 'https://agentskills.io/schema/agent-skills.json', skills: [{ name: 'ai-agentship-discovery', type: 'reference', description: "Discover AI Agentship's AI implementation offers, Intelligent Systems capabilities, company knowledge, and contact path.", url: 'https://aiagentship.com/auth.md', sha256: 'not-applicable-public-reference' }] }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
