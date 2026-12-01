import { NextRequest, NextResponse } from 'next/server'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'
import { pushLeadToAttio } from '@/lib/attio'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const websiteUrl = String(body.website_url ?? '').trim().slice(0, 300)
  const vertical = String(body.vertical ?? '').trim().slice(0, 120)
  const monthlyPages = String(body.monthly_pages ?? '').trim().slice(0, 60)
  const currentStack = Array.isArray(body.current_stack) ? body.current_stack.map((x) => String(x).slice(0, 60)).slice(0, 12) : []
  const bottleneck = String(body.biggest_bottleneck ?? '').trim().slice(0, 120)
  const workEmail = String(body.work_email ?? '').trim().slice(0, 320)
  const samplePdfUrl = String(body.sample_pdf_url ?? '').trim().slice(0, 500)
  const samplePdfName = String(body.sample_pdf_name ?? '').trim().slice(0, 200)
  const sourcePage = String(body.source_page ?? '').trim().slice(0, 200)

  if (!websiteUrl) return NextResponse.json({ error: 'Website URL is required.' }, { status: 400 })
  if (!vertical) return NextResponse.json({ error: 'Vertical is required.' }, { status: 400 })
  if (!monthlyPages) return NextResponse.json({ error: 'Monthly document volume is required.' }, { status: 400 })
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(workEmail)) return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })

  const domain = (() => {
    try { return new URL(/^https?:\/\//i.test(websiteUrl) ? websiteUrl : `https://${websiteUrl}`).hostname.replace(/^www\./, '') } catch { return '' }
  })()

  const payload = {
    website_url: websiteUrl,
    vertical,
    monthly_pages: monthlyPages,
    current_stack: currentStack,
    biggest_bottleneck: bottleneck,
    work_email: workEmail,
    sample_pdf_url: samplePdfUrl || null,
    sample_pdf_name: samplePdfName || null,
    source_page: sourcePage,
    timestamp: new Date().toISOString(),
  }

  // Forward to n8n webhook (best effort).
  const webhook = process.env.N8N_QUOTE_WEBHOOK_URL
  if (webhook) {
    try {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      })
    } catch (e) {
      console.warn('[quote-audit] n8n webhook failed:', e instanceof Error ? e.message : e)
    }
  } else {
    console.warn('[quote-audit] N8N_QUOTE_WEBHOOK_URL not set; payload logged:', JSON.stringify(payload))
  }

  // Capture lead in Plunk.
  const tracked = await trackPlunkEvent({
    email: workEmail,
    event: 'quote_audit_submitted',
    data: { websiteUrl, vertical, monthlyPages, bottleneck, source: 'quote-audit' },
  })
  if (!tracked.ok) console.warn('[plunk] quote-audit track failed:', tracked.error)

  // Push to Attio CRM (best effort).
  if (domain) {
    pushLeadToAttio({ domain, email: workEmail, companyName: domain }).catch((e) =>
      console.warn('[attio] quote-audit push failed:', e instanceof Error ? e.message : e),
    )
  }

  // Send confirmation email.
  const from = process.env.PLUNK_FROM_EMAIL
  const name = process.env.PLUNK_FROM_NAME
  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;color:#18181b;">
    <h1 style="font-size:22px;margin:0 0 8px 0;">Your custom document pipeline blueprint is in progress.</h1>
    <p style="font-size:15px;color:#3f3f46;line-height:1.6;margin:0 0 16px 0;">
      Thanks for running the ADP Workflow Blueprint audit on <strong>${websiteUrl}</strong>. Our harness is now mapping
      your document bottleneck, calculating your monthly compute running cost, and routing your fixed-price PDF quote
      through human review before delivery to <strong>${workEmail}</strong>.
    </p>
    <p style="font-size:13.5px;color:#525b5b;line-height:1.6;margin:0;">
      Want to skip the wait? Book a 15-min scoping call at
      <a href="https://calendly.com/chat-aiagentship/30min">calendly.com/chat-aiagentship/30min</a>.
    </p>
  </div>`
  try {
    await sendPlunkEmail({
      to: workEmail,
      subject: `Your ADP workflow blueprint & infrastructure quote: ${websiteUrl}`,
      body: html,
      ...(from ? { from: name ? { name, email: from } : from } : {}),
    })
  } catch { /* best effort */ }

  console.warn('[quote-audit]', JSON.stringify({ websiteUrl, vertical, monthlyPages, workEmail, domain }))
  return NextResponse.json({ ok: true })
}
