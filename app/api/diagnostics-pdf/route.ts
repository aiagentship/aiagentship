import { NextRequest, NextResponse } from 'next/server'
import { PDFDocument, PDFString, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib'

export const runtime = 'nodejs'
export const maxDuration = 60

const W = 595.28
const H = 841.89
const M = 44
const CW = W - M * 2

const INK = rgb(0.07, 0.07, 0.08)
const GREEN = rgb(0.051, 0.29, 0.212)
const MUTED = rgb(0.42, 0.43, 0.45)
const LINE = rgb(0.9, 0.9, 0.92)
const SOFT = rgb(0.965, 0.975, 0.97)
const WHITE = rgb(1, 1, 1)
const AMBER = rgb(0.72, 0.47, 0.12)
const RED = rgb(0.71, 0.14, 0.1)

type AnyRecord = Record<string, any>

const clean = (value: unknown): string => String(value === undefined || value === null ? '' : value)
  .replace(/[\u2018\u2019]/g, "'")
  .replace(/[\u201c\u201d]/g, '"')
  .replace(/[\u2013\u2014]/g, '-')
  .replace(/\u2026/g, '...')
  .replace(/\u00a0/g, ' ')
  .replace(/[^\x00-\xFF]/g, '')

const DIM_META: Record<string, { title: string; sub: string; good: string; move: string }> = {
  documents: {
    title: 'Documents',
    sub: 'Agentic Document Processing',
    good: 'Agents read incoming client documents, extract fields with page-level citations, reconcile the figures and file the result. Your team reviews exceptions, not re-keyed data.',
    move: 'Pick the three documents the team touches every week. Turn each into an extraction schema and run a five-document eval with citations.',
  },
  data: {
    title: 'Data & Company Brain',
    sub: 'Company Brain',
    good: 'One permissioned, versioned Company Brain holds services, past work, processes, ideal clients and objections, voice, policies and client history. Every agent reads confirmed facts.',
    move: 'Create the seven collections, name an owner for each and connect the first two sources: your document drive and your CRM or project tool.',
  },
  decisions: {
    title: 'Decisions & Governance',
    sub: 'Decision intelligence + approval gates',
    good: 'Every external action runs through a clear approval gate. Agents draft, check and route; a person approves, edits or rejects with an audit trail.',
    move: 'Write the approval matrix: read, draft, external send, payment, record change. Put the highest-stakes action behind an approval card this week.',
  },
  delivery: {
    title: 'Delivery & Agent Use',
    sub: 'Agent-led delivery + Agent Factory',
    good: 'Agents carry repeatable delivery work: intake, research, drafting, QA and status. Domain-trained agent roles own outcomes and escalate exceptions.',
    move: 'Choose one delivery workflow with high volume and a clear definition of done. Ship one agent role on it with five real examples and a human gate.',
  },
  client_interface: {
    title: 'Client-facing AI-Native UI',
    sub: 'External Apps in Slack, Telegram, Discord, email and the web',
    good: 'Clients meet your agents in the tools they already use: intake, status, documents, approvals and answers. Your AI-native website is structured so people and their agents can understand and act on the firm.',
    move: 'Pick one channel your clients already use. Move one request flow into a structured intake and answer it with an agent and a human approval card.',
  },
  client_access: {
    title: 'Agent-native Access',
    sub: 'Agent Apps: MCP tools, WebMCP actions, A2A apps, AI Assistants',
    good: 'Your capabilities are exposed as scoped MCP or WebMCP actions, AI Plugins, A2A endpoints or an AI Assistant. A client agent can check status, submit a document, request work or book, within permissions and an audit trail.',
    move: 'Publish llms.txt and agents.txt, then expose one high-value action an agent can call. Start read-only, then add one write action with human approval.',
  },
}

const DIM_IDS: Record<string, string[]> = {
  documents: ['document_workflow', 'document_volume'],
  data: ['company_brain', 'data_access'],
  decisions: ['approval_process'],
  delivery: ['delivery_model', 'ai_use_level'],
  client_interface: ['client_agent_interface', 'agent_product', 'client_intake'],
  client_access: ['website_readiness', 'client_agent_access'],
}

const LABELS: Record<string, string> = {
  company_brain: 'Where the firm know-how lives',
  data_access: 'Can agents read documents, tools and approvals',
  document_workflow: 'How client documents are processed',
  document_volume: 'Documents processed per month',
  approval_process: 'How AI outputs are approved before reaching a client',
  delivery_model: 'How delivery is run today',
  ai_use_level: 'How the team uses AI today',
  client_agent_interface: 'How clients interact with the firm today',
  agent_product: 'Whether an agent product exists',
  client_intake: 'How client requests and documents arrive',
  website_readiness: 'Whether AI agents can discover and act on the website',
  client_agent_access: 'Whether client agents can use the firm directly',
}

const LADDER = [
  { level: 0, label: 'Human-only', desc: 'People do everything; no agent is in the loop.' },
  { level: 1, label: 'Agent-produced work', desc: 'Agents produce the work; people deliver it.' },
  { level: 2, label: 'Agent product', desc: 'Clients use your agent product directly.' },
  { level: 3, label: 'Agent to agent', desc: 'Your agents serve your clients agents.' },
]

export async function POST(request: NextRequest) {
  let payload: AnyRecord
  try {
    payload = (await request.json()) as AnyRecord
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 })
  }
  const model = (payload?.model ?? payload) as AnyRecord
  if (!model || typeof model !== 'object' || !model.firm || !model.readiness) {
    return NextResponse.json({ error: 'A report model with firm and readiness is required.' }, { status: 400 })
  }

  try {
    const bytes = await renderReadinessPdf(model)
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${clean(model.firm?.company_name || 'AI-Native-Ops-Readiness-Plan').replace(/[^a-zA-Z0-9-]+/g, '-')}.pdf"`,
        'Cache-Control': 'no-store',
      },
    })
  } catch (error) {
    console.error('[diagnostics-pdf]', error)
    return NextResponse.json({ error: 'Could not render the report.' }, { status: 500 })
  }
}

