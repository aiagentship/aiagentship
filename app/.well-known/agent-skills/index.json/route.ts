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
            "Discover AI Agentship's AI-native organization offer: company brain and agent workforce for B2B service firms, the free AI-Native Org Audit, the free Agent-Ready Audit, pricing, and the contact path.",
          url: 'https://www.aiagentship.com/agents.txt',
          sha256: 'not-applicable-public-reference',
        },
      ],
    },
    { headers: { 'Cache-Control': 'public, max-age=3600' } },
  )
}
