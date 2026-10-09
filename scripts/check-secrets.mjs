import { execFileSync } from 'node:child_process'
import { readFileSync, lstatSync } from 'node:fs'

// Offline only. Never include file contents, matches or subprocess stderr in output.
const rules = [
  ['github-token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,255}|github_pat_[A-Za-z0-9_]{40,})\b/g],
  ['provider-token', /\b(?:sk-(?:proj-|ant-api\d+-)?[A-Za-z0-9_-]{20,}|xox[baprs]-[A-Za-z0-9-]{20,}|AKIA[A-Z0-9]{16})\b/g],
  ['private-key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----/g],
  ['credential-assignment', /\b(?:api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret|password|secret[_-]?key)\b["']?\s*[:=]\s*["']?([A-Za-z0-9_\/.+=-]{16,})/gi],
  ['authenticated-url', /https?:\/\/[^\s/@:]+:[^\s/@]+@/gi],
  ['credential-url', /[?&](?:access_token|api_key|token|secret|password)=([A-Za-z0-9_\/.+=-]{16,})/gi],
]
const placeholder = /^(?:your[-_]|example|placeholder|replace[-_]|changeme|process\.env\.)/i
const sensitiveFile = /(?:^|\/)(?:\.env(?:\..+)?|credentials(?:\.json)?|auth\.json|id_rsa|id_ed25519)$|\.(?:pem|p12|pfx|key)$/i
const templateFile = /(?:^|\/)\.env\.(?:example|sample|template)$/i
const staged = process.argv.includes('--staged')
const git = args => execFileSync('git', args, { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 })

try {
  const names = git(staged
    ? ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z']
    : ['ls-files', '--cached', '--others', '--exclude-standard', '-z'])
    .toString('utf8').split('\0').filter(Boolean)
  const findings = []
  for (const name of new Set(names)) {
    if (sensitiveFile.test(name) && !templateFile.test(name)) {
      findings.push([name, 1, 'sensitive-file'])
      continue
    }
    let bytes
    if (staged) {
      const entry = git(['ls-files', '--stage', '-z', '--', name]).toString('utf8')
      if (entry.startsWith('120000 ') || entry.startsWith('160000 ')) continue
      bytes = git(['show', `:${name}`])
    } else {
      let stat
      try { stat = lstatSync(name) } catch (error) {
        if (error.code === 'ENOENT') continue
        throw error
      }
      if (!stat.isFile()) continue
      bytes = readFileSync(name)
    }
    // Binary assets cannot safely be interpreted as text.
    if (bytes.includes(0)) continue
    const source = bytes.toString('utf8')
    for (const [rule, pattern] of rules) {
      pattern.lastIndex = 0
      for (const match of source.matchAll(pattern)) {
        if (match[1] && placeholder.test(match[1])) continue
        findings.push([name, source.slice(0, match.index).split('\n').length, rule])
      }
    }
  }
  if (findings.length) {
    console.error('Credential scan blocked. Remove credentials before committing; values are redacted.')
    for (const [name, line, rule] of findings) console.error(`${JSON.stringify(name)}:${line} [${rule}]`)
    process.exitCode = 1
  } else {
    console.log('Credential scan passed.')
  }
} catch {
  console.error('Credential scan failed to read the repository. Commit blocked; no file contents printed.')
  process.exitCode = 2
}
