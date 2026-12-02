import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateQuote,
  QUOTE_MONTHLY_PAGES,
  QUOTE_AVG_PAGES_PER_DOC,
  QUOTE_DEPLOYMENT_MODES,
} from '../lib/quoteCalculator.ts'

const base = {
  vertical: 'accounting-tax-audit',
  document_types: [],
  monthly_pages: QUOTE_MONTHLY_PAGES[0],
  avg_pages_per_doc: QUOTE_AVG_PAGES_PER_DOC[0],
  team_size_reviewing: '1\u20133 staff',
  deployment_mode: QUOTE_DEPLOYMENT_MODES[0],
  current_stack: [],
}

test('low volume managed cloud matches shared n8n formula', () => {
  assert.deepEqual(calculateQuote(base), {
    estimated_pages: 400,
    total_cloud_cost: 60,
    total_ai_cost: 18,
    est_monthly_compute: 78,
    cost_per_page: '0.195',
    est_monthly_hours_saved: 40,
    est_monthly_savings_usd: 2600,
  })
})

test('middle volume uses exact canonical en-dash key and defaults safely', () => {
  const quote = calculateQuote({ ...base, monthly_pages: QUOTE_MONTHLY_PAGES[1], team_size_reviewing: '4\u201310 staff' })
  assert.equal(quote.estimated_pages, 1500)
  assert.equal(quote.total_cloud_cost, 60)
  assert.equal(quote.total_ai_cost, 68)
  assert.equal(quote.est_monthly_compute, 128)
  assert.equal(quote.cost_per_page, '0.085')
  assert.equal(quote.est_monthly_hours_saved, 150)
  assert.equal(quote.est_monthly_savings_usd, 9750)
})

test('high volume long docs Private VPC uses exact formula', () => {
  const quote = calculateQuote({
    ...base,
    monthly_pages: QUOTE_MONTHLY_PAGES[3],
    avg_pages_per_doc: QUOTE_AVG_PAGES_PER_DOC[2],
    deployment_mode: QUOTE_DEPLOYMENT_MODES[1],
  })
  assert.equal(quote.estimated_pages, 15000)
  assert.equal(quote.total_cloud_cost, 290)
  assert.equal(quote.total_ai_cost, 825)
  assert.equal(quote.est_monthly_compute, 1115)
  assert.equal(quote.cost_per_page, '0.074')
  assert.equal(quote.est_monthly_hours_saved, 1500)
  assert.equal(quote.est_monthly_savings_usd, 97500)
})

test('unknown volume falls back to 1500 and no-dash aliases are accepted', () => {
  assert.equal(calculateQuote({ ...base, monthly_pages: 'not-a-known-value' }).estimated_pages, 1500)
  assert.equal(calculateQuote({ ...base, monthly_pages: '500 - 2,500 pages/mo' }).estimated_pages, 1500)
})
