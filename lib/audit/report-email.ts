import type { AuditReport } from './types'
import { BOOKING_URL, BRAND, absoluteUrl } from '../offer'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const CATEGORY_LABELS: { key: keyof AuditReport['categories']; label: string }[] = [
  { key: 'discovery', label: 'Discovery' },
  { key: 'data-quality', label: 'Data Quality' },
  { key: 'actionability', label: 'Actionability' },
]

/** Concrete tips derived from the highest-priority findings that include a fix. */
export function buildTips(report: AuditReport, limit = 4): { title: string; fix: string }[] {
  const failing = report.checks.filter((check) => check.status === 'fail' && check.fix)
  const byPriority = [...failing].sort((a, b) => {
    const aWarn = report.fixList.findIndex((item) => item.title.includes(a.title) || a.title.includes(item.title))
    const bWarn = report.fixList.findIndex((item) => item.title.includes(b.title) || b.title.includes(item.title))
    return (aWarn === -1 ? Number.MAX_SAFE_INTEGER : aWarn) - (bWarn === -1 ? Number.MAX_SAFE_INTEGER : bWarn)
  })
  return byPriority.slice(0, limit).map((check) => ({ title: check.title, fix: check.fix as string }))
}

/**
 * HTML email delivering the full audit report link, the prioritized fix list,
 * and concrete tips. The report link carries ?unlocked=1 so the full report
 * opens without asking again.
 */
export function buildAuditReportEmail(input: {
  report: AuditReport
  firstName: string
  reportUrl: string
  email: string
}): string {
  const { report, firstName, reportUrl } = input
  const domain = escapeHtml(report.domain)
  const name = escapeHtml(firstName)
  const tips = buildTips(report)
  const topFixes = report.fixList.slice(0, 5)

  const categoryRows = CATEGORY_LABELS.map(
    ({ key, label }) => `
      <tr>
        <td style="padding:8px 0;font-size:14px;color:#3f3f46;">${label}</td>
        <td style="padding:8px 0;font-size:14px;color:#18181b;text-align:right;font-weight:600;">${report.categories[key]}/100</td>
      </tr>`,
  ).join('')

  const fixItems = topFixes
    .map(
      (item) => `
      <li style="margin:0 0 12px 0;">
        <span style="display:inline-block;background:#f4f4f5;border:1px solid #e4e4e7;border-radius:6px;padding:1px 7px;font-size:11px;font-weight:700;color:#52525b;">P${item.priority}</span>
        <strong style="font-size:14px;color:#18181b;">${escapeHtml(item.title)}</strong>
        <div style="font-size:13.5px;color:#52525b;line-height:1.55;margin-top:2px;">${escapeHtml(item.detail)}</div>
      </li>`,
    )
    .join('')

  const tipItems = tips
    .map(
      (tip) => `
      <li style="margin:0 0 10px 0;font-size:13.5px;color:#52525b;line-height:1.55;">
        <strong style="color:#18181b;">${escapeHtml(tip.title)}:</strong> ${escapeHtml(tip.fix)}
      </li>`,
    )
    .join('')

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:24px 0;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border:1px solid #e4e4e7;border-radius:16px;overflow:hidden;">
          <tr><td style="padding:28px 32px 8px 32px;">
            <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#71717a;">${BRAND.name} · AI-Native Website Audit</p>
            <h1 style="margin:10px 0 0 0;font-size:24px;line-height:1.25;color:#09090b;">Your full audit for ${domain}</h1>
          </td></tr>
          <tr><td style="padding:8px 32px 0 32px;">
            <p style="margin:0;font-size:15px;color:#3f3f46;line-height:1.6;">Hi ${name}, here is your AI-native website score, category breakdown, top fixes, and tips. The full check-by-check report, with copy-ready code for every fix, is one click away.</p>
          </td></tr>
          <tr><td style="padding:20px 32px 0 32px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fafafa;border:1px solid #e4e4e7;border-radius:12px;">
              <tr><td style="padding:16px 20px 6px 20px;">
                <span style="font-size:40px;font-weight:800;color:#09090b;letter-spacing:-0.02em;">${report.score}</span>
                <span style="font-size:15px;color:#71717a;font-weight:600;">/100 AI-readiness</span>
              </td></tr>
              <tr><td style="padding:0 20px 12px 20px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${categoryRows}</table>
              </td></tr>
            </table>
          </td></tr>
          <tr><td style="padding:24px 32px 0 32px;">
            <h2 style="margin:0 0 12px 0;font-size:17px;color:#09090b;">Your priority fixes</h2>
            <ul style="margin:0;padding:0 0 0 0;list-style:none;">
              ${fixItems || '<li style="font-size:14px;color:#52525b;">No failing or warning checks, strong foundation. The full report shows every check that passed.</li>'}
            </ul>
          </td></tr>
          ${tipItems ? `<tr><td style="padding:8px 32px 0 32px;">
            <h2 style="margin:0 0 12px 0;font-size:17px;color:#09090b;">Tips to fix this week</h2>
            <ul style="margin:0;padding:0 0 0 18px;">${tipItems}</ul>
          </td></tr>` : ''}
          <tr><td style="padding:24px 32px 0 32px;">
            <table role="presentation" cellspacing="0" cellpadding="0"><tr>
              <td style="background:#09090b;border-radius:10px;">
                <a href="${escapeHtml(reportUrl)}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px;">Open the full report →</a>
              </td>
              <td style="padding-left:10px;">
                <a href="${escapeHtml(BOOKING_URL)}" style="display:inline-block;padding:12px 20px;font-size:15px;font-weight:600;color:#18181b;text-decoration:none;border:1px solid #d4d4d8;border-radius:10px;">Book 15-minute scoping call</a>
              </td>
            </tr></table>
          </td></tr>
          <tr><td style="padding:24px 32px 28px 32px;">
            <p style="margin:0;font-size:12.5px;color:#71717a;line-height:1.6;">
              You are receiving this because you requested the full audit report for ${domain} at
              <a href="${absoluteUrl('/audit')}" style="color:#52525b;">aiagentship.com/audit</a>. Reply to this email with questions, or ask us to delete your audit data at any time.
              We do not guarantee AI citations, rankings, traffic, leads, or purchases, we build sites that are easy for humans to buy from and machines to understand.
            </p>
            <p style="margin:8px 0 0 0;font-size:12px;color:#a1a1aa;line-height:1.6;">
              AI Agentship &middot; aiagentship.com<br />
              To unsubscribe from future emails, reply with &quot;unsubscribe&quot; or email hello@aiagentship.com.
            </p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`
}
