import { NextRequest, NextResponse } from 'next/server'
import { getAudit, saveAudit } from '@/lib/audit/store'
import { crawlSite, UnsafeUrlError } from '@/lib/audit/crawler'
import { runChecks, categoryScore, totalScore, buildFixList } from '@/lib/audit/engine'
import { buildAuditReportEmail } from '@/lib/audit/report-email'
import { buildContactAckEmail } from '@/lib/contact-email'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'
import { absoluteUrl, BOOKING_URL, CTAS } from '@/lib/offer'
import { auditPayload } from '@/lib/audit-payload'
import { dispatchAudit } from '@/lib/audit-dispatch'

// Lead intake: validates input, rate-limits in-memory per IP,
// records the contact and event in Plunk (useplunk.com),
// emails the full audit report through Plunk when the request is an audit unlock,
// sends an instant acknowledgement email when the request is a contact submit,
// and forwards to LEAD_WEBHOOK_URL when configured (operator-owned endpoint).
// PLUNK_SECRET_KEY and PLUNK_PUBLIC_KEY are read from server env only, never exposed to the client.
export const runtime = 'nodejs'

const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (list.length >= RATE_MAX) return true
  list.push(now)
  hits.set(ip, list)
  return false
}

const hostnameOf = (value: string) => {
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many messages. Please try again in a few minutes.' }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim().slice(0, 200)
  const email = String(body.email ?? '').trim().slice(0, 320)
  const website = String(body.website ?? '').trim().slice(0, 300)
  const goal = String(body.goal ?? '').trim().slice(0, 2000)
  const source = body.source === 'audit' ? 'audit' : body.source === 'contact' ? 'contact' : 'contact'
  const requestedDomain = String(body.domain ?? '').trim().slice(0, 253).replace(/^www\./, '')

  if (!name || !email || !website) {
    return NextResponse.json({ error: 'Name, work email, and company website are required.' }, { status: 400 })
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })
  }

  const payload = { name, email, website, goal, source, receivedAt: new Date().toISOString(), ip }

  if (source === 'audit') {
    await dispatchAudit(auditPayload({
      audit_type: 'ai-ready-site',
      source_page: '/audits/ai-ready-site',
      company_name: requestedDomain || hostnameOf(website),
      website_url: website,
      email,
      answers: { domain: requestedDomain || hostnameOf(website), goal, source },
    }))
  }

  const webhook = process.env.LEAD_WEBHOOK_URL
  if (webhook) {
    try {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      })
    } catch {
      // Operator-side delivery failure should not surface to the visitor;
      // the lead is still acknowledged and logged below.
    }
  }

  // Plunk: upsert the contact and record the conversion event (best-effort).
  const firstName = name.split(/\s+/)[0] || name
  const track = await trackPlunkEvent({
    email,
    event: source === 'audit' ? 'audit_report_unlocked' : 'contact_submitted',
    data: { firstName, name, website, ...(goal ? { goal } : {}) },
  })
  if (!track.ok) console.warn('[plunk] track failed:', track.error)

  // Audit unlock: email the full report with fixes and tips through Plunk.
  // Contact submit: send an instant acknowledgement so the lead hears back immediately.
  let emailSent = false
  if (source === 'contact') {
    const html = buildContactAckEmail({
      firstName,
      website,
      ...(goal ? { goal } : {}),
      bookingUrl: BOOKING_URL,
      auditUrl: CTAS.auditRun.url,
    })
    const sent = await sendPlunkEmail({
      to: email,
      subject: 'We received your message',
      body: html,
    })
    emailSent = sent.ok
    if (!sent.ok) console.warn('[plunk] contact ack email failed:', sent.error)
  }
  if (source === 'audit') {
    const domain = requestedDomain || hostnameOf(website)
    let report = domain ? await getAudit(domain) : null
    // On cold serverless instances the persisted report may be missing;
    // regenerate it on demand so the unlocked email always has content.
    if (!report && domain) {
      try {
        const normalized = /^https?:\/\//i.test(website) ? website : `https://${website || domain}`
        const crawl = await crawlSite(normalized)
        const checks = runChecks(crawl)
        report = {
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
      } catch (error) {
        if (error instanceof UnsafeUrlError) {
          console.warn('[plunk] unsafe url for unlock regeneration:', error.message)
        } else {
          console.warn('[plunk] could not regenerate audit for unlock:', error instanceof Error ? error.message : error)
        }
        report = null
      }
    }
    if (!report) {
      console.warn('[plunk] audit report not found for unlock:', domain || '(none)')
    } else {
      const html = buildAuditReportEmail({
        report,
        firstName,
        reportUrl: absoluteUrl(`/audit/${report.domain}?unlocked=1`),
        email,
      })
      const sent = await sendPlunkEmail({
        to: email,
        subject: `Your full audit for ${report.domain}, ${report.score}/100 + fix list`,
        body: html,
      })
      emailSent = sent.ok
      if (!sent.ok) console.warn('[plunk] report email failed:', sent.error)
    }
  }

  console.warn('[lead]', JSON.stringify({ ...payload, ip: undefined, emailSent }))

  return NextResponse.json({ ok: true, emailSent })
}
