// Read-only: find person records by an email substring. Never prints the key.
const key = process.env.ATTIO_API_KEY
if (!key) throw new Error('ATTIO_API_KEY missing')
const needle = process.argv[2] || 'smoke+'

const query = async (path, body) => {
  const res = await fetch(`https://api.attio.com/v2${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return { status: res.status, json: await res.json() }
}

const { status, json } = await query('/objects/people/records/query', {
  filter: { email_addresses: { email_address: { $contains: needle } } },
  limit: 5,
})
console.log('status', status)
for (const person of json?.data ?? []) {
  console.log('---')
  console.log('email:', person.values?.email_addresses?.[0]?.email_address ?? null)
  const companyId = person.values?.company?.[0]?.target_record_id ?? null
  console.log('company linked:', companyId ?? 'NO LINK')
}
if (!json?.data?.length) console.log('no matches for', needle)
