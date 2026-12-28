import { BRAND } from './offer.ts'

// Instant acknowledgement email for contact-form submissions.
// Sent server-side through the same transactional email path as audit reports
// so a new lead hears back the moment the form is submitted.
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export function buildContactAckEmail(input: {
  firstName: string
  website: string
  goal?: string
  bookingUrl: string
  auditUrl: string
}): string {
  const name = escapeHtml(input.firstName)
  const website = escapeHtml(input.website)
  const goalBlock = input.goal
    ? `<tr><td style="padding:16px 32px 0 32px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fafafa;border:1px solid #e4e4e7;border-radius:12px;">
              <tr><td style="padding:14px 18px;">
                <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#71717a;">What you told us</p>
                <p style="margin:6px 0 0 0;font-size:14.5px;color:#3f3f46;line-height:1.6;">${escapeHtml(input.goal)}</p>
              </td></tr>
            </table>
          </td></tr>`
    : ''

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:24px 0;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border:1px solid #e4e4e7;border-radius:16px;overflow:hidden;">
          <tr><td style="padding:28px 32px 8px 32px;">
            <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#71717a;">${BRAND.name} · Message received</p>
            <h1 style="margin:10px 0 0 0;font-size:24px;line-height:1.25;color:#09090b;">Thanks, ${name}. We have your message.</h1>
          </td></tr>
          <tr><td style="padding:8px 32px 0 32px;">
            <p style="margin:0;font-size:15px;color:#3f3f46;line-height:1.6;">We received your note about <strong style="color:#18181b;">${website}</strong> and will reply by email, usually the same business day.</p>
          </td></tr>
          ${goalBlock}
          <tr><td style="padding:24px 32px 0 32px;">
            <p style="margin:0;font-size:15px;color:#3f3f46;line-height:1.6;">While you wait, two things you can run right now:</p>
          </td></tr>
          <tr><td style="padding:16px 32px 0 32px;">
            <table role="presentation" cellspacing="0" cellpadding="0"><tr>
              <td style="background:#18181b;border-radius:10px;">
                <a href="${escapeHtml(input.auditUrl)}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px;">Run the throughput diagnostic</a>
              </td>
              <td style="padding-left:10px;">
                <a href="${escapeHtml(input.bookingUrl)}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:700;color:#18181b;text-decoration:none;border-radius:10px;border:1px solid #e4e4e7;">Book a scoping call</a>
              </td>
            </tr></table>
          </td></tr>
          <tr><td style="padding:24px 32px 28px 32px;">
            <p style="margin:0;font-size:13.5px;color:#71717a;line-height:1.6;">This is an automatic confirmation. Just reply to this email if anything changed and it will reach the same inbox.</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`
}
