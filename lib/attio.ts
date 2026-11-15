// Attio CRM push for AI-Native Org Audit leads.
// Server-side only. Never expose the key to the browser or logs.
// Uses Attio's REST API v2: https://api.attio.com/v2/

const ATTIO_API = 'https://api.attio.com/v2'

function getKey(): string | null {
  return process.env.ATTIO_API_KEY?.trim() || null
}

/** Push a company + person (email) to Attio. Fire-and-forget; never throws. */
export async function pushLeadToAttio(input: {
  domain: string
  email: string
  companyName?: string
}): Promise<{ ok: boolean; error?: string }> {
  const key = getKey()
  if (!key) return { ok: false, error: 'ATTIO_API_KEY not set' }

  const domain = input.domain.trim().toLowerCase()
  const email = input.email.trim().toLowerCase()
  const companyName = (input.companyName || domain).trim()

  try {
    // 1. Create (or find) the company record.
    const companyRes = await fetch(`${ATTIO_API}/objects/companies/records`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: {
          values: {
            name: [{ value: companyName }],
            domains: [{ domain }],
          },
        },
      }),
    })

    let companyId: string | null = null
    if (companyRes.ok) {
      const body = await companyRes.json().catch(() => null)
      companyId = body?.data?.id?.record_id ?? body?.data?.id ?? null
    } else if (companyRes.status === 409) {
      // Company already exists; try to find it.
      const findRes = await fetch(`${ATTIO_API}/objects/companies/records/query`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filter: { domains: { domain: { $eq: domain } } },
          limit: 1,
        }),
      })
      if (findRes.ok) {
        const body = await findRes.json().catch(() => null)
        companyId = body?.data?.[0]?.id?.record_id ?? body?.data?.[0]?.id ?? null
      }
    }

    // 2. Create the person record with the email.
    const personRes = await fetch(`${ATTIO_API}/objects/people/records`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: {
          values: {
            email_addresses: [{ email_address: email }],
            name: [{ first_name: email.split('@')[0], last_name: '' }],
          },
        },
      }),
    })

    let personId: string | null = null
    if (personRes.ok) {
      const body = await personRes.json().catch(() => null)
      personId = body?.data?.id?.record_id ?? body?.data?.id ?? null
    }

    // 3. Link person to company if both exist.
    if (companyId && personId) {
      await fetch(`${ATTIO_API}/objects/people/records/${personId}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: {
            values: {
              company: [{ target_record_id: companyId }],
            },
          },
        }),
      }).catch(() => {})
    }

    return { ok: true }
  } catch (error) {
    console.error('[attio] push failed:', error instanceof Error ? error.message : String(error))
    return { ok: false, error: error instanceof Error ? error.message : String(error) }
  }
}