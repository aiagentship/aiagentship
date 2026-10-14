# SEO and Agent Discovery Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement task-by-task.

**Goal:** A discoverable human and agent website with accurate SEO, answer content, and working WebMCP navigation.
**Architecture:** Shared public catalog drives HTML, metadata, schema, markdown, and WebMCP descriptors. Browser-only registration uses the supported runtime with bounded validated inputs.
**Tech Stack:** Next.js 16, React 19, TypeScript, installed MCP-B runtime, Playwright.
**Spec:** docs/superpowers/specs/2026-10-14-agent-discovery-design.md

## Global Constraints
Preserve public tool names, commercial copy/prices/links, liquid glass design, and credential policy. Only public data is exposed. Use https://www.aiagentship.com as canonical origin.

## Review Focus
Unknown guide paths must 404; invalid tool inputs must return an error without navigation; React cleanup must not duplicate tools; missing native WebMCP must preserve the human page; markdown and HTML requests must not contaminate each other through caching.

### Task 1: Shared discovery and SEO catalog
- [x] Write failing browser assertions for fragment-free sitemap, agents guide, full content, schema, and AI index.
- [x] Build lib/site-discovery.ts, lib/site-guides.ts, and shared structured data; update metadata, social card, robots, sitemap, and public resource routes.
- [x] Verify canonical, schema, price, and content parity.

### Task 2: Human-readable answer content
- [x] Add /guides and /guides/[slug] pages with canonical metadata and structured content, plus /agents.
- [x] Add normal navigation and footer links; scope homepage anchors correctly from inner pages.
- [x] Verify guide HTML, markdown, related links, and 404 behavior.

### Task 3: Working WebMCP
- [x] Write a failing integration test that uses the actual browser context to list and execute tools.
- [x] Build lib/webmcp-tools.ts with shared descriptors, validation, search, plan info, approved action destinations, and visible navigation.
- [x] Mount browser-only runtime registration globally, handle cleanup, and align manifests. Verify invalid inputs and lifecycle behavior.

### Task 4: Audit and publication
- [x] Add a repeatable discovery audit command and document operation and limitations.
- [x] Run credential checks, production build, discovery/browser tests and existing UI regressions.
- [x] Review the whole change and prepare GitHub/Vercel publication and live resource/tool verification.

## Execution ledger
Planning: reference docs reviewed; current implementation advertises a server MCP transport that does not exist and uses navigator registration while current package docs use document. Correct these claims and test actual execution. User requested implementation; continue through publication under the existing website authorization.

Implementation: shared discovery catalog, six canonical content pages, human GET search, twelve validated WebMCP tools, and browser manifests are implemented. Initial production build passed. Acceptance tests proved real tool execution, navigation, and invalid-input handling; a route-readiness assertion was corrected after a full-page link reload. Navbar now uses Next Link, and the test waits for tool readiness after navigation. MCP-B upgraded to 6.0.2 for object-input execution. Fresh-context code review found no material findings. Final build/audit/browser regression verification remains.

Verification: production build passed; credential scan passed; five unit tests passed; final complete Playwright run passed 41 tests with four applicability skips across desktop, mobile, and reduced motion. Actual getTools/executeTool calls, input errors, manifest parity, CTA focus, route transitions, JavaScript-free search, social image dimensions, and the executable discovery audit passed. Desktop/mobile guide screenshots reviewed. Independent review found no material findings. Release step: publish the branch through GitHub/Vercel and verify the live public audit and browser tools before the final delivery message.
