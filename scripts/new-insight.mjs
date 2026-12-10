import fs from 'node:fs'
import path from 'node:path'

const title = process.argv.slice(2).join(' ').trim()
if (!title) {
  console.error('Usage: npm run new:insight -- "Post title"')
  process.exit(1)
}

const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80)
const dir = path.join(process.cwd(), 'content', 'insights')
const file = path.join(dir, `${slug}.md`)
const date = new Date().toISOString().slice(0, 10)

if (fs.existsSync(file)) {
  console.error(`Already exists: content/insights/${slug}.md`)
  process.exit(1)
}

fs.mkdirSync(dir, { recursive: true })
fs.writeFileSync(file, `---
title: "${title.replace(/"/g, '\\"')}"
description: ""
date: "${date}"
category: "Operations"
tags: []
author: "AI Agentship"
---

## Quick answer

One or two sentences that answer the question directly.

## Why this matters

The business problem, in the reader's words.

## What good looks like

The operating mechanism, with a concrete example.

## Next step

Point to one diagnostic and one pillar page.
`)

console.log(`Created content/insights/${slug}.md`)
