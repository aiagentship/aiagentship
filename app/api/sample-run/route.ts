import { del } from '@vercel/blob'
import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const maxDuration = 60

const DOCSROUTER_BASE = 'https://api.docsrouter.com/v1/ocr'

async function docsrouterParse(fileUrl: string): Promise<string> {
  const key = process.env.DOCSROUTER_API_KEY
  if (!key) throw new Error('DocsRouter is not configured.')
  const res = await fetch(DOCSROUTER_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ url: fileUrl, strategy: 'quality', options: { output_format: 'markdown' } }),
    signal: AbortSignal.timeout(50000),
  })
  if (!res.ok) {
    const t = await res.text().catch(() => '')
    throw new Error(`DocsRouter failed: ${res.status} ${t.slice(0, 200)}`)
  }
  const data = await res.json().catch(() => null) as { result?: { text?: string; pages?: Array<{ markdown?: string; text?: string }> } } | null
  let raw = data?.result?.text ?? ''
  // DocsRouter wraps the extracted text in a fenced JSON object; unwrap it.
  const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (fenceMatch) raw = fenceMatch[1]
  let text = ''
  try {
    const parsed = JSON.parse(raw)
    text = parsed?.text ?? parsed?.markdown ?? ''
  } catch {
    text = raw
  }
  if (!text && Array.isArray(data?.result?.pages)) {
    text = data!.result!.pages!.map((p) => p?.markdown ?? p?.text ?? '').join('\n\n--- Page break ---\n\n')
  }
  return String(text)
}

