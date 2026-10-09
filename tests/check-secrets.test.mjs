import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const scanner = fileURLToPath(new URL('../scripts/check-secrets.mjs', import.meta.url))
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'credential-scan-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const git = (...args) => {
    const result = spawnSync('git', args, { cwd: dir, encoding: 'utf8' })
    assert.equal(result.status, 0)
  }
  git('init', '--quiet')
  const scan = (...args) => spawnSync(process.execPath, [scanner, ...args], { cwd: dir, encoding: 'utf8' })
  return { dir, git, scan }
}

test('rejects a token without exposing its value in output', t => {
  const { dir, scan } = fixture(t)
  const secret = ['ghp', '_', 'A'.repeat(36)].join('')
  writeFileSync(join(dir, 'unsafe.txt'), `first line\n${secret}\n`)
  const result = scan()
  assert.equal(result.status, 1)
  assert.match(result.stdout + result.stderr, /unsafe\.txt":2.*github-token/)
  assert.equal((result.stdout + result.stderr).includes(secret), false)
})

test('scans the staged blob even if the working file has been cleaned', t => {
  const { dir, git, scan } = fixture(t)
  writeFileSync(join(dir, 'staged.txt'), ['ghp', '_', 'B'.repeat(36)].join(''))
  git('add', 'staged.txt')
  writeFileSync(join(dir, 'staged.txt'), 'clean working tree')
  assert.equal(scan('--staged').status, 1)
})

test('allows placeholders and ignores an untracked local env file', t => {
  const { dir, scan } = fixture(t)
  writeFileSync(join(dir, '.gitignore'), '.env\n')
  writeFileSync(join(dir, '.env'), ['ghp', '_', 'C'.repeat(36)].join(''))
  writeFileSync(join(dir, 'example.txt'), 'API_KEY=your-api-key\nTOKEN=${TOKEN}\n')
  assert.equal(scan().status, 0)
})

test('blocks sensitive files forced into the index', t => {
  const { dir, git, scan } = fixture(t)
  writeFileSync(join(dir, '.env'), 'API_KEY=your-api-key')
  git('add', '.env')
  const result = scan('--staged')
  assert.equal(result.status, 1)
  assert.match(result.stdout + result.stderr, /sensitive-file/)
})

test('detects generic credentials, private keys and authenticated URLs', t => {
  const { dir, scan } = fixture(t)
  for (const value of [
    'API_KEY="' + 'D'.repeat(32) + '"',
    '-----BEGIN ' + 'PRIVATE KEY-----',
    'https://' + 'username:password' + '@example.com/path',
    'https://example.com/?access_token=' + 'E'.repeat(32),
  ]) {
    writeFileSync(join(dir, 'unsafe.txt'), value)
    const result = scan()
    assert.equal(result.status, 1)
    assert.equal((result.stdout + result.stderr).includes(value), false)
  }
})
