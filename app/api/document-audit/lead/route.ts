import { NextRequest, NextResponse } from 'next/server'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'
import { pushLeadToAttio } from '@/lib/attio'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const email = String(body.email ?? '').trim().slice(0, 320)
  const url = String(body.url ?? '').trim().slice(0, 300)
  const blueprint = String(body.blueprint ?? '').trim().slice(0, 20000)
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })
  }

  const domain = (() => {
    try { return new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`).hostname.replace(/^www\./, '') } catch { return '' }
  })()

  const tracked = await trackPlunkEvent({
    email,
    event: 'document_audit_submitted',
    data: { url, domain, source: 'document-audit' },
  })
  if (!tracked.ok) console.warn('[plunk] document-audit track failed:', tracked.error)

  if (domain) {
    pushLeadToAttio({ domain, email, companyName: domain }).catch((e) =>
      console.warn('[attio] document-audit push failed:', e instanceof Error ? e.message : e),
    )
  }

  const from = process.env.PLUNK_FROM_EMAIL
  const name = process.env.PLUNK_FROM_NAME
  const safe = blueprint.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;color:#18181b;">
      <h1 style="font-size:22px;margin:0 0 8px 0;">Your document workflow audit blueprint</h1>
      <p style="font-size:15px;color:#3f3f46;line-height:1.6;margin:0 0 16px 0;">
        Thanks for running the Document Workflow Audit on <strong>${url || 'your site'}</strong>. Your blueprint is below.
      </p>
      ${safe ? `<h2 style="font-size:16px;margin:16px 0 8px 0;">Blueprint</h2><pre style="background:#fafafa;border:1px solid #e4e4e7;border-radius:8px;padding:16px;font-size:12.5px;line-height:1.55;white-space:pre-wrap;word-break:break-word;">${safe}</pre>` : ''}
      <p style="font-size:13.5px;color:#525b5b;line-height:1.6;margin:16px 0 0 0;">
        Want this pipeline on a real data room? Book a call at
        <a href="https://calendly.com/chat-aiagentship/30min">calendly.com/chat-aiagentship/30min</a>.
      </p>
    </div>`

  try {
    await sendPlunkEmail({
      to: email,
      subject: `Your document workflow audit blueprint: ${url || 'your site'}`,
      body: html,
      ...(from ? { from: name ? { name, email: from } : from } : {}),
    })
  } catch { /* best effort */ }

  console.warn('[document-audit-lead]', JSON.stringify({ email, url, domain }))
  return NextResponse.json({ ok: true })
}
