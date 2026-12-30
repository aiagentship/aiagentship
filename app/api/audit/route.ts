import { NextRequest, NextResponse, after } from 'next/server'
import { crawlSite, UnsafeUrlError } from '@/lib/audit/crawler'
import { runChecks, categoryScore, totalScore, buildFixList } from '@/lib/audit/engine'
import { saveAudit, rateLimit } from '@/lib/audit/store'
import { AuditReport } from '@/lib/audit/types'
import { auditPayload, isAuditType, isValidEmail, normalizeWebsiteUrl } from '@/lib/audit-payload'
import { dispatchAudit } from '@/lib/audit-dispatch'
import { bookingUrlFor, withBookingContact } from '@/lib/booking-links'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'
import { buildDiagnosticAckEmail, buildDiagnosticEmail } from '@/lib/diagnostic-email'
import { put } from '@vercel/blob'

const AUDIT_LABEL: Record<string, string> = {
  billable_leak: 'Billable-Hour Leak',
  client_intake: 'Client Input & Intake',
  scope_margin: 'Scope & Margin Leak',
  delivery_risk: 'Delivery & Deadline Risk',
  billing_cash: 'Billing & Cash-Velocity',
  agent_workforce: 'Agent Workforce',
  ai_native_readiness: 'Throughput & Bottleneck Diagnostic',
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

  // Unified audit submission: standardized JSON to the n8n audit webhook.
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

  const email = String(body.email ?? '').trim().slice(0, 320)
  const companyName = String(body.company_name ?? '').trim().slice(0, 160)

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
      infrastructure: crawl.infrastructure,
    }
    await saveAudit(report)

    // Hand the scored crawl to the AI-native website audit workflow (n8n) so it
    // can build and email the full report. Runs after the response, so the
    // visitor gets the instant score even if the workflow is slow.
    if (isValidEmail(email)) {
      after(async () => {
        const dispatched = await dispatchAudit(
          {
            audit_type: 'ai-ready-site',
            source_page: '/diagnostics/ai-native-website',
            submitted_at: new Date().toISOString(),
            company_name: companyName,
            website_url: crawl.crawledFrom,
            email,
            score: report.score,
            categories: report.categories,
            infrastructure: report.infrastructure,
            pages_crawled: report.pagesCrawled.length,
            checks: {
              passed: report.checks.filter((check) => check.status === 'pass').length,
              warnings: report.checks.filter((check) => check.status === 'warning').length,
              failed: report.checks.filter((check) => check.status === 'fail').length,
            },
            top_fixes: report.fixList.slice(0, 5),
            findings: report.checks
              .filter((check) => check.status === 'fail' || check.status === 'warning')
              .slice(0, 8)
              .map((check) => ({
                id: check.id,
                title: check.title,
                status: check.status,
                explanation: check.explanation,
                businessImpact: check.businessImpact,
                fix: check.fix,
              })),
            report_id: report.id,
            share_url: `/audit/${domain}`,
          },
          'website',
        )
        if (!dispatched.ok) console.warn('[audit] website n8n dispatch failed:', dispatched.error)
      })
    }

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

  // Rate limit submissions per IP: this path can send email, so it must not be
  // usable as an open relay.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimit(ip, 'ip')) {
    return NextResponse.json(
      { error: 'Too many submissions from this connection. Please try again in a few minutes.' },
      { status: 429 },
    )
  }

  // Commercial revenue-leak audits use the shared 4-step payload.
  if (['billable_leak', 'client_intake', 'scope_margin', 'delivery_risk', 'agent_workforce', 'ai_native_readiness'].includes(body.audit_type)) {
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
      firm_size: String(body.firm_size ?? '').slice(0, 60),
      agent_workforce_scope: String(body.agent_workforce_scope ?? '').slice(0, 60),
      avg_hourly_rate: String(body.avg_hourly_rate ?? '').slice(0, 60),
      readiness: body.readiness && typeof body.readiness === 'object' && !Array.isArray(body.readiness) ? body.readiness : null,
      leak_score: Number(body.leak_score) || 0,
      severity_tier: String(body.severity_tier ?? '').slice(0, 20),
      estimated_monthly_leak_usd: Number(body.estimated_monthly_leak_usd) || 0,
      estimated_monthly_hours_recovered: Number(body.estimated_monthly_hours_recovered) || 0,
      estimated_annual_margin_reclaimed: Number(body.estimated_annual_margin_reclaimed) || 0,
      recovery_stack: Array.isArray(body.recovery_stack) ? body.recovery_stack.map((item) => String(item).slice(0, 120)).slice(0, 8) : [],
      recovery_plan: body.recovery_plan && typeof body.recovery_plan === 'object' && !Array.isArray(body.recovery_plan) ? body.recovery_plan : {},
      calculation: body.calculation && typeof body.calculation === 'object' && !Array.isArray(body.calculation) ? body.calculation : {},
      audit_name: String(body.audit_name ?? '').slice(0, 120),
      audit_slug: String(body.audit_slug ?? '').slice(0, 120),
      source_page: String(body.source_page ?? request.headers.get('referer') ?? '/diagnostics').slice(0, 300),
      submitted_at: String(body.submitted_at ?? new Date().toISOString()).slice(0, 40),
      user_agent: String(request.headers.get('user-agent') ?? '').slice(0, 300),
      answers,
    }
    const resolvedBooking = withBookingContact(bookingUrlFor(payload.audit_type), firstName, email)
    const auditLabel = AUDIT_LABEL[payload.audit_type] ?? 'Throughput & Bottleneck Diagnostic'
    const readiness = (payload.readiness ?? null) as { overallScore?: number; internalScore?: number; externalScore?: number; weakerHalf?: 'internal' | 'external' | 'both'; severity?: string } | null

    // Respond immediately, then deliver the webhook to n8n which handles
    // PDF generation and email sending.
    after(async () => {
      // 1. Instant acknowledgement from the website itself, so the prospect hears
      // back even when the n8n task runner is down.
      try {
        await sendPlunkEmail({
          to: email,
          subject: `We received your diagnostic - ${auditLabel} blueprint coming`,
          body: buildDiagnosticAckEmail({ firstName, companyName, bookingUrl: resolvedBooking }),
        })
      } catch {
        // An ack failure must not affect the visitor.
      }

      // 2. Generate the Service-as-Software Blueprint PDF and email it from the
      // website itself, so the second email does not depend on the n8n runner.
      try {
        const pdfRes = await fetch(`${request.nextUrl.origin}/api/diagnostics-pdf`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: {
              generated_at: new Date().toISOString(),
              firm: {
                company_name: companyName,
                company_url: companyUrl,
                first_name: firstName,
                email,
                firm_type: payload.firm_type,
                firm_size: payload.firm_size,
              },
              readiness: payload.readiness,
              answers: payload.answers,
              booking_url: resolvedBooking,
              analysis: {},
            },
          }),
        })
        if (pdfRes.ok) {
          const pdfBytes = await pdfRes.arrayBuffer()
          const blob = await put(
            `blueprints/${email.replace(/[^a-zA-Z0-9]/g, '_')}/${Date.now()}.pdf`,
            pdfBytes,
            { access: 'private', contentType: 'application/pdf', addRandomSuffix: false },
          )
          const pdfDownloadUrl = `${request.nextUrl.origin}/api/blueprint?path=${encodeURIComponent(blob.pathname)}`
          const readinessObj = (payload.readiness ?? {}) as Record<string, unknown>
          await sendPlunkEmail({
            to: email,
            subject: `Your Service-as-Software Blueprint - ${companyName || companyUrl}`,
            body: buildDiagnosticEmail({
              firstName,
              companyName,
              auditName: auditLabel,
              readiness: {
                overallScore: Number(readinessObj.overallScore) || 100 - payload.leak_score,
                internalScore: Number(readinessObj.internalScore) || 0,
                externalScore: Number(readinessObj.externalScore) || 0,
                weakerHalf: String(readinessObj.weakerHalf || 'internal') as 'internal' | 'external' | 'both',
                severity: payload.severity_tier,
              },
              score: 100 - payload.leak_score,
              severity: payload.severity_tier,
              bookingUrl: resolvedBooking,
              pdfUrl: pdfDownloadUrl,
              trappedCapacity: String(readinessObj.trappedPartnerCapacity || ''),
              trappedCapacityDollars: Number(readinessObj.trappedPartnerCapacityDollars) || 0,
              pricingOptions: Array.isArray(readinessObj.pricingOptions) ? (readinessObj.pricingOptions as { name: string; rails: string; when: string; recommended: boolean }[]) : undefined,
            }),
          })
        } else {
          console.warn('[audit] blueprint PDF generation failed:', pdfRes.status)
        }
      } catch (err) {
        console.warn('[audit] blueprint email failed:', err)
      }

      // 3. Hand the full payload to n8n for your own workflow (CRM, alerts, etc.).
      const dispatched = await dispatchAudit(payload)
      if (!dispatched.ok) console.warn('[audit] n8n dispatch failed:', dispatched.error)

      // 4. Record the conversion event.
      try {
        await trackPlunkEvent({
          email,
          event: 'ai_native_ops_diagnostic_submitted',
          data: { audit_type: payload.audit_type, overall_score: readiness?.overallScore ?? 100 - payload.leak_score, internal_score: readiness?.internalScore, external_score: readiness?.externalScore, weaker_half: readiness?.weakerHalf, severity: payload.severity_tier },
        })
      } catch {
        // A tracking failure must not affect the visitor.
      }
    })

    return NextResponse.json({
      ok: true,
      status: 'processing',
      audit_type: payload.audit_type,
      booking_url: resolvedBooking,
      readiness: payload.readiness,
      leak_score: payload.leak_score,
      severity_tier: payload.severity_tier,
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