import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateQuote,
  QUOTE_MONTHLY_DOCS,
  QUOTE_AVG_PAGES_PER_DOC,
  QUOTE_TEAM_SIZE_REVIEWING,
  QUOTE_DEPLOYMENT_MODES,
} from '../lib/quoteCalculator.ts'

const base = {
  vertical: 'accounting-tax-audit',
  document_types: [],
  monthly_docs: QUOTE_MONTHLY_DOCS[0],
  avg_pages_per_doc: QUOTE_AVG_PAGES_PER_DOC[1],
  team_size_reviewing: QUOTE_TEAM_SIZE_REVIEWING[0],
  deployment_mode: QUOTE_DEPLOYMENT_MODES[0],
  current_stack: [],
}

test('low volume managed cloud matches exact shared formula', () => {
  assert.deepEqual(calculateQuote(base), {
    monthly_docs_num: 75,
    avg_pages_num: 10,
    estimated_pages: 750,
    total_cloud_cost: 60,
    total_ai_cost: 35,
    est_monthly_compute: 95,
    cost_per_page: '0.127',
    est_monthly_hours_saved: 60,
    est_monthly_savings_usd: 3900,
  })
})

test('staff size dynamically changes cloud load and handoff multiplier', () => {
  const quote = calculateQuote({ ...base, monthly_docs: QUOTE_MONTHLY_DOCS[1], team_size_reviewing: QUOTE_TEAM_SIZE_REVIEWING[1] })
  assert.equal(quote.estimated_pages, 3000)
  assert.equal(quote.total_cloud_cost, 125)
  assert.equal(quote.total_ai_cost, 120)
  assert.equal(quote.est_monthly_compute, 245)
  assert.equal(quote.cost_per_page, '0.082')
  assert.equal(quote.est_monthly_hours_saved, 300)
  assert.equal(quote.est_monthly_savings_usd, 19500)
})

test('document types count dynamically raises complexity multiplier', () => {
  const oneType = calculateQuote({ ...base, document_types: ['Invoices & Receipts'] })
  const threeTypes = calculateQuote({ ...base, document_types: ['Invoices & Receipts', 'Contracts & MSAs', 'Bank & Financial Statements'] })
  assert.equal(oneType.total_ai_cost, 35)
  assert.ok(threeTypes.total_ai_cost > oneType.total_ai_cost)
})

test('high volume long docs Private VPC uses exact formula', () => {
  const quote = calculateQuote({
    ...base,
    monthly_docs: QUOTE_MONTHLY_DOCS[3],
    avg_pages_per_doc: QUOTE_AVG_PAGES_PER_DOC[3],
    team_size_reviewing: QUOTE_TEAM_SIZE_REVIEWING[2],
    deployment_mode: QUOTE_DEPLOYMENT_MODES[1],
    document_types: ['Invoices & Receipts', 'Contracts & MSAs', 'Bank & Financial Statements'],
  })
  assert.equal(quote.estimated_pages, 262500)
  assert.equal(quote.total_cloud_cost, 2775)
  assert.equal(quote.total_ai_cost, 12600)
  assert.equal(quote.est_monthly_compute, 15375)
  assert.equal(quote.cost_per_page, '0.059')
  assert.equal(quote.est_monthly_hours_saved, 31500)
  assert.equal(quote.est_monthly_savings_usd, 2047500)
})

test('unknown docs fall back to 300 and unknown pages to 10', () => {
  const quote = calculateQuote({ ...base, monthly_docs: 'not-a-known-value', avg_pages_per_doc: 'unknown', team_size_reviewing: 'unknown' })
  assert.equal(quote.monthly_docs_num, 300)
  assert.equal(quote.avg_pages_num, 10)
  assert.equal(quote.estimated_pages, 3000)
})
