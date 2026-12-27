// Attio CRM push for AI-Native Ops Diagnostics leads.
// Server-side only. Never expose the key to the browser or logs.
//
// Uses Attio's REST API v2 upsert endpoints, which create OR update:
//   PUT /v2/objects/companies/records?matching_attribute=domains
//   PUT /v2/objects/people/records?matching_attribute=email_addresses
// So a repeat audit for the same domain refreshes the company record, a repeat
// email refreshes the same person, and a new email becomes a new person linked
// to the same company.
//
// The person record is linked to the company directly inside the same request
// using Attio's reference-by-matching-attribute form:
//   company: [{ target_object: "companies", domains: [{ domain }] }]
// (a bare target_record_id without target_object is rejected, which is why the
// earlier person-to-company links silently failed).

const ATTIO_API = 'https://api.attio.com/v2'
const TIMEOUT_MS = 10_000

function getKey(): string | null {
  return process.env.ATTIO_API_KEY?.trim() || null
}

type AttioOutcome = { ok: boolean; error?: string }

/** Push (or refresh) a company + person (email) pair to Attio. Never throws. */
export async function pushLeadToAttio(input: {
  domain: string
  email: string
  companyName?: string
}): Promise<AttioOutcome> {
  const key = getKey()
  if (!key) return { ok: false, error: 'ATTIO_API_KEY not set' }

  const domain = input.domain.trim().toLowerCase()
  const email = input.email.trim().toLowerCase()
  const companyName = (input.companyName || domain).trim().slice(0, 120)

  try {
    // 1. Upsert the company by its domain: created on first audit, refreshed after.
    const companyRes = await fetch(
      `${ATTIO_API}/objects/companies/records?matching_attribute=domains`,
      {
        method: 'PUT',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            values: {
              name: [{ value: companyName }],
              domains: [{ domain }],
            },
          },
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    )
    if (!companyRes.ok) {
      const code = await errorCode(companyRes)
      console.error(`[attio] company upsert failed: ${companyRes.status} ${code}`)
      return { ok: false, error: `company_upsert_${companyRes.status}` }
    }

    // 2. Upsert the person by email and link them to the company by domain in
    //    the same request. Same email next time: same person, refreshed. New
    //    email: a new person, still linked to the same company.
    const personRes = await fetch(
      `${ATTIO_API}/objects/people/records?matching_attribute=email_addresses`,
      {
        method: 'PUT',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            values: {
              email_addresses: [{ email_address: email }],
              name: [{ first_name: localPart(email), last_name: '', full_name: localPart(email) }],
              company: [{ target_object: 'companies', domains: [{ domain }] }],
            },
          },
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    )
    if (!personRes.ok) {
      const code = await errorCode(personRes)
      console.error(`[attio] person upsert failed: ${personRes.status} ${code}`)
      return { ok: false, error: `person_upsert_${personRes.status}` }
    }

    return { ok: true }
  } catch (error) {
    console.error('[attio] push failed:', error instanceof Error ? error.message : String(error))
    return { ok: false, error: error instanceof Error ? error.message : String(error) }
  }
}

async function errorCode(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { code?: string } | null
    return typeof body?.code === 'string' ? body.code : ''
  } catch {
    return ''
  }
}

function localPart(email: string): string {
  const raw = email.split('@')[0] || email
  // A name guess, never a claim: capitalise the local part without dots.
  return raw
    .split(/[._-]+/)[0]
    .slice(0, 40)
    .replace(/^./, (char) => char.toUpperCase())
}
