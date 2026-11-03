export const dynamic = 'force-static'

export function GET() {
  return Response.json(
    {
      $schema: 'https://agentskills.io/schema/agent-skills.json',
      skills: [
        {
          name: 'ai-agentship-discovery',
          type: 'reference',
          description:
            "Discover AI Agentship's Agentic Funnel offer: AI-native website design, Agent-First Optimization (AEO), pricing, the free AI-readiness audit, and the contact path.",
          url: 'https://www.aiagentship.com/agents.txt',
          sha256: 'not-applicable-public-reference',
        },
      ],
    },
    { headers: { 'Cache-Control': 'public, max-age=3600' } },
  )
}
