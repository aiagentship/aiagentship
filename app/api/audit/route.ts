import { NextRequest, NextResponse } from 'next/server'
import { crawlSite, UnsafeUrlError } from '@/lib/audit/crawler'
import { runChecks, categoryScore, totalScore, buildFixList } from '@/lib/audit/engine'
import { saveAudit, rateLimit } from '@/lib/audit/store'
import { AuditReport } from '@/lib/audit/types'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimit(ip, 'ip')) {
    return NextResponse.json(
      { error: 'Too many audits from this connection. Please try again in a few minutes.' },
      { status: 429 },
    )
  }

  let body: { url?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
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
