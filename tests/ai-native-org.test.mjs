import { test } from 'node:test'
import assert from 'node:assert/strict'

import { ORG_DEMOS, ORG_INDUSTRIES, getOrgDemo, orgDemosByIndustry } from '../lib/ai-native-org/index.ts'

const EXPECTED_SLUGS = {
  agencies: [
    'web-design-agency',
    'seo-agency',
    'content-marketing-agency',
    'smma',
    'performance-marketing-agency',
    'branding-agency',
    'video-production-agency',
    'pr-agency',
  ],
  consulting: [
    'management-consulting-firm',
    'it-consulting-firm',
    'hr-consulting-firm',
    'strategy-consulting-firm',
    'operations-consulting-firm',
    'financial-consulting-firm',
    'digital-transformation-consulting-firm',
    'sustainability-consulting-firm',
  ],
  accounting: [
    'bookkeeping-firm',
    'tax-and-cpa-firm',
    'fractional-cfo-service',
    'client-accounting-services-firm',
    'payroll-services-firm',
    'audit-and-assurance-firm',
    'forensic-accounting-firm',
    'accounts-receivable-outsourcing-firm',
  ],
  legal: [
    'corporate-law-firm',
    'intellectual-property-law-firm',
    'immigration-law-firm',
    'employment-law-firm',
    'contract-and-legal-ops-firm',
    'compliance-and-regulatory-firm',
    'litigation-support-services',
    'estate-and-probate-firm',
  ],
}

const FORBIDDEN_TERMS = ['plunk', 'useplunk', 'attio', 'webhook', 'stripe', 'secret', 'api key', 'api_key']

function allStrings(demo) {
  return [
    demo.name,
    demo.tagline,
    demo.summary,
    ...demo.workflow,
    ...demo.agents,
    ...demo.brain,
    ...demo.stack,
    ...demo.guardrails,
    ...demo.outputs,
  ]
}

test('catalog has exactly 32 demos, 8 per industry', () => {
  assert.equal(ORG_DEMOS.length, 32)
  for (const industry of ORG_INDUSTRIES) {
    assert.equal(orgDemosByIndustry(industry).length, 8, `expected 8 demos for ${industry}`)
  }
})

test('every expected slug exists exactly once', () => {
  const seen = new Set()
  for (const demo of ORG_DEMOS) {
    assert.ok(!seen.has(demo.slug), `duplicate slug: ${demo.slug}`)
    seen.add(demo.slug)
  }
  for (const industry of ORG_INDUSTRIES) {
    for (const slug of EXPECTED_SLUGS[industry]) {
      const demo = getOrgDemo(slug)
      assert.ok(demo, `missing demo: ${slug}`)
      assert.equal(demo.industry, industry, `${slug} should be in ${industry}`)
      assert.equal(demo.slug, slug)
    }
  }
})

test('field counts match the schema', () => {
  for (const demo of ORG_DEMOS) {
    assert.equal(demo.workflow.length, 5, `${demo.slug}: workflow`)
    assert.equal(demo.agents.length, 5, `${demo.slug}: agents`)
    assert.equal(demo.brain.length, 6, `${demo.slug}: brain`)
    assert.equal(demo.stack.length, 6, `${demo.slug}: stack`)
    assert.equal(demo.guardrails.length, 3, `${demo.slug}: guardrails`)
    assert.equal(demo.outputs.length, 3, `${demo.slug}: outputs`)
  }
})

test('copy uses typographic apostrophes only', () => {
  for (const demo of ORG_DEMOS) {
    for (const value of allStrings(demo)) {
      assert.ok(!value.includes("'"), `${demo.slug}: straight apostrophe in "${value}"`)
    }
  }
})

test('copy has no em or en dashes', () => {
  for (const demo of ORG_DEMOS) {
    for (const value of allStrings(demo)) {
      assert.ok(!value.includes('—'), `${demo.slug}: em dash in "${value}"`)
      assert.ok(!value.includes('–'), `${demo.slug}: en dash in "${value}"`)
    }
  }
})

test('copy contains no digits or numeric claims', () => {
  for (const demo of ORG_DEMOS) {
    for (const value of allStrings(demo)) {
      assert.ok(!/\d/.test(value), `${demo.slug}: digit in "${value}"`)
    }
  }
})

test('copy avoids forbidden infrastructure terms', () => {
  for (const demo of ORG_DEMOS) {
    for (const value of allStrings(demo)) {
      const lower = value.toLowerCase()
      for (const term of FORBIDDEN_TERMS) {
        assert.ok(!lower.includes(term), `${demo.slug}: forbidden term "${term}" in "${value}"`)
      }
    }
  }
})

test('copy avoids guarantee and statistics language', () => {
  const banned = [
    'guarantee',
    'guaranteed',
    'proven',
    'testimonials',
    '%',
    'increase by',
    'reduce by',
    'cut by',
    'boost by',
    'results in',
  ]
  for (const demo of ORG_DEMOS) {
    for (const value of allStrings(demo)) {
      const lower = value.toLowerCase()
      for (const term of banned) {
        assert.ok(!lower.includes(term), `${demo.slug}: banned phrase "${term}" in "${value}"`)
      }
    }
  }
})

test('every field is non-empty and trimmed', () => {
  for (const demo of ORG_DEMOS) {
    for (const value of allStrings(demo)) {
      assert.ok(value.trim().length > 0, `${demo.slug}: empty field`)
      assert.equal(value, value.trim(), `${demo.slug}: untrimmed field "${value}"`)
    }
  }
})

test('agent entries use the Role: description format', () => {
  for (const demo of ORG_DEMOS) {
    for (const agent of demo.agents) {
      assert.ok(agent.includes(':'), `${demo.slug}: agent missing colon "${agent}"`)
      const [name, ...rest] = agent.split(':')
      assert.ok(name.trim().length > 0, `${demo.slug}: agent missing name`)
      assert.ok(rest.join(':').trim().length > 0, `${demo.slug}: agent missing description "${agent}"`)
    }
  }
})
