import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

const STRING_BASE = 'https://request.usestring.ai/v1'

async function stringFetch(url: string): Promise<string> {
  const key = process.env.STRING_AI_API_KEY
  if (!key) return ''
  try {
    const res = await fetch(`${STRING_BASE}/fetch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ url, format: 'markdown', maxRedirects: 5 }),
      signal: AbortSignal.timeout(20000),
    })
    if (!res.ok) return ''
    const data = await res.json().catch(() => null) as { markdown?: string; content?: string; text?: string } | null
    const text = data?.markdown ?? data?.content ?? data?.text ?? ''
    return String(text).slice(0, 4000)
  } catch {
    return ''
  }
}

async function stringSearch(query: string): Promise<string[]> {
  const key = process.env.STRING_AI_API_KEY
  if (!key) return []
  try {
    const res = await fetch(`${STRING_BASE}/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ query, engine: 'google', safeSearch: true }),
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) return []
    const data = await res.json().catch(() => null) as { results?: Array<{ url?: string; title?: string; snippet?: string }> } | null
    const results = Array.isArray(data?.results) ? data.results : []
    return results.map((r) => `${r.title ?? ''} — ${r.url ?? ''} — ${r.snippet ?? ''}`).slice(0, 12)
  } catch {
    return []
  }
}

function normalizeUrl(raw: string): string {
  const v = String(raw ?? '').trim()
  if (!v) return ''
  return /^https?:\/\//i.test(v) ? v : `https://${v}`
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const url = normalizeUrl(String(body.url ?? ''))
  if (!url) return NextResponse.json({ error: 'Website URL is required.' }, { status: 400 })

  const teamFocus = String(body.teamFocus ?? '').trim().slice(0, 120)
  const internalDocs = Array.isArray(body.internalDocs) ? body.internalDocs.map((x) => String(x).slice(0, 80)).slice(0, 12) : []
  const bottleneck = String(body.bottleneck ?? '').trim().slice(0, 120)

  const domain = (() => {
    try { return new URL(url).hostname.replace(/^www\./, '') } catch { return '' }
  })()

  // Fetch key pages in parallel
  const pages = [
    url,
    `${url.replace(/\/$/, '')}/services`,
    `${url.replace(/\/$/, '')}/solutions`,
    `${url.replace(/\/$/, '')}/about`,
    `${url.replace(/\/$/, '')}/pricing`,
    `${url.replace(/\/$/, '')}/resources`,
    `${url.replace(/\/$/, '')}/contact`,
  ]
  const [pageTexts, searchHits] = await Promise.all([
    Promise.all(pages.map((p) => stringFetch(p))),
    stringSearch(`site:${domain} filetype:pdf OR "case study" OR "RFP" OR "form" OR "portal" OR "intake"`),
  ])

  const scraped = pages
    .map((p, i) => `### ${p}\n${pageTexts[i]}`)
    .filter((s) => s.length > 20)
    .join('\n\n')
    .slice(0, 14000)

  const searchBlock = searchHits.length ? `### Public search hits\n${searchHits.join('\n')}` : ''

  const groqKey = process.env.GROQ_API_KEY
  if (!groqKey) {
    return NextResponse.json({ error: 'Document audit service is not configured.' }, { status: 503 })
  }
  const model = process.env.GROQ_DEFAULT_MODEL || 'openai/gpt-oss-120b'

  const systemPrompt = `You are an expert Agentic Document Processing (ADP) consultant. You analyze a company's public website plus their questionnaire answers and produce a structured "Document Workflow Blueprint" JSON. You must return ONLY valid JSON matching the exact schema provided. No prose, no markdown fences.

Rules:
- Ground every claim in the scraped content or questionnaire. Do not invent company facts.
- recommendedPrimaryWorkflow.pipelineSteps must have exactly 4 stages with the exact names: "01. Ingestion & Layout Parsing", "02. Agent Drafting & Extraction", "03. Deterministic Rule Validation", "04. Human Approval Gate & Output".
- whatAgentsCatch must have exactly 3 items.
- estimatedImpact must be realistic and specific (hours saved per batch/week and turnaround compression).
- All strings must be plain text (no markdown, no dashes used as separators; use commas or periods).`

  const userPrompt = `Company URL: ${url}
Domain: ${domain}

Questionnaire:
- Team focus: ${teamFocus || '(not specified)'}
- Internal documents slowing them down: ${internalDocs.join(', ') || '(not specified)'}
- Biggest bottleneck: ${bottleneck || '(not specified)'}

Scraped website content (markdown):
${scraped || '(no content retrieved)'}

${searchBlock}

Return JSON with this exact schema:
{
  "companySummary": "string (what the firm does, team profile, service model)",
  "publicDocumentsDetected": "string (public documents, forms, intake portals, case studies, compliance assets found and how they create manual triage work)",
  "inferredInternalDocuments": "string (specific internal documents they likely handle behind the scenes based on business model + questionnaire)",
  "recommendedPrimaryWorkflow": {
    "workflowName": "string",
    "pipelineSteps": [
      { "stage": "01. Ingestion & Layout Parsing", "detail": "string" },
      { "stage": "02. Agent Drafting & Extraction", "detail": "string" },
      { "stage": "03. Deterministic Rule Validation", "detail": "string" },
      { "stage": "04. Human Approval Gate & Output", "detail": "string" }
    ]
  },
  "whatAgentsCatch": ["string", "string", "string"],
  "estimatedImpact": "string (hours saved per batch/week and turnaround compression, e.g. 3-5 days -> 18 minutes)"
}`

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${groqKey}` },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.3,
        max_tokens: 1800,
      }),
      signal: AbortSignal.timeout(30000),
    })
    if (!res.ok) {
      const errText = await res.text().catch(() => '')
      return NextResponse.json({ error: `Inference failed: ${res.status} ${errText.slice(0, 200)}` }, { status: 502 })
    }
    const data = await res.json() as { choices?: Array<{ message?: { content?: string } }> }
    const content = data?.choices?.[0]?.message?.content ?? ''
    let parsed: unknown
    try {
      parsed = JSON.parse(content)
    } catch {
      return NextResponse.json({ error: 'Could not parse blueprint.' }, { status: 502 })
    }
    return NextResponse.json({ ok: true, blueprint: parsed, domain })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Audit failed.' }, { status: 500 })
  }
}