async function renderReadinessPdf(model: AnyRecord): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const regular: PDFFont = await doc.embedFont(StandardFonts.Helvetica)
  const bold: PDFFont = await doc.embedFont(StandardFonts.HelveticaBold)

  const firm = model.firm || {}
  const r = model.readiness || {}
  const answers = model.answers || {}
  const dims = r.dimensions || {}
  const firstApp = r.firstApp || { type: 'Internal App', name: 'Internal Agent Workspace', why: 'One place where agents read the Company Brain, produce work and route approvals.' }
  const ladder = r.agentLadder || { level: -1, label: 'Not answered', next: 'Answer the client interface question to place the firm on the agent ladder.' }
  const company = clean(firm.company_name || 'Your firm')
  const weaker = r.weakerHalf === 'both' ? 'balanced' : clean(r.weakerHalf || 'to be confirmed')
  const pct = (n: unknown) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)))
  const dt = clean(String(model.generated_at || '').slice(0, 10))

  // Throughput-specific fields
  const internalOpsScore = r.internalOpsScore ?? pct(r.internalScore)
  const externalLegibilityScore = r.externalLegibilityScore ?? pct(r.externalScore)
  const trappedCapacity = r.trappedPartnerCapacity ?? 'Not answered'
  const trappedCapacityDollars = r.trappedPartnerCapacityDollars ?? 0
  const bottleneck = clean(answers.throughput_bottleneck || 'Not answered')
  const approvalChannel = r.approvalChannel ?? 'Slack'
  const deployment = r.prescribedFirstDeployment || {
    step1: 'Install Permissioned Company Brain connecting your client systems.',
    step2: 'Deploy Agent Job via MCP Server.',
    step3: 'Wire Slack approval gate.',
  }

  const analysis = model.analysis || {}
  const execSummary = clean(analysis.executive_summary || '')
  const rootCause = clean(analysis.root_cause || '')
  const drivers: AnyRecord[] = Array.isArray(analysis.drivers) ? analysis.drivers : []
  const signals: AnyRecord[] = Array.isArray(analysis.signals) ? analysis.signals : []
  const sources: AnyRecord[] = Array.isArray(analysis.sources) ? analysis.sources : []
  const dimKeys = ['documents', 'data', 'decisions', 'delivery', 'client_interface', 'client_access']
  const allDims = dimKeys.map((key) => {
    const d = dims[key] || {}
    return { key, label: clean(d.label || (DIM_META[key] && DIM_META[key].title) || key), score: pct(d.score), gap: pct(d.gap), rating: clean(d.rating || '') }
  })
  const sortedDims = allDims.slice().sort((a, b) => a.score - b.score)
  const weakest = sortedDims[0]
  const strongest = sortedDims[sortedDims.length - 1]
  const textOf = (id: string) => {
    const v = answers[id]
    return clean(Array.isArray(v) ? v.join(', ') : String(v === undefined || v === null || v === '' ? 'Not answered' : v))
  }
  const labelOf = (v: unknown, fallback = 'Not provided') => clean(v === undefined || v === null || String(v).trim() === '' ? fallback : v)

  let page: PDFPage = doc.addPage([W, H])
  let y = H - M
  let pageNumber = 0
  let footer = 'AI Agentship · Throughput Engineering Diagnostic'

  const wrap = (text: string, font: PDFFont, size: number, width: number): string[] => {
    const value = clean(text)
    if (!value) return []
    const words = value.split(/\s+/)
    const lines: string[] = []
    let line = ''
    for (const word of words) {
      const test = line ? `${line} ${word}` : word
      if (font.widthOfTextAtSize(test, size) <= width) {
        line = test
      } else {
        if (line) lines.push(line)
        if (font.widthOfTextAtSize(word, size) <= width) {
          line = word
        } else {
          let chunk = ''
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, size) > width) { lines.push(chunk); chunk = ch } else chunk += ch
          }
          line = chunk
        }
      }
    }
    if (line) lines.push(line)
    return lines
  }

  const drawFooter = () => {
    page.drawLine({ start: { x: M, y: 36 }, end: { x: W - M, y: 36 }, thickness: 0.6, color: LINE })
    page.drawText(clean(footer), { x: M, y: 24, size: 7.5, font: regular, color: MUTED })
    page.drawText(clean(`AI Agentship · aiagentship.com · ${pageNumber + 1}`), { x: W - M - 150, y: 24, size: 7.5, font: regular, color: MUTED, maxWidth: 150 })
  }

  const addPage = (newFooter?: string) => {
    if (pageNumber > 0) drawFooter()
    if (newFooter) footer = newFooter
    page = doc.addPage([W, H])
    pageNumber += 1
    y = H - M
  }

  const ensure = (space: number) => {
    if (y - space < M + 24) addPage()
  }

  const text = (value: unknown, opts: { size?: number; bold?: boolean; color?: typeof INK; x?: number; width?: number; gap?: number; indent?: number; lineHeight?: number } = {}) => {
    const size = opts.size ?? 9.5
    const font = opts.bold ? bold : regular
    const width = opts.width ?? CW - (opts.indent ?? 0)
    const lineHeight = opts.lineHeight ?? 1.38
    const lines = wrap(clean(value), font, size, width)
    for (const line of lines) {
      ensure(size * lineHeight)
      page.drawText(line, { x: M + (opts.x ?? 0) + (opts.indent ?? 0), y: y - size, size, font, color: opts.color ?? INK })
      y -= size * lineHeight
    }
    if (opts.gap) y -= opts.gap
  }

  const rich = (label: string, value: string, opts: { size?: number; color?: typeof INK; gap?: number } = {}) => {
    const size = opts.size ?? 9
    const labelWidth = CW
    const labelLines = wrap(clean(label), bold, size, labelWidth)
    const valueLines = wrap(clean(value), regular, size, labelWidth)
    ensure((labelLines.length + valueLines.length) * size * 1.35 + (opts.gap ?? 4))
    for (const l of labelLines) {
      page.drawText(l, { x: M, y: y - size, size, font: bold, color: GREEN })
      y -= size * 1.35
    }
    for (const l of valueLines) {
      ensure(size * 1.35)
      page.drawText(l, { x: M, y: y - size, size, font: regular, color: opts.color ?? INK })
      y -= size * 1.35
    }
    y -= opts.gap ?? 4
  }

  const heading = (kicker: string, title: string, lead?: string) => {
    text(kicker.toUpperCase(), { size: 8, bold: true, color: GREEN, gap: 4 })
    text(title, { size: 17, bold: true, color: INK, gap: 6, lineHeight: 1.2 })
    if (lead) text(lead, { size: 10, color: MUTED, gap: 12 })
  }

  const divider = () => {
    ensure(12)
    page.drawLine({ start: { x: M, y: y - 4 }, end: { x: W - M, y: y - 4 }, thickness: 0.7, color: LINE })
    y -= 12
  }

  const scoreBox = (x: number, top: number, w: number, h: number, label: string, value: string, opts: { dark?: boolean } = {}) => {
    page.drawRectangle({
      x, y: top - h, width: w, height: h,
      color: opts.dark ? rgb(0.07, 0.31, 0.23) : SOFT,
      borderColor: opts.dark ? rgb(0.3, 0.45, 0.39) : LINE,
      borderWidth: 0.8,
    })
    page.drawText(clean(label).toUpperCase(), { x: x + 10, y: top - 14 - 6, size: 7, font: bold, color: opts.dark ? rgb(0.8, 0.9, 0.85) : MUTED, maxWidth: w - 20 })
    page.drawText(clean(value), { x: x + 10, y: top - h + 16, size: opts.dark ? 17 : 19, font: bold, color: opts.dark ? WHITE : GREEN, maxWidth: w - 20 })
  }

  // ── Cover ──────────────────────────────────────────────────────────────
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: GREEN })
  page.drawText('AI AGENTSHIP // THROUGHPUT ENGINEERING DIAGNOSTIC', { x: 48, y: H - 70, size: 8, font: bold, color: rgb(0.81, 0.89, 0.85) })
  page.drawText('Throughput Readiness', { x: 48, y: H - 122, size: 34, font: bold, color: WHITE })
  page.drawText('Plan', { x: 48, y: H - 162, size: 34, font: bold, color: WHITE })
  page.drawText(company, { x: 48, y: H - 198, size: 15, font: regular, color: rgb(0.9, 0.94, 0.92) })
  page.drawText(clean(`Prepared for ${labelOf(firm.first_name)}${firm.firm_size ? ' · ' + firm.firm_size : ''}${firm.firm_type ? ' · ' + firm.firm_type : ''} · ${dt}`), { x: 48, y: H - 218, size: 8.5, font: regular, color: rgb(0.78, 0.88, 0.83) })

  const coverTop = H - 310
  const boxW = (W - 96 - 24) / 4
  scoreBox(48, coverTop, boxW, 78, 'Internal Ops Score', `${pct(internalOpsScore)}/100`, { dark: true })
  scoreBox(48 + boxW + 8, coverTop, boxW, 78, 'External Legibility', `${pct(externalLegibilityScore)}/100`, { dark: true })
  scoreBox(48 + (boxW + 8) * 2, coverTop, boxW, 78, 'Trapped Capacity/yr', `$${trappedCapacityDollars.toLocaleString()}`, { dark: true })
  scoreBox(48 + (boxW + 8) * 3, coverTop, boxW, 78, 'Weaker Half', weaker, { dark: true })

  const coverBody = 'This plan scores your firm on throughput: where partner capacity is trapped, what work stalls, and which governed Agent Job MCP deployment clears the constraint first. It is built only from your answers.'
  let cy = coverTop - 118
  for (const line of wrap(coverBody, regular, 10.5, W - 96)) { page.drawText(line, { x: 48, y: cy, size: 10.5, font: regular, color: rgb(0.86, 0.93, 0.9) }); cy -= 17 }
  cy -= 8

  // Throughput snapshot strip
  ensure(80)
  page.drawText('THROUGHPUT SNAPSHOT FROM YOUR ANSWERS', { x: 48, y: cy - 8, size: 7, font: bold, color: GREEN })
  const tpBoxW = (W - 96 - 24) / 2
  page.drawRectangle({ x: 48, y: cy - 34, width: tpBoxW, height: 56, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawRectangle({ x: 48 + tpBoxW + 8, y: cy - 34, width: tpBoxW, height: 56, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText('PARTNER REVIEW TIME', { x: 60, y: cy - 20, size: 7, font: bold, color: MUTED })
  page.drawText(bottleneck.length > 40 ? bottleneck.slice(0, 37) + '…' : bottleneck, { x: 60, y: cy - 34, size: 11, font: bold, color: INK, maxWidth: tpBoxW - 20 })
  page.drawText('REVENUE PER PARTNER', { x: 56 + tpBoxW, y: cy - 20, size: 7, font: bold, color: MUTED })
  page.drawText(clean(answers.partner_routing_load || 'Not answered'), { x: 56 + tpBoxW, y: cy - 34, size: 11, font: bold, color: INK, maxWidth: tpBoxW - 20 })
  cy -= 46

  const coverBody2 = 'Inside: the diagnosis, the six readiness dimensions, your agent-interface position, the prescribed Company Brain + Agent Job MCP deployment, and a 30-day plan to first live Agent Job.'
  for (const line of wrap(coverBody2, regular, 10, W - 96)) { page.drawText(line, { x: 48, y: cy, size: 10, font: regular, color: rgb(0.78, 0.88, 0.83) }); cy -= 16 }
  page.drawText('AI Agentship · aiagentship.com', { x: 48, y: 38, size: 8, font: regular, color: rgb(0.75, 0.86, 0.81) })
  page.drawText(`Confidential, prepared for ${company}`, { x: W - 48 - 190, y: 38, size: 8, font: regular, color: rgb(0.75, 0.86, 0.81) })

  // ── Page 2: Diagnosis ─────────────────────────────────────────────────
  addPage('AI Agentship · Throughput Engineering Diagnostic · Diagnosis')
  heading('01 // Diagnosis', 'Where your throughput is capped', execSummary || `${company} scores ${pct(internalOpsScore)}/100 on throughput readiness. Internal Ops is ${pct(internalOpsScore)}/100 and External Legibility is ${pct(externalLegibilityScore)}/100, which makes ${weaker} the weaker half.`)

  ensure(170)
  const cardW = (CW - 16) / 2
  const cardTop = y
  page.drawRectangle({ x: M, y: cardTop - 124, width: cardW, height: 124, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawRectangle({ x: M + cardW + 16, y: cardTop - 124, width: cardW, height: 124, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText(`INTERNAL OPS ${pct(internalOpsScore)}/100`, { x: M + 12, y: cardTop - 22, size: 8, font: bold, color: GREEN })
  let ty = cardTop - 44
  for (const line of wrap('Documents, data, decisions, delivery. How the firm turns incoming work into decisions and delivery through a Company Brain, governed agents and approval gates.', regular, 9, cardW - 24)) { page.drawText(line, { x: M + 12, y: ty, size: 9, font: regular, color: INK }); ty -= 12.5 }
  page.drawText(`${pct(r.internalGap)} gap points across four dimensions`, { x: M + 12, y: cardTop - 108, size: 8, font: regular, color: MUTED })
  page.drawText(`EXTERNAL LEGIBILITY ${pct(externalLegibilityScore)}/100`, { x: M + cardW + 28, y: cardTop - 22, size: 8, font: bold, color: GREEN })
  ty = cardTop - 44
  for (const line of wrap('Client-facing AI-native UI and agent access. How clients and their agents meet the firm: the interface, the agent product, the website and the actions a client agent can call.', regular, 9, cardW - 24)) { page.drawText(line, { x: M + cardW + 28, y: ty, size: 9, font: regular, color: INK }); ty -= 12.5 }
  page.drawText(`Agent interface: ${labelOf(ladder.label)}`, { x: M + cardW + 28, y: cardTop - 108, size: 8, font: regular, color: MUTED })
  y = cardTop - 142

  divider()
  if (rootCause) {
    text('ROOT CAUSE', { size: 8, bold: true, color: GREEN, gap: 4 })
    text(rootCause, { size: 9.4, color: INK, gap: 10 })
  }
  if (drivers.length) {
    text('READINESS DRIVERS', { size: 8, bold: true, color: GREEN, gap: 4 })
    for (const driver of drivers.slice(0, 3)) {
      ensure(30)
      const ev = Array.isArray(driver.evidence) ? driver.evidence.join('; ') : ''
      text(`${labelOf(driver.severity, 'Moderate')}: ${labelOf(driver.driver)}`, { size: 9.2, bold: true, color: INK, gap: 1 })
      if (ev) text(ev, { size: 8.4, color: MUTED, gap: 5 })
    }
    y -= 4
  }
  divider()
  text('THROUGHPUT CONTEXT', { size: 8, bold: true, color: GREEN, gap: 4 })
  rich('Senior partner time in review/rework:', bottleneck, { gap: 3 })
  rich('Partner routing load per week:', clean(answers.partner_routing_load || 'Not answered'), { gap: 3 })
  rich('Top reported constraint:', bottleneck, { gap: 6 })
  text('Throughput Engineering frames value as organizational throughput, revenue capacity per partner, and payroll leverage — not "saving hours on tasks." The first Agent Job should clear the constraint above before adding surface area elsewhere.', { size: 8, color: MUTED, gap: 0 })

  divider()
  text('THE SHORTEST PATH FORWARD', { size: 8, bold: true, color: GREEN, gap: 4 })
  rich('Weakest dimension:', `${weakest.label} (${weakest.score}/100)`, { gap: 3 })
  rich('Strongest dimension:', `${strongest.label} (${strongest.score}/100)`, { gap: 3 })
  rich('Biggest reported gap:', clean(answers.throughput_bottleneck || 'Not answered'), { gap: 3 })
  rich('First AI-Native App:', `${labelOf(firstApp.type)} — ${labelOf(firstApp.name)}. ${labelOf(firstApp.why)}`, { gap: 6 })
  text('Readiness = 100 - weighted gap. Every question is scored on the same rubric; the scores are deterministic from your answers. Narrative and market context are interpretation only; they never recalculate a score. This report is not a guarantee.', { size: 8, color: MUTED, gap: 0 })

  // ── Page 3+: Internal ─────────────────────────────────────────────────
  addPage('AI Agentship · Throughput Engineering Diagnostic · Internal readiness')
  heading(`02 // Internal readiness · ${pct(internalOpsScore)}/100`, 'The systems behind the work', 'Internal readiness covers four dimensions: documents, data, decisions and delivery. Each one is scored from your answers and paired with what good looks like and the first move.')

  const dimBlock = (key: string) => {
    const d = dims[key] || {}
    const meta = DIM_META[key]
    ensure(120)
    const score = pct(d.score)
    page.drawText(meta.title, { x: M, y: y - 12, size: 12, font: bold, color: INK })
    page.drawText(`${score}/100`, { x: W - M - 48, y: y - 12, size: 12, font: bold, color: GREEN })
    y -= 16
    page.drawText(meta.sub, { x: M, y: y - 8, size: 8, font: regular, color: MUTED })
    y -= 16
    page.drawRectangle({ x: M, y: y - 6, width: CW, height: 6, color: rgb(0.93, 0.93, 0.95) })
    if (score > 0) page.drawRectangle({ x: M, y: y - 6, width: (CW * score) / 100, height: 6, color: score >= 75 ? GREEN : score >= 50 ? AMBER : RED })
    y -= 16
    text(`${labelOf(d.rating, 'Not rated')} · gap ${pct(d.gap)}/100`, { size: 8, color: MUTED, gap: 5 })
    for (const id of DIM_IDS[key] || []) {
      rich(`${LABELS[id] || id}:`, textOf(id), { size: 8.6, gap: 2 })
    }
    rich('What good looks like:', meta.good, { size: 8.6, gap: 2 })
    rich('First move:', meta.move, { size: 8.6, gap: 8 })
    divider()
  }
  for (const key of ['documents', 'data', 'decisions', 'delivery']) dimBlock(key)

  // ── Page 4+: External ─────────────────────────────────────────────────
  addPage('AI Agentship · Throughput Engineering Diagnostic · External readiness')
  heading(`03 // External readiness · ${pct(externalLegibilityScore)}/100`, 'The layer your clients and their agents touch', 'External readiness covers the client-facing AI-native UI and agent-native access. It asks how clients meet you today, and how easily their agents can use the firm directly.')
  dimBlock('client_interface')
  dimBlock('client_access')

  ensure(150)
  text('YOUR POSITION ON THE AGENT INTERFACE LADDER', { size: 8, bold: true, color: GREEN, gap: 6 })
  for (const l of LADDER) {
    ensure(24)
    const current = Number(ladder.level) === l.level
    if (current) page.drawRectangle({ x: M - 4, y: y - 18, width: CW + 8, height: 23, color: SOFT })
    page.drawText(`${l.level}. ${l.label}`, { x: M, y: y - 12, size: 9.2, font: bold, color: current ? GREEN : INK })
    page.drawText(l.desc, { x: M + 170, y: y - 12, size: 8.6, font: regular, color: current ? INK : MUTED })
    if (current) page.drawText('You are here', { x: W - M - 58, y: y - 12, size: 8, font: bold, color: GREEN })
    y -= 23
  }
  y -= 6
  rich('Your next step:', labelOf(ladder.next, 'Answer the client interface question to place the firm on the ladder.'), { size: 9, gap: 0 })

  // ── Page 5: Prescribed deployment ─────────────────────────────────────
  addPage('AI Agentship · Throughput Engineering Diagnostic · Prescribed Deployment')
  heading('04 // Prescribed First Deployment', 'Company Brain + Agent Job MCP', 'The prescribed deployment based on your bottleneck, firm truth locations, and approval channel.')

  ensure(120)
  text(deployment.step1, { size: 9.5, color: INK, gap: 4 })
  text(deployment.step2, { size: 9.5, color: INK, gap: 4 })
  text(deployment.step3, { size: 9.5, color: INK, gap: 8 })

  ensure(120)
  text('APPROVAL CHANNEL PREVIEW', { size: 8, bold: true, color: GREEN, gap: 4 })
  text(`Channel: ${approvalChannel}`, { size: 9, color: INK, gap: 2 })
  text('Every external action runs through an Approve · Edit · Reject card in your chosen channel. Your edit feeds back into SKILL.md — the next run is sharper.', { size: 9, color: MUTED, gap: 6 })

  // ── Page 6: stack ─────────────────────────────────────────────────────
  addPage('AI Agentship · Throughput Engineering Diagnostic · The AI-Native operation')
  heading('05 // The AI-Native operation', 'Documents, data, decisions, delivery', 'These are the four building blocks we install. Each one turns a different part of your firm into an operating system that agents can run and people can trust.')
  const pillars: Array<[string, string, string, string]> = [
    ['01 // DOCUMENTS', 'Agentic Document Processing', 'Agentic Document Processing turns PDFs, contracts, statements and forms into structured, cited data. Every extracted field has a source page. Extraction schemas, page-level citations, cross-document tie-outs, an exception queue and verified output synced to your systems.', textOf('document_workflow')],
    ['02 // DATA', 'Company Brain', 'The Company Brain is the shared memory every app reads: seven collections, permissioned, versioned and owned by your firm. Seven collections, permissions, versioning, connectors and an owner for every collection.', textOf('company_brain')],
    ['03 // DECISIONS', 'Decision intelligence', 'Decision intelligence turns live data and documents into verified decisions. Agents draft and rank; a person approves in one click. The Company Harness brings model routing, deterministic verification, approval gates in Slack or Telegram and an audit trail.', textOf('approval_process')],
    ['04 // DELIVERY', 'Agent-led delivery', 'Agent-led delivery turns the approved decision into tracked work with an owner, a deadline and a review gate, on a Harness you own. The Agent Factory gives agent roles an owner, a threshold, the first AI-Native App and a re-score at handoff.', textOf('delivery_model')],
  ]
  for (const [kicker, title, body, answer] of pillars) {
    ensure(110)
    text(kicker, { size: 8, bold: true, color: GREEN, gap: 2 })
    text(title, { size: 12, bold: true, color: INK, gap: 3 })
    text(body, { size: 9, color: INK, gap: 3 })
    rich('Your answer:', answer, { size: 8.6, color: MUTED, gap: 10 })
    divider()
  }
  text('We do not bolt a chatbot onto a messy process. A model needs a decision foundation: documents the agents can read, data they can trust, decisions a person can approve, and delivery work they can carry. That is the order of this plan.', { size: 9, color: MUTED, gap: 0 })

  // ── Page 6: apps + plan ──────────────────────────────────────────────
  addPage('AI Agentship · Throughput Engineering Diagnostic · Your first app and 30-day plan')
  heading('06 // Your first AI-Native App', 'Three app families, one foundation', 'Every AI-Native App serves one user: your team, your clients, or your clients agents. Same Company Brain and Company Harness underneath; the interface and the risk decide the build.')
  ensure(90)
  page.drawText('App family', { x: M, y: y - 10, size: 8, font: bold, color: MUTED })
  page.drawText('User', { x: M + 110, y: y - 10, size: 8, font: bold, color: MUTED })
  page.drawText('What it does', { x: M + 230, y: y - 10, size: 8, font: bold, color: MUTED })
  y -= 16
  const appRows: Array<[string, string, string]> = [
    ['Internal App', 'Your agent team', 'An agent workspace for documents, data, decisions and delivery. Your team collaborates with agents and produces work for the business and clients.'],
    ['External App', 'Your clients, in their tools', 'Client-facing agent interfaces in Slack, Telegram, Discord, email, community or the website, connected to the human UI.'],
    ['Agent App', 'Your clients agents', 'MCP tools, AI Plugins, A2A apps and AI Assistants. Custom builds that run long and unattended, with the Company Brain as the cog.'],
  ]
  for (const [fam, user, desc] of appRows) {
    const descLines = wrap(desc, regular, 8.4, CW - 246)
    const rowH = Math.max(18, descLines.length * 11 + 6)
    ensure(rowH + 4)
    page.drawText(fam, { x: M, y: y - 10, size: 9, font: bold, color: GREEN })
    page.drawText(user, { x: M + 110, y: y - 10, size: 8.4, font: regular, color: INK })
    let ly = y - 10
    for (const l of descLines) { page.drawText(l, { x: M + 230, y: ly, size: 8.4, font: regular, color: MUTED }); ly -= 11 }
    y -= rowH
    page.drawLine({ start: { x: M, y: y }, end: { x: W - M, y: y }, thickness: 0.5, color: LINE })
    y -= 4
  }
  y -= 8
  ensure(90)
  page.drawRectangle({ x: M, y: y - 84, width: CW, height: 84, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText('RECOMMENDED FIRST APP', { x: M + 12, y: y - 18, size: 7.5, font: bold, color: GREEN })
  page.drawText(`${labelOf(firstApp.type)} — ${labelOf(firstApp.name)}`, { x: M + 12, y: y - 34, size: 13, font: bold, color: INK, maxWidth: CW - 24 })
  let fy = y - 46
  for (const line of wrap(labelOf(firstApp.why), regular, 8.6, CW - 24)) { page.drawText(line, { x: M + 12, y: fy, size: 8.6, font: regular, color: INK }); fy -= 11.5 }
  y -= 100
  rich('Why this one first:', `the weaker half of your company is ${weaker}, and your first priority is ${labelOf(r.firstPriority, 'not set')}. The first app should lift the weaker half before adding surface area elsewhere.`, { size: 8.8, gap: 6 })
  const nextApp = firstApp.type === 'Internal App' ? 'External App' : firstApp.type === 'External App' ? 'Agent App' : firstApp.type === 'Agent App' ? 'External App' : 'Internal App'
  rich(`What comes next (${nextApp}):`, `once the first app is live and passing review, expand on the same foundation. An ${nextApp} reuses the Company Brain, approval gates and connectors you already own, so it is faster and cheaper than the first build.`, { size: 8.8, gap: 6 })

  // ── Page 7: 30-day plan ───────────────────────────────────────────────
  addPage('AI Agentship · Throughput Engineering Diagnostic · 30-day plan')
  heading('06 // Your 30-day plan', 'From throughput gap to a running Agent Job', 'Four weeks, one foundation, one Agent Job live. Every week ends in a gate: no gate, no next week.')
  const weeks: Array<[string, string]> = [
    ['Week 1 · Decision foundation', 'Stand up the Company Brain collections, connect the first two systems, write the approval matrix and capture a baseline with five real examples.'],
    [`Week 2 · Build your first app: ${labelOf(firstApp.type)} — ${labelOf(firstApp.name)}`, 'Ship one real workflow on the foundation, with an approval gate on every external action. Run UAT on five examples and record the eval set.'],
    ['Week 3 · Client-facing layer', 'Open the client interface: structured intake, answers and status in the channel your clients already use, with a human approval card before anything external is sent. Publish llms.txt and agents.txt if the website is behind.'],
    ['Week 4 · Agent-native action and re-score', 'Expose one capability as an MCP or WebMCP action (or an AI Assistant), re-run Throughput Engineering Diagnostic, and decide the retainer or the next department.'],
  ]
  for (const [title, body] of weeks) {
    ensure(54)
    page.drawRectangle({ x: M, y: y - 48, width: 3, height: 48, color: GREEN })
    page.drawText(title, { x: M + 12, y: y - 10, size: 10, font: bold, color: INK, maxWidth: CW - 12 })
    let wy = y - 24
    for (const l of wrap(body, regular, 8.8, CW - 16).slice(0, 3)) { page.drawText(l, { x: M + 12, y: wy, size: 8.8, font: regular, color: MUTED }); wy -= 11.5 }
    y -= 58
  }
  const quickWins: string[] = []
  if (pct((dims.documents || {}).score) < 60) quickWins.push('Turn the three most frequent client documents into extraction templates, each field tied to a page citation.')
  if (pct((dims.data || {}).score) < 60) quickWins.push('Create the seven Company Brain collections and put an owner on each before adding another agent.')
  if (pct((dims.decisions || {}).score) < 60) quickWins.push('Write the approval matrix and put every external send, payment and record change behind a human approval card.')
  if (pct((dims.client_interface || {}).score) < 60) quickWins.push('Move one client request flow into a structured intake and answer it in the channel your clients already use.')
  if (pct((dims.client_access || {}).score) < 60) quickWins.push('Publish llms.txt and agents.txt, then expose one high-value action an agent can call.')
  if (!quickWins.length) quickWins.push('Run one live workflow with an agent and a human approval gate; record five real examples as your eval baseline.')
  ensure(70)
  text('QUICK WINS TO START NOW', { size: 8, bold: true, color: GREEN, gap: 4 })
  for (const win of quickWins) text(`- ${win}`, { size: 8.8, gap: 2 })
  y -= 6
  text('GUARDRAILS WE INSTALL FROM DAY ONE', { size: 8, bold: true, color: GREEN, gap: 4 })
  const guardrails = ['Humans approve external sends, payments and record changes; an agent never approves its own action.', 'Every extracted field cites its source page; every automated call leaves an audit trail.', 'Permissions are scoped per agent and per collection; credentials stay in your name.', 'The first automation is measured against five real examples before it expands.']
  for (const g of guardrails) text(`- ${g}`, { size: 8.8, gap: 2 })

  // Market context
  addPage('AI Agentship · Throughput Engineering Diagnostic · Market context')
  heading('07 // Market context', 'What public research adds', 'These signals come from public web research run at the time of your diagnostic. They are context, not scores; every finding cites its source.')
  if (signals.length) {
    for (const signal of signals.slice(0, 5)) {
      ensure(54)
      page.drawText(labelOf(signal.title, 'Public signal'), { x: M, y: y - 10, size: 10, font: bold, color: INK, maxWidth: CW })
      y -= 17
      let sy = y
      for (const l of wrap(labelOf(signal.finding, ''), regular, 8.8, CW).slice(0, 4)) { page.drawText(l, { x: M, y: sy - 9, size: 8.8, font: regular, color: INK }); sy -= 12 }
      y = sy - 2
      const urlLines = wrap(labelOf(signal.url, ''), regular, 7.8, CW)
      for (const l of urlLines.slice(0, 2)) { page.drawText(l, { x: M, y: y - 8, size: 7.8, font: regular, color: GREEN }); y -= 10.5 }
      y -= 10
      page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.5, color: LINE })
      y -= 8
    }
  } else {
    rich('No public research signals were returned for this firm:', 'the report is built from your diagnostic answers only. The narrative interprets your deterministic readiness scores and does not assume external benchmarks.', { size: 9, gap: 10 })
  }
  if (sources.length) {
    text('SOURCES', { size: 8, bold: true, color: GREEN, gap: 4 })
    for (const src of sources.slice(0, 6)) {
      text(`- ${labelOf(src.title, labelOf(src.url))} (${labelOf(src.url)})`, { size: 8, color: MUTED, gap: 1 })
    }
  }
  text('Research is collected to add market context only. If research was unavailable, it is not simulated and nothing is cited. No external statistic overrides a readiness score.', { size: 8, color: MUTED, gap: 0 })

  // Final step
  addPage('AI Agentship · Throughput Engineering Diagnostic · Next step')
  heading('08 // Next step', 'Turn this plan into your first Agent Job', `${company} has a ${pct(internalOpsScore)}/100 throughput readiness score, with ${weaker} as the weaker half. The next step is a 30-minute scoping call to confirm the first Agent Job and the 30-day plan.`)
  ensure(110)
  const bookingUrl = clean(labelOf(model.booking_url, 'https://cal.com/rajivbhusalapp/ai-native-app-scope'))
  const stepCardTop = y
  page.drawRectangle({ x: M, y: stepCardTop - 58, width: CW, height: 58, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText('Book your AI-Native App Scoping Call', { x: M + 12, y: stepCardTop - 19, size: 12, font: bold, color: GREEN })
  page.drawText(bookingUrl, { x: M + 12, y: stepCardTop - 36, size: 9, font: regular, color: INK, maxWidth: CW - 24 })
  page.drawText('You leave with the first app scoped, the 30-day plan agreed and the next app chosen.', { x: M + 12, y: stepCardTop - 50, size: 8.4, font: regular, color: MUTED })
  const buttonX = M + 12
  const buttonW = 268
  const buttonH = 30
  const buttonY = stepCardTop - 58 - 14 - buttonH
  page.drawRectangle({ x: buttonX, y: buttonY, width: buttonW, height: buttonH, color: GREEN })
  page.drawText('Book your AI-Native App Scoping Call', { x: buttonX + 14, y: buttonY + 10.5, size: 10.5, font: bold, color: WHITE })
  const linkAnnotation = doc.context.obj({
    Type: 'Annot',
    Subtype: 'Link',
    Rect: [buttonX, buttonY, buttonX + buttonW, buttonY + buttonH],
    Border: [0, 0, 0],
    A: { Type: 'Action', S: 'URI', URI: PDFString.of(bookingUrl) },
  })
  page.node.addAnnot(doc.context.register(linkAnnotation))
  y = buttonY - 18
  rich('What you own:', 'the Company Brain, the Company Harness configuration, the app code, the SKILL.md playbooks and the infrastructure live in your accounts. The managed runtime and the Partnership are optional.', { size: 9, gap: 6 })
  rich('About this report:', 'this is a planning document built from your diagnostic answers, with public research used only as cited market context. It is not a guarantee of outcomes. Scores use one rubric applied to every answer and never change because of the narrative or research; no external benchmarks, financial estimates or expected savings are assumed.', { size: 9, gap: 0 })

  drawFooter()

  doc.setTitle('Throughput Readiness Plan')
  doc.setAuthor('AI Agentship')
  doc.setSubject(`Throughput Engineering Diagnostic for ${company}`)
  doc.setCreator('AI Agentship')
  return doc.save()
}