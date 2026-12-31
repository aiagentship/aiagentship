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

type AnyRecord = Record<string, any>

const clean = (value: unknown): string => String(value === undefined || value === null ? '' : value)
  .replace(/[\u2018\u2019]/g, "'")
  .replace(/[\u201c\u201d]/g, '"')
  .replace(/[\u2013\u2014]/g, '-')
  .replace(/\u2026/g, '...')
  .replace(/\u00a0/g, ' ')
  .replace(/[^\x00-\xFF]/g, '')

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
    const bytes = await renderBlueprintPdf(model)
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${clean(model.firm?.company_name || 'Service-as-Software-Blueprint').replace(/[^a-zA-Z0-9-]+/g, '-')}.pdf"`,
        'Cache-Control': 'no-store',
      },
    })
  } catch (error) {
    console.error('[diagnostics-pdf]', error)
    return NextResponse.json({ error: 'Could not render the report.' }, { status: 500 })
  }
}

async function renderBlueprintPdf(model: AnyRecord): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const regular: PDFFont = await doc.embedFont(StandardFonts.Helvetica)
  const bold: PDFFont = await doc.embedFont(StandardFonts.HelveticaBold)

  const firm = model.firm || {}
  const r = model.readiness || {}
  const answers = model.answers || {}
  const firstApp = r.firstApp || { type: 'Service App', name: 'Contract Review Service App', why: 'Package your expertise as callable service software.', mcpTools: [] }
  const deployment = r.presetDeployment || r.prescribedFirstDeployment || { step1: '', step2: '', step3: '' }
  const monetization = clean(r.monetizationModel || 'Workspace subscription or metered calls')
  const studioTrack = clean(r.studioTrack || 'Track 1: Service App')
  const capacityLabel = clean(r.trappedPartnerCapacity || '')
  const capacityUsd = Number(r.trappedPartnerCapacityDollars) || 0
  const packaging = Math.max(0, Math.min(100, Math.round(Number(r.internalOpsScore ?? r.internalScore) || 0)))
  const clientAi = Math.max(0, Math.min(100, Math.round(Number(r.externalLegibilityScore ?? r.externalScore) || 0)))
  const channel = clean(r.approvalChannel || answers.approval_channel || 'Slack')
  const signoff = clean(answers.partner_signoff_required || '')
  const repeatable = clean(answers.repeatable_deliverable || '')
  const unbilled = clean(answers.unbilled_quick_questions || '')
  const stalled = clean(answers.missing_docs_days || '')
  const clientsAi = clean(answers.clients_use_ai || '')
  const whoBuys = clean(answers.who_buys || '')
  const firmType = clean(firm.firm_type || '')
  const firmSize = clean(firm.firm_size || '')
  const company = clean(firm.company_name || 'Your firm')
  const firstName = clean(firm.first_name || 'there')
  const dt = clean(String(model.generated_at || '').slice(0, 10))
  const bookingUrl = clean(model.booking_url || 'https://cal.com/rajivbhusalapp/ai-native-app-scope')

  let page: PDFPage = doc.addPage([W, H])
  let y = H - M
  let pageNumber = 0
  let footer = 'AI Agentship · Service-as-Software Blueprint'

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

  const text = (value: unknown, opts: { size?: number; bold?: boolean; color?: typeof INK; gap?: number; indent?: number; lineHeight?: number } = {}) => {
    const size = opts.size ?? 9.5
    const font = opts.bold ? bold : regular
    const lineHeight = opts.lineHeight ?? 1.38
    const lines = wrap(String(value ?? ''), font, size, CW - (opts.indent ?? 0))
    for (const line of lines) {
      ensure(size * lineHeight)
      page.drawText(line, { x: M + (opts.indent ?? 0), y: y - size, size, font, color: opts.color ?? INK })
      y -= size * lineHeight
    }
    if (opts.gap) y -= opts.gap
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

  const labelValue = (label: string, value: string, opts: { gap?: number } = {}) => {
    text(label, { size: 8, bold: true, color: GREEN, gap: 1 })
    text(value || 'Not answered', { size: 9.4, color: INK, gap: opts.gap ?? 6 })
  }

  const scoreBox = (x: number, top: number, w: number, h: number, label: string, value: string) => {
    page.drawRectangle({ x, y: top - h, width: w, height: h, color: rgb(0.07, 0.31, 0.23), borderColor: rgb(0.3, 0.45, 0.39), borderWidth: 0.8 })
    page.drawText(clean(label).toUpperCase(), { x: x + 10, y: top - 20, size: 7, font: bold, color: rgb(0.8, 0.9, 0.85), maxWidth: w - 20 })
    page.drawText(clean(value), { x: x + 10, y: top - h + 16, size: 16, font: bold, color: WHITE, maxWidth: w - 20 })
  }

  // ── Cover ──────────────────────────────────────────────────────────────
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: GREEN })
  page.drawText('AI AGENTSHIP // FORWARD-DEPLOYED AI APPLICATION DEVELOPMENT STUDIO', { x: 48, y: H - 70, size: 8, font: bold, color: rgb(0.81, 0.89, 0.85) })
  page.drawText('Service-as-Software', { x: 48, y: H - 122, size: 31, font: bold, color: WHITE })
  page.drawText('Blueprint', { x: 48, y: H - 160, size: 31, font: bold, color: WHITE })
  page.drawText(company, { x: 48, y: H - 198, size: 15, font: regular, color: rgb(0.9, 0.94, 0.92) })
  page.drawText(clean(`Prepared for ${firstName}${firmSize ? ' | ' + firmSize : ''}${firmType ? ' | ' + firmType : ''} | ${dt}`), { x: 48, y: H - 218, size: 8.5, font: regular, color: rgb(0.78, 0.88, 0.83) })

  const coverTop = H - 310
  const boxW = (W - 96 - 24) / 4
  scoreBox(48, coverTop, boxW, 78, 'Packaging readiness', `${packaging}/100`)
  scoreBox(48 + boxW + 8, coverTop, boxW, 78, 'Client AI adoption', `${clientAi}/100`)
  scoreBox(48 + (boxW + 8) * 2, coverTop, boxW, 78, 'Recurring capacity/yr', `$${capacityUsd.toLocaleString()}`)
  scoreBox(48 + (boxW + 8) * 3, coverTop, boxW, 78, 'Studio track', studioTrack.startsWith('Track 2') ? 'Track 2' : 'Track 1')

  let cy = coverTop - 118
  const coverBody = 'This blueprint turns your expertise into software: a headless Service App your clients\' AI agents subscribe to and call. It names the practice area to launch first, how to monetize it, and which studio track fits.'
  for (const line of wrap(coverBody, regular, 10.5, W - 96)) { page.drawText(line, { x: 48, y: cy, size: 10.5, font: regular, color: rgb(0.86, 0.93, 0.9) }); cy -= 17 }
  cy -= 10

  page.drawText('YOUR ANSWERS AT A GLANCE', { x: 48, y: cy - 8, size: 7, font: bold, color: rgb(0.8, 0.9, 0.85) })
  cy -= 20
  const tpBoxW = (W - 96 - 24) / 2
  page.drawRectangle({ x: 48, y: cy - 44, width: tpBoxW, height: 44, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawRectangle({ x: 48 + tpBoxW + 8, y: cy - 44, width: tpBoxW, height: 44, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText('REPEATABLE DELIVERABLE', { x: 60, y: cy - 14, size: 7, font: bold, color: MUTED })
  page.drawText(repeatable.length > 42 ? repeatable.slice(0, 39) + '...' : repeatable, { x: 60, y: cy - 32, size: 10, font: bold, color: INK, maxWidth: tpBoxW - 20 })
  page.drawText('RECOMMENDED MONETIZATION', { x: 56 + tpBoxW, y: cy - 14, size: 7, font: bold, color: MUTED })
  page.drawText(monetization.length > 42 ? monetization.slice(0, 39) + '...' : monetization, { x: 56 + tpBoxW, y: cy - 32, size: 10, font: bold, color: INK, maxWidth: tpBoxW - 20 })
  cy -= 60

  const coverBody2 = 'Inside: the thesis, your prescription (Service App, monetization, studio track), the first deployment, the two studio tracks, and a 30-day launch plan.'
  for (const line of wrap(coverBody2, regular, 10, W - 96)) { page.drawText(line, { x: 48, y: cy, size: 10, font: regular, color: rgb(0.78, 0.88, 0.83) }); cy -= 16 }
  page.drawText('AI Agentship · aiagentship.com', { x: 48, y: 38, size: 8, font: regular, color: rgb(0.75, 0.86, 0.81) })
  page.drawText(`Confidential, prepared for ${company}`, { x: W - 48 - 190, y: 38, size: 8, font: regular, color: rgb(0.75, 0.86, 0.81) })

  // ── 01 Thesis ─────────────────────────────────────────────────────────
  addPage('AI Agentship · Service-as-Software Blueprint · Thesis')
  heading('01 // The thesis', 'From billable hours to agent subscriptions', 'The unit of professional services is changing: clients no longer only buy human time, they send AI agents to do first-pass work. Firms that package their expertise as callable software become the subscription those agents pay for.')
  text('Every client question, review and quick clarification currently runs through a partner or senior associate. Revenue scales with headcount, partner time caps the firm, and most of your best answers are never billed at all.', { size: 9.6, gap: 6 })
  text('Service-as-Software changes the unit: your proprietary rules and precedents become a Service App - MCP service software with named tools - that your clients\' AI agents subscribe to and call. Partners move from answering every question to approving what leaves the firm. The firm earns recurring revenue per call and per workspace, not per hour.', { size: 9.6, gap: 10 })
  divider()
  text('WHAT CHANGES FOR YOUR FIRM', { size: 8, bold: true, color: GREEN, gap: 4 })
  const shifts: Array<[string, string]> = [
    ['Unit of sale', 'Billable hour -> metered agent call + workspace subscription'],
    ['Partner role', 'Router of every question -> approver of what leaves the firm'],
    ['Knowledge', 'In people\'s heads -> versioned Company Brain rules your agents read'],
    ['Scaling', 'Linear headcount -> recurring software revenue'],
  ]
  for (const [k, v] of shifts) {
    ensure(20)
    page.drawText(k, { x: M, y: y - 10, size: 9, font: bold, color: INK })
    page.drawText(v, { x: M + 150, y: y - 10, size: 9, font: regular, color: MUTED })
    y -= 18
  }
  y -= 6
  labelValue('Your repeatable deliverable:', repeatable)
  labelValue('Your clients\' AI posture:', clientsAi)

  // ── 02 Prescription ──────────────────────────────────────────────────
  addPage('AI Agentship · Service-as-Software Blueprint · Prescription')
  heading('02 // Your prescription', 'Three decisions that start your subscription', 'Everything below is derived from your answers. Each card is one decision: what to sell, how to charge, and how to build it.')

  const prescription = (n: string, label: string, value: string, detail: string) => {
    ensure(96)
    page.drawRectangle({ x: M, y: y - 92, width: CW, height: 92, color: WHITE, borderColor: LINE, borderWidth: 0.8 })
    page.drawRectangle({ x: M, y: y - 92, width: 4, height: 92, color: GREEN })
    page.drawText(`${n} // ${label.toUpperCase()}`, { x: M + 16, y: y - 18, size: 7.5, font: bold, color: MUTED })
    page.drawText(clean(value), { x: M + 16, y: y - 36, size: 13, font: bold, color: GREEN, maxWidth: CW - 32 })
    let ly = y - 52
    for (const line of wrap(detail, regular, 8.6, CW - 36).slice(0, 3)) {
      page.drawText(line, { x: M + 16, y: ly, size: 8.6, font: regular, color: INK })
      ly -= 11.5
    }
    y -= 104
  }

  prescription('1', 'Top Service App candidate', firstApp.name, firstApp.why + (Array.isArray(firstApp.mcpTools) && firstApp.mcpTools.length ? ' MCP tools: ' + firstApp.mcpTools.join(', ') + '.' : ''))
  prescription('2', 'Recommended pricing model', monetization, 'Whop is the storefront and access rail (subscription, license key, prepaid credits). Stripe is the billing engine for postpaid metered calls.')
  prescription('3', 'Recommended studio track', studioTrack, studioTrack.startsWith('Track 2')
    ? 'Your risk gate and client adoption justify the full product: internal workspace, external interfaces and agent-native apps on one foundation.'
    : 'Start with one Service App in the 21-day sprint: fastest path to a live subscription, then expand on the same foundation.')

  // Ways to price a Service App
  const pricingOptions: AnyRecord[] = Array.isArray(r.pricingOptions) ? r.pricingOptions : []
  if (pricingOptions.length) {
    ensure(40)
    text('WAYS TO PRICE YOUR SERVICE APP', { size: 8, bold: true, color: GREEN, gap: 4 })
    for (const option of pricingOptions) {
      ensure(22)
      const mark = option.recommended ? '[recommended] ' : '- '
      page.drawText(clean(mark + String(option.name || '') + ' (' + String(option.rails || '') + ')'), { x: M, y: y - 9, size: 9, font: bold, color: option.recommended ? GREEN : INK })
      y -= 12
      text(String(option.when || ''), { size: 8.4, color: MUTED, indent: 12, gap: 2 })
    }
    y -= 4
  }

  ensure(70)
  page.drawRectangle({ x: M, y: y - 58, width: CW, height: 58, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText('ESTIMATED RECURRING REVENUE CAPACITY', { x: M + 12, y: y - 16, size: 7.5, font: bold, color: MUTED })
  page.drawText(`$${capacityUsd.toLocaleString()}/yr`, { x: M + 12, y: y - 38, size: 18, font: bold, color: GREEN })
  page.drawText(clean(`Unbilled question frequency: ${unbilled || 'not answered'} | Sign-off requirement: ${signoff || 'not answered'}`), { x: M + 12, y: y - 51, size: 8, font: regular, color: INK })
  y -= 70

  // ── 03 First deployment ──────────────────────────────────────────────
  addPage('AI Agentship · Service-as-Software Blueprint · First deployment')
  heading('03 // Prescribed first deployment', 'One Company Brain + one Service App MCP', 'The wedge: one brain, one app, one approval gate. Ship this before anything else.')

  const step = (num: string, title: string, body: string) => {
    ensure(46)
    page.drawRectangle({ x: M, y: y - 20, width: 18, height: 18, color: GREEN })
    page.drawText(num, { x: M + 6, y: y - 15, size: 9, font: bold, color: WHITE })
    page.drawText(title, { x: M + 28, y: y - 15, size: 10.5, font: bold, color: INK })
    y -= 24
    text(body, { size: 9.2, color: INK, indent: 28, gap: 8 })
  }
  step('1', 'Install Permissioned Company Brain', deployment.step1)
  step('2', 'Deploy Service App via MCP Server', deployment.step2)
  step('3', 'Wire Approval Gate', deployment.step3)

  ensure(90)
  page.drawRectangle({ x: M, y: y - 64, width: CW, height: 64, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText('HUMAN-IN-THE-LOOP BY DEFAULT', { x: M + 12, y: y - 16, size: 7.5, font: bold, color: MUTED })
  page.drawText(`Every release pauses in ${channel}.`, { x: M + 12, y: y - 34, size: 13, font: bold, color: GREEN })
  page.drawText(clean(`Approve, Edit or Reject. ${signoff ? 'Sign-off required for: ' + signoff + '. ' : ''}Your edit feeds back into SKILL.md, so the next call is sharper.`), { x: M + 12, y: y - 50, size: 8.6, font: regular, color: INK })
  y -= 78

  ensure(150)
  text('APPROVAL CARD PREVIEW', { size: 8, bold: true, color: GREEN, gap: 4 })
  const cardLines = [
    `AI Agentship - Approve / Edit / Reject (${channel})`,
    '',
    '+-----------------------------------------------------------+',
    '|  Service App - Action Required                            |',
    '|  ---------------------------------------------------------|',
    '|  Client agent requested: Contract review, 12 pages        |',
    '|  Draft ready: 7 redlines, 3 precedent citations           |',
    '|  Fee: metered call (1 credit)                              |',
    '|                                                           |',
    '|  [ Approve & release ]  [ Edit redlines ]  [ Reject ]     |',
    '|                                                           |',
    '|  Your edit feeds SKILL.md -> next call sharper            |',
    '+-----------------------------------------------------------+',
  ]
  for (const line of cardLines) {
    ensure(10)
    page.drawText(clean(line), { x: M, y: y - 8, size: 7.4, font: regular, color: INK })
    y -= 10
  }

  // ── 04 Tracks ────────────────────────────────────────────────────────
  addPage('AI Agentship · Service-as-Software Blueprint · Studio tracks')
  heading('04 // Two studio tracks', 'Start with the subscription or build the whole product', 'Same studio, same rules engine, different scope.')
  const track = (label: string, title: string, body: string, points: string[], recommended: boolean) => {
    ensure(150)
    page.drawRectangle({ x: M, y: y - 146, width: CW, height: 146, color: WHITE, borderColor: recommended ? GREEN : LINE, borderWidth: recommended ? 2 : 0.8 })
    if (recommended) page.drawRectangle({ x: M, y: y - 20, width: CW, height: 20, color: GREEN })
    page.drawText(label.toUpperCase(), { x: M + 14, y: y - 14, size: 7.5, font: bold, color: recommended ? WHITE : MUTED })
    page.drawText(title, { x: M + 14, y: y - 38, size: 12.5, font: bold, color: INK })
    let ly = y - 52
    for (const line of wrap(body, regular, 8.6, CW - 28).slice(0, 2)) { page.drawText(line, { x: M + 14, y: ly, size: 8.6, font: regular, color: INK }); ly -= 11.5 }
    ly -= 4
    for (const p of points) { page.drawText(clean('- ' + p), { x: M + 14, y: ly, size: 8.4, font: regular, color: MUTED }); ly -= 10.5 }
    y -= 158
  }
  const isTrack2 = studioTrack.startsWith('Track 2')
  track('Track 1', 'Service Apps for AI Agents', 'One practice area as callable service software: your clients\' agents subscribe, call, and pay. Fast to launch.', ['MCP service endpoints with named tools', 'Subscription or metered-call monetization', 'Partner sign-off gates in Slack, Teams or Telegram', 'Weeks, not quarters, to first live subscription'], !isTrack2)
  track('Track 2', 'Full AI-Native Apps', 'The complete product: internal workspace, client interfaces and agent-native apps on one foundation.', ['Internal agent workspace for your team', 'Client-facing interfaces and Agent Apps', 'Company Brain + domain-specific Company Harness', 'Full lifecycle from architecture to retainer'], isTrack2)

  // ── 05 Launch plan ───────────────────────────────────────────────────
  addPage('AI Agentship · Service-as-Software Blueprint · 30-day launch plan')
  heading('05 // Your 30-day launch plan', 'From repeatable deliverable to live subscription', 'Four weeks, one Service App live. Every week ends in a gate: no gate, no next week.')
  const weeks: Array<[string, string]> = [
    ['Week 1 · Rules extraction', `Codify the rules behind ${repeatable || 'your first deliverable'}: inputs, exceptions, edge cases, house style. Build the golden eval set with five real examples.`],
    ['Week 2 · Company Brain + MCP app', `Connect your document and communication systems with zero migration. Ship ${firstApp.name} with its first tools and a partner approval gate.`],
    ['Week 3 · First client agent + pricing', `Wire ${channel} Approve / Edit / Reject cards. Set the meter: price per call and the workspace tier that includes partner sign-off. Onboard one client agent.`],
    ['Week 4 · Measure and expand', 'Track calls, approvals, edits and recurring revenue. Add the next tool or the next practice area only when the first passes review.'],
  ]
  for (const [title, body] of weeks) {
    ensure(54)
    page.drawRectangle({ x: M, y: y - 48, width: 3, height: 48, color: GREEN })
    page.drawText(title, { x: M + 12, y: y - 10, size: 10, font: bold, color: INK, maxWidth: CW - 12 })
    let wy = y - 24
    for (const l of wrap(body, regular, 8.8, CW - 16).slice(0, 3)) { page.drawText(l, { x: M + 12, y: wy, size: 8.8, font: regular, color: MUTED }); wy -= 11.5 }
    y -= 58
  }
  ensure(70)
  text('GUARDRAILS FROM DAY ONE', { size: 8, bold: true, color: GREEN, gap: 4 })
  for (const g of [
    'A partner approves every release; an agent never approves its own action.',
    'Answers are scoped to approved precedents in your Company Brain, with an audit trail per call.',
    'Every extracted field cites its source page.',
    'The first Service App is measured against five real examples before it expands.',
  ]) text(`- ${g}`, { size: 8.8, gap: 2 })

  // ── 06 Next step ────────────────────────────────────────────────────
  addPage('AI Agentship · Service-as-Software Blueprint · Next step')
  heading('06 // Next step', 'Turn this blueprint into your first live Service App', `${company} is positioned for ${studioTrack.startsWith('Track 2') ? 'the full AI-Native App' : 'a first Service App'}, with an estimated $${capacityUsd.toLocaleString()}/yr in recurring revenue capacity. Book a 30-minute scoping call to confirm the first app and the launch plan.`)

  ensure(110)
  const cardTop = y
  page.drawRectangle({ x: M, y: cardTop - 58, width: CW, height: 58, color: SOFT, borderColor: LINE, borderWidth: 0.8 })
  page.drawText('Book your scoping call', { x: M + 12, y: cardTop - 19, size: 12, font: bold, color: GREEN })
  page.drawText('30 minutes with a Forward-Deployed Architect.', { x: M + 12, y: cardTop - 35, size: 9, font: regular, color: INK, maxWidth: CW - 24 })
  page.drawText('You leave with the first Service App scoped and the 30-day plan agreed.', { x: M + 12, y: cardTop - 49, size: 8.4, font: regular, color: MUTED })
  const buttonX = M + 12
  const buttonW = 220
  const buttonH = 30
  const buttonY = cardTop - 58 - 14 - buttonH
  page.drawRectangle({ x: buttonX, y: buttonY, width: buttonW, height: buttonH, color: GREEN })
  page.drawText('Book a scoping call', { x: buttonX + 14, y: buttonY + 10.5, size: 10.5, font: bold, color: WHITE })
  const linkAnnotation = doc.context.obj({
    Type: 'Annot',
    Subtype: 'Link',
    Rect: [buttonX, buttonY, buttonX + buttonW, buttonY + buttonH],
    Border: [0, 0, 0],
    A: { Type: 'Action', S: 'URI', URI: PDFString.of(bookingUrl) },
  })
  page.node.addAnnot(doc.context.register(linkAnnotation))
  y = buttonY - 18
  labelValue('What you own:', 'The Company Brain, the Service App code, the SKILL.md playbooks and the infrastructure live in your accounts.', { gap: 6 })
  labelValue('About this report:', 'A planning document built from your diagnostic answers. Scores are deterministic from your answers; this is not a guarantee of outcomes.', { gap: 0 })

  drawFooter()

  doc.setTitle('Service-as-Software Blueprint')
  doc.setAuthor('AI Agentship')
  doc.setSubject(`Service-as-Software Blueprint for ${company}`)
  doc.setCreator('AI Agentship')
  return doc.save()
}