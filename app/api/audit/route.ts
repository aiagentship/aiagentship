import { NextRequest, NextResponse } from 'next/server'
import { crawlSite, UnsafeUrlError } from '@/lib/audit/crawler'
import { runChecks, categoryScore, totalScore, buildFixList } from '@/lib/audit/engine'
import { saveAudit, rateLimit } from '@/lib/audit/store'
import { AuditReport } from '@/lib/audit/types'
import { auditPayload, isAuditType, isValidEmail, normalizeWebsiteUrl } from '@/lib/audit-payload'
import { dispatchAudit } from '@/lib/audit-dispatch'
import { bookingUrlFor } from '@/lib/booking-links'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const AUDIT_LABEL: Record<string, string> = {
  billable_leak: 'Billable-Hour Leak',
  client_intake: 'Client Input & Intake',
  scope_margin: 'Scope & Margin Leak',
  delivery_risk: 'Delivery & Deadline Risk',
}

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Unified 60s audit submission: standardized JSON to the n8n audit webhook.
  if (body.audit_type !== undefined) {
    return submitAudit(body, request)
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimit(ip, 'ip')) {
    return NextResponse.json(
      { error: 'Too many audits from this connection. Please try again in a few minutes.' },
      { status: 429 },
    )
  }

  const raw = String(body.url ?? '').trim()
  if (!raw) {
    return NextResponse.json({ error: 'Enter a website URL, like yourcompany.com' }, { status: 400 })
  }
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`

  let domain: string
  try {
    domain = new URL(normalized).hostname.replace(/^www\./, '')
  } catch {
    return NextResponse.json({ error: 'Enter a valid website URL, like yourcompany.com' }, { status: 400 })
  }
  if (rateLimit(domain, 'domain')) {
    return NextResponse.json(
      { error: 'This domain has been audited several times recently. Please try again later.' },
      { status: 429 },
    )
  }

  try {
    const crawl = await crawlSite(normalized)
    const checks = runChecks(crawl)
    const report: AuditReport = {
      id: `${domain}-${Date.now().toString(36)}`,
      domain,
      url: crawl.crawledFrom,
      createdAt: new Date().toISOString(),
      score: totalScore(checks),
      categories: {
        discovery: categoryScore(checks, 'discovery'),
        'data-quality': categoryScore(checks, 'data-quality'),
        actionability: categoryScore(checks, 'actionability'),
      },
      categoryLabels: {
        discovery: 'Discovery',
        'data-quality': 'Data Quality',
        actionability: 'Actionability (Advanced)',
      },
      checks,
      pagesCrawled: crawl.pages.map((page) => page.url),
      fixList: buildFixList(checks),
    }
    await saveAudit(report)
    return NextResponse.json({ report, shareUrl: `/audit/${domain}` })
  } catch (error) {
    if (error instanceof UnsafeUrlError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('[audit]', error)
    return NextResponse.json(
      { error: 'We could not audit that site right now. Please try again in a moment.' },
      { status: 502 },
    )
  }
}

async function submitAudit(body: Record<string, unknown>, request: NextRequest) {
  if (!isAuditType(body.audit_type)) {
    return NextResponse.json({ error: 'Unknown audit_type.' }, { status: 400 })
  }

  // Commercial revenue-leak audits use the shared 4-step payload.
  if (['billable_leak', 'client_intake', 'scope_margin', 'delivery_risk'].includes(body.audit_type)) {
    const firstName = String(body.first_name ?? '').trim().slice(0, 80)
    const email = String(body.email ?? '').trim().slice(0, 320)
    const companyName = String(body.company_name ?? '').trim().slice(0, 160)
    const companyUrl = normalizeWebsiteUrl(body.company_url)
    if (!firstName) return NextResponse.json({ error: 'First name is required.' }, { status: 400 })
    if (!companyName) return NextResponse.json({ error: 'Firm name is required.' }, { status: 400 })
    if (!isValidEmail(email)) return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })
    const answers = body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers) ? (body.answers as Record<string, unknown>) : {}
    const payload = {
      audit_type: body.audit_type,
      first_name: firstName,
      email,
      company_name: companyName,
      company_url: companyUrl,
      firm_type: String(body.firm_type ?? '').slice(0, 80),
      billable_headcount: String(body.billable_headcount ?? '').slice(0, 60),
      avg_hourly_rate: String(body.avg_hourly_rate ?? '').slice(0, 60),
      leak_score: Number(body.leak_score) || 0,
      severity_tier: String(body.severity_tier ?? '').slice(0, 20),
      estimated_monthly_leak_usd: Number(body.estimated_monthly_leak_usd) || 0,
      answers,
    }
    const dispatched = await dispatchAudit(payload)
    const resolvedBooking = bookingUrlFor(payload.audit_type)
    const auditLabel = AUDIT_LABEL[payload.audit_type] ?? 'Revenue Leak'

    // Best-effort transactional confirmation through Plunk. n8n owns the PDF blueprint.
    try {
      await trackPlunkEvent({
        email,
        event: 'revenue_audit_submitted',
        data: { audit_type: payload.audit_type, leak_score: payload.leak_score, severity_tier: payload.severity_tier, estimated_monthly_leak_usd: payload.estimated_monthly_leak_usd },
      })
      await sendPlunkEmail({
        to: email,
        subject: `Your ${auditLabel} Score: ${payload.leak_score}/100`,
        body: `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;color:#18181b;">
          <h1 style="font-size:22px;margin:0 0 8px;">Your ${escapeHtml(auditLabel)} result</h1>
          <p style="font-size:15px;line-height:1.6;color:#3f3f46;">Hi ${escapeHtml(firstName)}, thanks for running the audit for ${escapeHtml(companyName)}.</p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:16px 0;background:#fafafa;border:1px solid #e4e4e7;border-radius:8px;">
            <tr><td style="padding:12px 16px;"><strong>Leak score:</strong> ${payload.leak_score}/100</td></tr>
            <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Severity:</strong> ${escapeHtml(payload.severity_tier)}</td></tr>
            <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Estimated monthly revenue at risk:</strong> $${payload.estimated_monthly_leak_usd.toLocaleString()}</td></tr>
          </table>
          <p style="font-size:13px;line-height:1.6;color:#52525b;">The estimate is a planning estimate from your answers, not a guarantee. Your PDF blueprint is being compiled and will arrive shortly.</p>
          ${resolvedBooking ? `<p style="margin:16px 0;"><a href="${resolvedBooking}" style="display:inline-block;background:#0D4A36;color:#fff;text-decoration:none;padding:10px 18px;border-radius:12px;font-weight:600;">Book a Scoping Call</a></p>` : ''}
          <p style="font-size:12px;color:#71717a;">AI Agentship · aiagentship.com · chat@aiagentship.com</p>
        </div>`,
      })
    } catch {
      // A confirmation email failure must not block the audit response.
    }

    if (!dispatched.ok) return NextResponse.json({ ok: false, error: dispatched.error }, { status: 502 })
    return NextResponse.json({
      ok: true,
      status: dispatched.status,
      audit_type: payload.audit_type,
      booking_url: resolvedBooking,
      leak_score: payload.leak_score,
      severity_tier: payload.severity_tier,
      estimated_monthly_leak_usd: payload.estimated_monthly_leak_usd,
    })
  }

  const companyName = String(body.company_name ?? '').trim().slice(0, 160)
  const websiteUrl = normalizeWebsiteUrl(body.website_url)
  const email = String(body.email ?? '').trim().slice(0, 320)
  if (!companyName) return NextResponse.json({ error: 'Company name is required.' }, { status: 400 })
  if (!websiteUrl) return NextResponse.json({ error: 'Company website is required.' }, { status: 400 })
  if (!isValidEmail(email)) return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })

  const answers = body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers) ? (body.answers as Record<string, unknown>) : {}
  const payload = auditPayload({
    audit_type: body.audit_type,
    source_page: String(body.source_page ?? request.headers.get('referer') ?? '/'),
    company_name: companyName,
    website_url: websiteUrl,
    email,
    team_size: body.team_size ? String(body.team_size) : undefined,
    organization_stage: body.organization_stage ? String(body.organization_stage) : undefined,
    answers,
  })
  const dispatched = await dispatchAudit(payload)
  if (!dispatched.ok) return NextResponse.json({ ok: false, error: dispatched.error }, { status: 502 })
  return NextResponse.json({ ok: true, status: dispatched.status, audit_type: payload.audit_type, booking_url: payload.booking_url })
}
