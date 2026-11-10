// Export finished blueprints from the local run store into golden-examples/.
// Usage:  node scripts/_export-golden.mjs
// Keeps the newest result per domain. Markdown only; no emails or keys.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const envPath = fileURLToPath(new URL('../.env.local', import.meta.url))
try {
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(line.trim())
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2]
  }
} catch {
  console.error('Could not read .env.local')
}
process.env.ORG_AUDIT_DATA_DIR ||= fileURLToPath(new URL('../data', import.meta.url))

const { blueprintToMarkdown } = await import('../lib/org-audit/markdown.ts')

const resultsFile = fileURLToPath(new URL('../data/org_audit_results.json', import.meta.url))
let rows = []
try {
  const raw = JSON.parse(readFileSync(resultsFile, 'utf8'))
  rows = Array.isArray(raw) ? raw : Object.values(raw)
} catch {
  console.error('No results store found at data/org_audit_results.json')
  process.exit(1)
}

// Newest result per domain wins.
const byDomain = new Map()
for (const row of rows) {
  if (!row.blueprint) continue
  const existing = byDomain.get(row.domain)
  if (!existing || String(row.createdAt) > String(existing.createdAt)) byDomain.set(row.domain, row)
}

const outDir = fileURLToPath(new URL('../golden-examples', import.meta.url))
mkdirSync(outDir, { recursive: true })

for (const [domain, row] of byDomain) {
  const slug = domain.replace(/[^a-z0-9]+/gi, '-').toLowerCase()
  const file = `${outDir}/${slug}-blueprint.md`
  writeFileSync(file, blueprintToMarkdown(row.blueprint, { emailConfirmed: true }), 'utf8')
  console.log(`wrote golden-examples/${slug}-blueprint.md (${row.blueprint.scores.overall}/100, ${row.blueprint.team.agents.length} agents)`)
}
