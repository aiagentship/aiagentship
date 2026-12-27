export const dynamic = 'force-static'

export function GET() {
  return Response.json(
    {
      $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
      skills: [
        {
          type: 'skill-md',
          name: 'revenue-leak-audits',
          description: 'Run the Billable-Hour Leak, Client Input & Intake, Scope & Margin Leak, or Delivery & Deadline Risk audit and get a score, top patterns, and the first agent to deploy.',
          url: 'https://www.aiagentship.com/audits',
          digest: 'sha256:b2af4f66ee45d04dabed73d52d6977373996f77b8b8eabc31a43cb3bb9bf46b7',
        },
        {
          type: 'archive',
          name: 'agent-factory-use-case-library',
          description: 'Read 100 departmental Agent Factory use cases across 25 departments with job, Company Brain sources, tools, output, approval gate, and metric.',
          url: 'https://www.aiagentship.com/agent-factory',
          digest: 'sha256:ada9017b4e6b952e7047ae3ac25974ad30f9fb19a4236f39fad9e9b50c0d68f5',
        },
        {
          type: 'archive',
          name: 'ai-departments-model',
          description: 'Read the 25-department operating model: mission, what each department owns in the Company Harness, minted analysts, and evaluation metrics.',
          url: 'https://www.aiagentship.com/ai-departments',
          digest: 'sha256:d62ff15887e3c4ef27c3cc387eaa17919d5b298827c16e876c376fc77a5e4f47',
        },
        {
          type: 'archive',
          name: 'production-workflow-library',
          description: 'Read production workflow blueprints with AEO answer, architecture badges, execution pipeline, SKILL.md, evaluation rubric, and approval gate.',
          url: 'https://www.aiagentship.com/workflows',
          digest: 'sha256:982c831cd683197db05390e561b47036e32f1ea7df46c848a3de1ef7c3cb4d16',
        },
        {
          type: 'archive',
          name: 'ai-agentship-discovery',
          description: "Discover AI Agentship's three-pillar stack: Company Brain, Company Harness & Agent Factory, and Agentic Document Processing, plus pricing and the audit path.",
          url: 'https://www.aiagentship.com/agents.txt',
          digest: 'sha256:c61a6c50168744bb83f5291e9e203c9e892d40001176a6bcd2c37a167dff065e',
        },
      ],
    },
    { headers: { 'Cache-Control': 'public, max-age=3600' } },
  )
}
