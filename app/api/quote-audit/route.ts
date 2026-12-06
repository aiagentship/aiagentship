import { NextRequest, NextResponse } from 'next/server'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'
import { pushLeadToAttio } from '@/lib/attio'
import { INDUSTRIES } from '@/lib/industries'
import { BUILD_PRICE, BUILD_TIER_LABEL, DELIVERY_DAYS } from '@/lib/offer'
import {
  calculateQuote,
  QUOTE_AVG_PAGES_PER_DOC,
  QUOTE_DEPLOYMENT_MODES,
  QUOTE_MONTHLY_DOCS,
  QUOTE_TEAM_SIZE_REVIEWING,
  type AvgPagesPerDoc,
  type DeploymentMode,
  type TeamSizeReviewing,
} from '@/lib/quoteCalculator'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const websiteUrl = String(body.website_url ?? '').trim().slice(0, 300)
  const vertical = String(body.vertical ?? '').trim().slice(0, 120)
  const monthlyDocs = String(body.monthly_docs ?? body.monthly_pages ?? '').trim().slice(0, 60)
  const currentStack = Array.isArray(body.current_stack) ? body.current_stack.map((x) => String(x).slice(0, 60)).slice(0, 12) : []
  const bottleneck = String(body.biggest_bottleneck ?? '').trim().slice(0, 120)
  const documentTypes = Array.isArray(body.document_types) ? body.document_types.map((x) => String(x).slice(0, 60)).slice(0, 12) : []
  const avgPagesPerDoc = String(body.avg_pages_per_doc ?? '').trim().slice(0, 40)
  const teamSizeReviewing = String(body.team_size_reviewing ?? '').trim().slice(0, 40)
  const organizationStage = String(body.organization_stage ?? '').trim().slice(0, 60)
  const deploymentMode = String(body.deployment_mode ?? '').trim().slice(0, 80)
  const workEmail = String(body.work_email ?? '').trim().slice(0, 320)
  const samplePdfUrl = String(body.sample_pdf_url ?? '').trim().slice(0, 500)
  const samplePdfName = String(body.sample_pdf_name ?? '').trim().slice(0, 200)
  const sourcePage = String(body.source_page ?? '').trim().slice(0, 200)

  if (!websiteUrl) return NextResponse.json({ error: 'Website URL is required.' }, { status: 400 })
  if (!vertical) return NextResponse.json({ error: 'Vertical is required.' }, { status: 400 })
  if (!monthlyDocs) return NextResponse.json({ error: 'Monthly document count is required.' }, { status: 400 })
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(workEmail)) return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })

  const domain = (() => {
    try { return new URL(/^https?:\/\//i.test(websiteUrl) ? websiteUrl : `https://${websiteUrl}`).hostname.replace(/^www\./, '') } catch { return '' }
  })()

  const quote = calculateQuote({
    vertical,
    document_types: documentTypes,
    monthly_docs: monthlyDocs || QUOTE_MONTHLY_DOCS[1],
    avg_pages_per_doc: (avgPagesPerDoc || QUOTE_AVG_PAGES_PER_DOC[1]) as AvgPagesPerDoc,
    team_size_reviewing: (teamSizeReviewing || QUOTE_TEAM_SIZE_REVIEWING[1]) as TeamSizeReviewing,
    deployment_mode: (deploymentMode || QUOTE_DEPLOYMENT_MODES[0]) as DeploymentMode,
    current_stack: currentStack,
  })

  const payload = {
    website_url: websiteUrl,
    vertical,
    monthly_docs: monthlyDocs,
    current_stack: currentStack,
    biggest_bottleneck: bottleneck,
    document_types: documentTypes,
    avg_pages_per_doc: avgPagesPerDoc || null,
    team_size_reviewing: teamSizeReviewing || null,
    organization_stage: organizationStage || null,
    deployment_mode: deploymentMode || null,
    ...quote,
    build_price: BUILD_PRICE,
    build_tier_label: BUILD_TIER_LABEL,
    delivery_days: DELIVERY_DAYS,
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
    data: { websiteUrl, vertical, monthlyDocs, bottleneck, source: 'quote-audit' },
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
  const safeDomain = (domain || websiteUrl).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const verticalLabel = INDUSTRIES.find((v) => v.slug === vertical)?.name ?? vertical
  const unsubUrl = `https://www.aiagentship.com/unsubscribe?email=${encodeURIComponent(workEmail)}`
  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;color:#18181b;">
    <h1 style="font-size:22px;margin:0 0 8px 0;">We’re building your custom ADP Architecture &amp; Cost Breakdown (${safeDomain})</h1>
    <p style="font-size:15px;color:#3f3f46;line-height:1.6;margin:0 0 16px 0;">
      Thanks for submitting the ADP Workflow Blueprint request. We’ve received your inputs. Our agent harness is now
      reading your public pages, calculating your itemized Cloud Infrastructure and AI Model Compute costs, and compiling
      your PDF blueprint. It will arrive within 2 to 3 minutes.
    </p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:16px 0;width:100%;background:#fafafa;border:1px solid #e4e4e7;border-radius:8px;">
      <tr><td style="padding:12px 16px;font-size:13.5px;color:#3f3f46;"><strong>Vertical:</strong> ${verticalLabel}</td></tr>
      <tr><td style="padding:12px 16px;font-size:13.5px;color:#3f3f46;border-top:1px solid #e4e4e7;"><strong>Monthly documents:</strong> ${monthlyDocs}</td></tr>
      <tr><td style="padding:12px 16px;font-size:13.5px;color:#3f3f46;border-top:1px solid #e4e4e7;"><strong>Deployment mode:</strong> ${deploymentMode || 'Not specified'}</td></tr>
      <tr><td style="padding:12px 16px;font-size:13.5px;color:#3f3f46;border-top:1px solid #e4e4e7;"><strong>Selected stack:</strong> ${currentStack.join(', ') || 'Not specified'}</td></tr>
      ${documentTypes.length ? `<tr><td style="padding:12px 16px;font-size:13.5px;color:#3f3f46;border-top:1px solid #e4e4e7;"><strong>Document types:</strong> ${documentTypes.join(', ')}</td></tr>` : ''}
    </table>
    <p style="font-size:13.5px;color:#525b5b;line-height:1.6;margin:16px 0;">
      <a href="https://cal.com" style="display:inline-block;background:#18181b;color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600;">Book 15-minute scoping call →</a>
    </p>
    <hr style="border:none;border-top:1px solid #e4e4e7;margin:24px 0;" />
    <p style="font-size:12px;color:#71717a;line-height:1.5;margin:0;">
      <strong>AI Agentship · Document-to-Decision Infrastructure</strong><br/>
      www.aiagentship.com | chat@aiagentship.com<br/>
      <a href="${unsubUrl}" style="color:#71717a;">Unsubscribe</a>
    </p>
  </div>`
  let emailSent = false
  try {
    const sent = await sendPlunkEmail({
      to: workEmail,
      subject: `We’re building your custom ADP Architecture & Cost Breakdown (${safeDomain})`,
      body: html,
      ...(from ? { from: name ? { name, email: from } : from } : {}),
      headers: { 'List-Unsubscribe': `<${unsubUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    })
    emailSent = sent.ok
  } catch { /* best effort */ }

  console.warn('[quote-audit]', JSON.stringify({ websiteUrl, vertical, monthlyDocs, workEmail, domain }))
  return NextResponse.json({ ok: true, emailSent, quote })
}
