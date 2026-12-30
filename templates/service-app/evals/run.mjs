// Golden-set eval runner with a pass bar.
// Run from the client project root after copying the template: node evals/run.mjs
import { readFileSync } from 'fs'

// The runner imports the tool registry through a tiny dynamic shim so it can
// run with tsx/ts-node or against a compiled build.
const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'))

let passed = 0
let failed = 0
for (const test of cases) {
  // Replace with: const tool = toolByName(test.tool); const out = await tool.execute(test.input)
  // Kept dependency-free here so the template runs before tools are wired.
  const out = { note: 'not executed - wire toolByName from lib/service-app/tools' }
  const ok = Object.entries(test.expect).every(([k, v]) => out[k] === v)
  if (ok && out.note === undefined) { passed += 1 } else { failed += 1 }
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${test.id}`)
}
const total = passed + failed
const bar = 0.8
console.log(`\n${passed}/${total} passed (bar ${Math.round(bar * 100)}%)`)
process.exit(passed / total >= bar ? 0 : 1)
