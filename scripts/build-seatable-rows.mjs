// Builds the SeaTable Leads rows from the scraped leads JSON.
// Output: data/leads/seatable-rows.json
import { readFileSync, writeFileSync } from 'fs'

const leads = JSON.parse(readFileSync('data/leads/fractional-cfo-leads.json', 'utf8'))

const rows = leads.map((lead) => {
  const firm = (lead.fit_reasons || []).includes('firm/team signals')
  return {
    'Primary Contact Name': lead.name,
    'Client Name': lead.company || '',
    'Company Name': lead.company || '',
    'Contact Email': '',
    Email: '',
    'Acquisition Source': `${lead.source} | fit ${lead.fit_tier} (${lead.fit_score}) | ${lead.profile_url}`,
    Industry: `${lead.title}${Array.isArray(lead.industries) && lead.industries.length ? ' | ' + lead.industries.join(', ') : ''}`.slice(0, 400),
    'Company Size': firm ? 'Boutique firm (est.)' : 'Solo practitioner (est.)',
    'Date Added': lead.date_added,
    Status: `new · fit ${lead.fit_tier} (${lead.fit_score})`,
  }
})

writeFileSync('data/leads/seatable-rows.json', JSON.stringify(rows))
console.log('rows:', rows.length, 'bytes:', JSON.stringify(rows).length)
