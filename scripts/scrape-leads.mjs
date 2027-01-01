// Lead scraper for the Fractional CFO / accounting directories.
// Usage: node scripts/scrape-leads.mjs
// Output: data/leads/fractional-cfo-leads.json and .csv
import { mkdirSync, writeFileSync } from 'fs'

const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36' }
const TODAY = new Date().toISOString().slice(0, 10)

async function fetchText(url) {
  const res = await fetch(url, { headers: UA })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  return res.text()
}

function decodeEntities(s) {
  return String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;|&#8212;/g, '-')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function htmlToText(html) {
  return decodeEntities(String(html || '').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function firstMatch(html, re) {
  const m = html.match(re)
  return m ? htmlToText(m[1]) : ''
}

function prettifyIndustry(slug) {
  return slug.replace(/^cfo-for-/, '').replace(/-cfo(-services)?$/, '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

const FIRM_WORDS = /\b(firm|firms|practice|group|partners|llp|llc|inc|consulting|advisory|agency|our team|our cfo|our principals|we help|we serve|managing partner)\b/i
const OWNER_WORDS = /\b(founder|ceo|owner|managing partner|principal|managing director)\b/i
const AI_WORDS = /\b(ai|a\.i\.|artificial intelligence|automation|automate|software|tech-enabled)\b/i
const PRICING_WORDS = /[£$€]\s?\d|\bper month\b|\/month\b|\bper hour\b|\/hr\b|\bretainer\b/i
const HIGH_VALUE_INDUSTRIES = /professional services|saas|tech|private equity|family office|accounting|tax|law|financial services|wealth|real estate|consulting/i

// Fit score: who looks like a firm owner with a repeatable practice that can be
// packaged into a Service App, not a solo freelancer.
export function scoreLead(lead) {
  const reasons = []
  let score = 0
  const bio = `${lead.title} ${lead.company} ${lead.summary} ${lead.about}`

  if (OWNER_WORDS.test(lead.title) || OWNER_WORDS.test(lead.summary)) { score += 25; reasons.push('owner/leader title') }
  if (FIRM_WORDS.test(bio)) { score += 15; reasons.push('firm/team signals') }
  if ((lead.experience_years || 0) >= 20) { score += 10; reasons.push('20+ years experience') }
  else if ((lead.experience_years || 0) >= 10) { score += 5; reasons.push('10+ years experience') }
  if (AI_WORDS.test(bio)) { score += 10; reasons.push('mentions AI/software') }
  if (PRICING_WORDS.test(bio)) { score += 10; reasons.push('publishes pricing') }
  if (HIGH_VALUE_INDUSTRIES.test(`${lead.industries.join(' ')} ${bio}`)) { score += 10; reasons.push('serves professional services / high-value industries') }
  if (lead.accepting === 'Accepting new clients' || lead.accepting === 'Open to New Clients') { score += 5; reasons.push('accepting new clients') }
  if (lead.company) { score += 5; reasons.push('has a firm name') }
  if (lead.location) { score += 5; reasons.push('location published') }

  score = Math.min(100, score)
  const tier = score >= 65 ? 'A' : score >= 45 ? 'B' : 'C'
  return { score, tier, reasons }
}

// ── Source 1: usfractionalcfo.com member directory ─────────────────────────
async function scrapeUsFractionalCfo() {
  const sitemap = await fetchText('https://usfractionalcfo.com/members-sitemap.xml')
  const urls = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))]
  const leads = []
  for (const url of urls) {
    try {
      const html = await fetchText(url)
      const name = firstMatch(html, /<h1[^>]*cfo-profile__name[^>]*>[\s\S]*?<span>([\s\S]*?)<\/span>/)
      if (!name) continue
      const title = firstMatch(html, /<span[^>]*cfo-profile__role[^>]*>([\s\S]*?)<\/span>/)
      const accepting = firstMatch(html, /<span[^>]*cfo-profile__available[^>]*>([\s\S]*?)<\/span>/)
      const summary = firstMatch(html, /<p[^>]*cfo-profile__headline[^>]*>([\s\S]*?)<\/p>/)
      const about = firstMatch(html, /<div[^>]*cfo-profile__about[^>]*>([\s\S]*?)<\/div>/)
      const expMatch = html.match(/cfo-profile__experience[\s\S]{0,600}?<strong>([^<]+)<\/strong>\s*years/)
      const experienceYears = expMatch ? parseInt(String(expMatch[1]).replace(/[^0-9]/g, ''), 10) || 0 : 0
      const industries = [...new Set([...html.matchAll(/href="https:\/\/usfractionalcfo\.com\/industry\/([^"\/]+)\/?"/g)].map((m) => prettifyIndustry(m[1])))]
      const lead = {
        source: 'US Fractional CFO Alliance directory',
        profile_url: url,
        name,
        title,
        company: '',
        location: '',
        experience_years: experienceYears,
        industries,
        accepting,
        summary,
        about: about.slice(0, 1200),
        date_added: TODAY,
      }
      const fit = scoreLead(lead)
      leads.push({ ...lead, fit_score: fit.score, fit_tier: fit.tier, fit_reasons: fit.reasons })
    } catch (err) {
      console.warn('skip', url, err.message)
    }
  }
  return leads
}

// ── Source 2: digitalreference.co fractional finance directory ──────────────
async function scrapeDigitalReference() {
  const pages = [
    'https://www.digitalreference.co/directory/fractional-executive/finance',
    'https://www.digitalreference.co/directory/fractional-executive/finance/united-states',
    'https://www.digitalreference.co/directory/fractional-executive/finance/united-kingdom',
    'https://www.digitalreference.co/directory/fractional-executive/finance/canada',
  ]
  const profileUrls = new Set()
  for (const page of pages) {
    const html = await fetchText(page)
    for (const m of html.matchAll(/href="(\/resume\/[^"#?]+)"/g)) profileUrls.add('https://www.digitalreference.co' + m[1])
  }

  const leads = []
  for (const url of profileUrls) {
    try {
      const html = await fetchText(url)
      const name = firstMatch(html, /<h1[^>]*>([\s\S]*?)<\/h1>/)
      if (!name) continue
      const roleLine = firstMatch(html, /<h4[^>]*>([\s\S]*?)<\/h4>/)
      const [titlePart, locationPart] = roleLine.split(' in ')
      const title = (titlePart || '').trim()
      const location = (locationPart || '').trim()
      const about = firstMatch(html, /<div[^>]*class="[^"]*max-w-2xl[^"]*"[^>]*>\s*<p[^>]*>([\s\S]*?)<\/p>/)
      const companyMatch = about.match(/(?:founder and CEO of|CEO of|founder of|at|of)\s+([A-Z][A-Za-z0-9&.' ]{2,60}?)(?:,|\.|\s+is\b|\s+where\b)/)
      const company = companyMatch ? companyMatch[1].trim() : ''
      const industries = [...new Set([...html.matchAll(/href="\/directory\/[^"]+"/g)].map((m) => m[0]))].length
      const lead = {
        source: 'Digital Reference fractional finance directory',
        profile_url: url,
        name,
        title,
        company,
        location,
        experience_years: 0,
        industries: [],
        accepting: html.includes('Open to New Clients') ? 'Open to New Clients' : '',
        summary: title,
        about: about.slice(0, 1200),
        date_added: TODAY,
      }
      const fit = scoreLead(lead)
      leads.push({ ...lead, fit_score: fit.score, fit_tier: fit.tier, fit_reasons: fit.reasons })
    } catch (err) {
      console.warn('skip', url, err.message)
    }
  }
  return leads
}

const leads = [...(await scrapeUsFractionalCfo()), ...(await scrapeDigitalReference())]
leads.sort((a, b) => b.fit_score - a.fit_score)

mkdirSync('data/leads', { recursive: true })
writeFileSync('data/leads/fractional-cfo-leads.json', JSON.stringify(leads, null, 2))

const headers = ['name', 'title', 'company', 'location', 'experience_years', 'industries', 'accepting', 'fit_score', 'fit_tier', 'source', 'profile_url', 'summary', 'date_added']
const escapeCsv = (v) => `"${String(Array.isArray(v) ? v.join('; ') : v ?? '').replace(/"/g, '""')}"`
const csv = [headers.join(','), ...leads.map((l) => headers.map((h) => escapeCsv(l[h])).join(','))].join('\n')
writeFileSync('data/leads/fractional-cfo-leads.csv', csv)

const byTier = leads.reduce((acc, l) => { acc[l.fit_tier] = (acc[l.fit_tier] || 0) + 1; return acc }, {})
console.log(`Scraped ${leads.length} leads -> data/leads/fractional-cfo-leads.{json,csv}`)
console.log('Tiers:', JSON.stringify(byTier))
console.log('\nTop 10:')
for (const l of leads.slice(0, 10)) {
  console.log(`[${l.fit_tier} ${l.fit_score}] ${l.name} - ${l.title}${l.company ? ' @ ' + l.company : ''}${l.location ? ' (' + l.location + ')' : ''} | ${l.source}`)
}
