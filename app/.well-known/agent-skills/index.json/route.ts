export const dynamic = 'force-static'

export function GET() {
  return Response.json(
    {
      $schema: 'https://agentskills.io/schema/agent-skills.json',
      skills: [
        {
          name: 'company-brain-audit',
          type: 'workflow',
          description: 'Run the 60s Company Brain Audit to map knowledge sources, context bottlenecks, permissions, interface, and a 5-7 day rollout blueprint.',
          url: 'https://www.aiagentship.com/audits/company-brain',
          sha256: 'not-applicable-public-web-flow',
        },
        {
          name: 'company-harness-agent-factory-audit',
          type: 'workflow',
          description: 'Run the 60s Company Harness & Agent Factory Audit to map the first analyst role, MCP connectors, Skills Packs, sandboxed compute, and deployment investment.',
          url: 'https://www.aiagentship.com/audits/company-harness',
          sha256: 'not-applicable-public-web-flow',
        },
        {
          name: 'document-workflow-audit',
          type: 'workflow',
          description: 'Run the 60s Document Workflow Audit to map document volumes, types, and the Agentic Document Processing pipeline.',
          url: 'https://www.aiagentship.com/audits/document-workflow',
          sha256: 'not-applicable-public-web-flow',
        },
        {
          name: 'agent-factory-use-case-library',
          type: 'reference',
          description: 'Read 100 departmental Agent Factory use cases across 25 departments with job, Company Brain sources, tools, output, approval gate, and metric.',
          url: 'https://www.aiagentship.com/agent-factory',
          sha256: 'not-applicable-public-reference',
        },
        {
          name: 'ai-departments-model',
          type: 'reference',
          description: 'Read the 25-department operating model: mission, what each department owns in the Company Harness, minted analysts, and evaluation metrics.',
          url: 'https://www.aiagentship.com/ai-departments',
          sha256: 'not-applicable-public-reference',
        },
        {
          name: 'production-workflow-library',
          type: 'reference',
          description: 'Read production workflow blueprints with AEO answer, architecture badges, execution pipeline, SKILL.md, evaluation rubric, and approval gate.',
          url: 'https://www.aiagentship.com/workflows',
          sha256: 'not-applicable-public-reference',
        },
        {
          name: 'ai-agentship-discovery',
          type: 'reference',
          description: "Discover AI Agentship's three-pillar stack: Company Brain, Company Harness & Agent Factory, and Agentic Document Processing, plus pricing and the audit path.",
          url: 'https://www.aiagentship.com/agents.txt',
          sha256: 'not-applicable-public-reference',
        },
      ],
    },
    { headers: { 'Cache-Control': 'public, max-age=3600' } },
  )
}
