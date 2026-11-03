import { NextRequest, NextResponse } from 'next/server'

// Minimal lead intake: validates input, rate-limits in-memory per IP,
// forwards to LEAD_WEBHOOK_URL when configured (operator-owned endpoint).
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

  if (!name || !email || !website) {
    return NextResponse.json({ error: 'Name, work email, and company website are required.' }, { status: 400 })
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })
  }

  const payload = { name, email, website, goal, receivedAt: new Date().toISOString(), ip }

  const webhook = process.env.LEAD_WEBHOOK_URL
  if (webhook) {
    try {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch {
      // Operator-side delivery failure should not surface to the visitor;
      // the lead is still acknowledged and logged below.
    }
  }
  console.warn('[lead]', JSON.stringify({ ...payload, ip: undefined }))

  return NextResponse.json({ ok: true })
}