async function groq(system: string, user: string): Promise<string> {
  const key = process.env.GROQ_API_KEY
  if (!key) throw new Error('Groq is not configured.')
  const model = process.env.GROQ_DEFAULT_MODEL || 'llama-3.3-70b-versatile'
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      response_format: { type: 'json_object' },
      temperature: 0.2,
      max_tokens: 2000,
    }),
    signal: AbortSignal.timeout(40000),
  })
  if (!res.ok) {
    const t = await res.text().catch(() => '')
    throw new Error(`Groq failed: ${res.status} ${t.slice(0, 200)}`)
  }
  const data = await res.json() as { choices?: Array<{ message?: { content?: string } }> }
  return data?.choices?.[0]?.message?.content ?? ''
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const fileUrl = String(body.fileUrl ?? '').trim()
  const fileName = String(body.fileName ?? 'document.pdf').trim().slice(0, 200)
  const userFocus = String(body.userFocus ?? '').trim().slice(0, 300)
  if (!fileUrl) return NextResponse.json({ error: 'fileUrl is required.' }, { status: 400 })

  try {
    // Step 1: DocsRouter vision extraction
    const parsedText = await docsrouterParse(fileUrl)
    if (!parsedText) throw new Error('No text extracted from the PDF.')

    // Step 2: Classifier & Audit Planner
    const classifierSystem = `You are a document classifier for an agentic document processing pipeline. Return ONLY valid JSON with keys: documentType (string), detectedIndustry (string), keyEntities (array of strings), auditFocusRules (array of strings describing what to check).`
    const classifierUser = `Document filename: ${fileName}\nUser focus: ${userFocus || '(none)'}\n\nDocument text (with page breaks):\n${parsedText.slice(0, 12000)}`
    const classifierRaw = await groq(classifierSystem, classifierUser)
    const classifier = JSON.parse(classifierRaw) as { documentType?: string; detectedIndustry?: string; keyEntities?: string[]; auditFocusRules?: string[] }

    // Step 3: Structured Data & Line-Item Extractor
    const extractorSystem = `You are a structured data extractor. Return ONLY valid JSON with keys: items (array of objects with field, value, category, pageNumber, verbatimQuote), summary (string). Extract ALL key financial figures, dates, parties, clauses, and table rows you can find. Be thorough.`
    const extractorUser = `Document type: ${classifier.documentType ?? 'unknown'}\nAudit focus rules: ${(classifier.auditFocusRules ?? []).join('; ')}\nUser focus: ${userFocus || '(none)'}\n\nDocument text:\n${parsedText.slice(0, 12000)}`
    const extractorRaw = await groq(extractorSystem, extractorUser)
    const extractor = JSON.parse(extractorRaw) as { items?: Array<{ field: string; value: string; category: string; pageNumber: number; verbatimQuote: string }>; summary?: string }

    // Step 4: Red-Flag & Math/Clause Auditor
    const auditorSystem = `You are a red-flag auditor and report writer. Return ONLY valid JSON with keys: redFlags (array of { severity: "High"|"Medium"|"Low", title: string, explanation: string, pageNumber: number }), executiveSummaryMarkdown (string, markdown). 

In executiveSummaryMarkdown, write 3-5 sentences summarizing the document, its parties, its purpose, the key figures found, and an overall risk assessment. Use markdown headings and bullet points where helpful.

Check for internal math discrepancies, conflicting terms across pages, missing standard protections, or unusual financial metrics.`
    const auditorUser = `Document type: ${classifier.documentType ?? 'unknown'}\nExtracted items: ${JSON.stringify((extractor.items ?? []).slice(0, 40))}\n\nDocument text:\n${parsedText.slice(0, 12000)}`
    const auditorRaw = await groq(auditorSystem, auditorUser)
    const auditor = JSON.parse(auditorRaw) as { redFlags?: Array<{ severity: string; title: string; explanation: string; pageNumber: number }>; executiveSummaryMarkdown?: string }

    // Build CSV
    const items = extractor.items ?? []
    const pageCount = (parsedText.match(/---\s*Page\s*\d+/gi) || []).length || 1
    const csv = ['field,value,category,pageNumber,verbatimQuote']
      .concat(items.map((i) => `"${String(i.field).replace(/"/g, '""')}","${String(i.value).replace(/"/g, '""')}","${String(i.category).replace(/"/g, '""')}",${i.pageNumber},"${String(i.verbatimQuote).replace(/"/g, '""')}"`))
      .join('\n')

    const markdown = `# Document Audit Report

**File:** ${fileName}
**Type:** ${classifier.documentType ?? 'unknown'}
**Industry:** ${classifier.detectedIndustry ?? 'unknown'}
**Pages:** ${pageCount}
**Confidence:** ${Math.min(99, 70 + Math.min(20, (items?.length ?? 0)))}%

## Key entities

${(classifier.keyEntities ?? []).map((e) => `- ${e}`).join('\n') || '(none detected)'}

## Audit focus rules

${(classifier.auditFocusRules ?? []).map((r) => `- ${r}`).join('\n') || '(none)'}

## Executive summary

${auditor.executiveSummaryMarkdown ?? ''}

## Extracted fields

${items.map((i) => `- **${i.field}**: ${i.value} (p.${i.pageNumber}) — "${i.verbatimQuote}"`).join('\n') || '(none extracted)'}

## Red flags

${(auditor.redFlags ?? []).map((r) => `- [${r.severity}] ${r.title} (p.${r.pageNumber}): ${r.explanation}`).join('\n') || '(none identified)'}

---
Generated by AI Agentship Agentic Document Processing harness.
`

    return NextResponse.json({
      ok: true,
      fileName,
      documentType: classifier.documentType ?? 'unknown',
      detectedIndustry: classifier.detectedIndustry ?? 'unknown',
      keyEntities: classifier.keyEntities ?? [],
      auditFocusRules: classifier.auditFocusRules ?? [],
      items: items.slice(0, 30),
      redFlags: auditor.redFlags ?? [],
      executiveSummaryMarkdown: auditor.executiveSummaryMarkdown ?? '',
      csv,
      markdown,
      pageCount: (parsedText.match(/---\s*Page\s*\d+/gi) || []).length || 1,
      confidence: Math.min(99, 70 + Math.min(20, (items?.length ?? 0))),
    })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Audit failed.' }, { status: 500 })
  } finally {
    if (fileUrl) {
      try { await del(fileUrl) } catch { /* ignore */ }
    }
  }
}
