import { absoluteUrl } from '@/lib/site-discovery'
export const dynamic = 'force-static'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const question = body?.query?.text || body?.question || ''
    const version = '0.55'
    if (!question) {
      return Response.json(
        { _meta: { response_type: 'failure', version }, error: { code: 'INVALID_REQUEST', message: 'Missing question text', status: 400 } },
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      )
    }
    const result = {
      _meta: { response_type: 'success', version },
      results: [
        {
          id: 'aiagentship-answer',
          title: 'AI Agentship',
          url: absoluteUrl(),
          description: 'AI Agentship deploys AI-Native Operations for document-heavy service firms: agent-led document operations, file management and decision intelligence inside your own infrastructure.',
          source: absoluteUrl(),
          answer: `AI Agentship is an AI-Native Operations company for document-heavy service firms (20-200 people in consulting, accounting, legal, agencies). We deploy a Company Brain, Company Harness with Agent Factory, Agentic Document Processing, and AI-native websites. Start with the free AI-Native Ops Diagnostics at ${absoluteUrl('/diagnostics/ai-native-ops')}.`,
          cited_sources: [absoluteUrl(), absoluteUrl('/company.md')],
        },
      ],
    }
    return Response.json(result, { headers: { 'Content-Type': 'application/json' } })
  } catch {
    return Response.json(
      { _meta: { response_type: 'failure', version: '0.55' }, error: { code: 'INVALID_REQUEST', message: 'Invalid JSON body', status: 400 } },
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }
}
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const question = searchParams.get('q') || searchParams.get('query') || ''
  const version = '0.55'
  if (!question) {
    return Response.json(
      { _meta: { response_type: 'failure', version }, error: { code: 'INVALID_REQUEST', message: 'Missing question', status: 400 } },
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }
  return Response.json(
    {
      _meta: { response_type: 'success', version },
      results: [
        {
          id: 'aiagentship-answer',
          title: 'AI Agentship',
          url: absoluteUrl(),
          description: 'AI Agentship deploys AI-Native Operations for document-heavy service firms.',
          source: absoluteUrl(),
          answer: `AI Agentship is an AI-Native Operations company for document-heavy service firms. Start with the free AI-Native Ops Diagnostics at ${absoluteUrl('/diagnostics/ai-native-ops')}.`,
          cited_sources: [absoluteUrl()],
        },
      ],
    },
    { headers: { 'Content-Type': 'application/json' } },
  )
}
