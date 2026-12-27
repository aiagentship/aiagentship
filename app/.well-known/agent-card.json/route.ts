import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json(
    {
      name: 'AI Agentship Agent',
      description: 'AI-Native Operations agent for document-heavy service firms: Company Brain, Company Harness, Agent Factory, and Agentic Document Processing.',
      version: '4.0.0',
      url: absoluteUrl('/'),
      capabilities: {
        streaming: false,
        pushNotifications: false,
        stateTransitionHistory: false,
      },
      authentication: {
        oauth2: {
          authorizationUrl: absoluteUrl('/auth/authorize'),
          tokenUrl: absoluteUrl('/auth/token'),
          scopes: ['agent-front:read', 'agent-front:write'],
        },
      },
      defaultInputModes: ['text', 'text/markdown'],
      defaultOutputModes: ['text', 'text/markdown', 'application/json'],
      skills: [
        {
          id: 'get_company_overview',
          name: 'Company Overview',
          description: 'Read who AI Agentship is and what it offers.',
        },
        {
          id: 'get_services',
          name: 'Services',
          description: 'Read AI Agentship service descriptions.',
        },
        {
          id: 'get_pricing',
          name: 'Pricing',
          description: 'Read pricing and inclusions for AI-Native Company and AI-Native Apps.',
        },
        {
          id: 'get_faq_answer',
          name: 'FAQ Answer',
          description: 'Answer a question about AI Agentship from approved public content.',
        },
        {
          id: 'check_audit_availability',
          name: 'Audit Availability',
          description: 'List free audits and their URLs.',
        },
      ],
      contact: {
        email: 'chat@aiagentship.com',
        url: absoluteUrl('/contact'),
      },
    },
    { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' } },
  )
}
