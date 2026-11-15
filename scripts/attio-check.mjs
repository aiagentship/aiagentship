// One-off read-only check that the Attio push linked a person to a company.
// Never prints the key. Usage: node --env-file=.env.local scripts/attio-check.mjs <email>
const key = process.env.ATTIO_API_KEY
if (!key) throw new Error('ATTIO_API_KEY missing')
const email = process.argv[2] // optional; without it, lists the 5 newest people

const query = async (path, body) => {
  const res = await fetch(`https://api.attio.com/v2${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return res.json()
}

const personBody = await query('/objects/people/records/query', {
  filter: email ? { email_addresses: { email_address: { $eq: email } } } : {},
  limit: 100,
  limit_exceeded_behavior: 'null',
})
let people = personBody?.data ?? []
if (!email) {
  people = people
    .filter((person) => String(person.values?.email_addresses?.[0]?.email_address ?? '').startsWith('smoke+'))
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
    .slice(0, 5)
}
for (const person of people) {
  const companyId = person.values?.company?.[0]?.target_record_id ?? null
  console.log('---')
  console.log('person record:', person.id?.record_id)
  console.log('email:', person.values?.email_addresses?.[0]?.email_address ?? null)
  console.log('company linked:', Boolean(companyId))
  if (companyId) {
    const companyBody = await query('/objects/companies/records/query', {
      filter: { record_id: { $eq: companyId } },
      limit: 1,
      limit_exceeded_behavior: 'null',
    })
    const company = companyBody?.data?.[0]
    console.log('company name:', company?.values?.name?.[0]?.value ?? null)
    console.log('company domain:', company?.values?.domains?.[0]?.domain ?? null)
  }
}

