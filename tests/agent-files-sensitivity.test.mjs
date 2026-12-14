import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  llmsSummary,
  agentsGuide,
  llmsFull,
  homeMarkdown,
  companyMarkdown,
  servicesMarkdown,
  pricingMarkdown,
  faqMarkdown,
  securityMarkdown,
  contactMarkdown,
  aiIndex,
  markdownForPath,
} from '../lib/site-discovery.ts'

const FORBIDDEN = [
  'plunk',
  'useplunk',
  'attio',
  'webhook',
  'secret key',
  'secret token',
  'secret_key',
  'api key',
  'api_key',
  'PLUNK_SECRET_KEY',
  'PLUNK_PUBLIC_KEY',
  'ATTIO_API_KEY',
  'LEAD_WEBHOOK_URL',
  'stripe',
]

function surfaces() {
  return [
    ['llmsSummary', llmsSummary()],
    ['agentsGuide', agentsGuide()],
    ['llmsFull', llmsFull()],
    ['homeMarkdown', homeMarkdown()],
    ['companyMarkdown', companyMarkdown()],
    ['servicesMarkdown', servicesMarkdown()],
    ['pricingMarkdown', pricingMarkdown()],
    ['faqMarkdown', faqMarkdown()],
    ['securityMarkdown', securityMarkdown()],
    ['contactMarkdown', contactMarkdown()],
    ['aiIndex', JSON.stringify(aiIndex())],
  ]
}

test('agent-facing surfaces contain no sensitive or vendor terms', () => {
  for (const [name, text] of surfaces()) {
    const lower = String(text).toLowerCase()
    for (const term of FORBIDDEN) {
      assert.ok(
        !lower.includes(term.toLowerCase()),
        `${name} contains forbidden term "${term}"`,
      )
    }
  }
})

test('llms.txt does not list the retired Agent Workforce Kit', () => {
  const text = llmsSummary()
  assert.ok(!/Agent Workforce Kit/.test(text), 'retired Agent Workforce Kit leaked into agent files')
})

test('agent-facing surfaces use current AI-Native Org positioning', () => {
  const text = llmsSummary() + '\n' + agentsGuide()
  assert.ok(!text.includes('Agentic Funnel Framework'), 'stale framework label leaked into agent files')
})