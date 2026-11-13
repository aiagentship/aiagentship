// Shared request helpers for the org-audit API routes: body parsing, IP,
// input caps and bot checks. Kept here so every route applies the same rules.

import type { NextRequest } from 'next/server'
import { parsePublicDomain, UnsafeDomainError } from '@/lib/org-audit/domain'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function clientIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local'
  )
}

export async function readJson(request: NextRequest): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json()
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

export type CreateInput = {
  domain: string
  email: string
  consent: boolean
  /** Timestamp the form was rendered, used for the bot check. */
  startedAt: number
  /** Optional pre-audit calibration answers. */
  team_size?: string
  primary_bottleneck?: string
  tool_stack?: string[]
}

/** Validate and cap everything a visitor can send us. */
export function parseCreateInput(body: Record<string, unknown> | null): CreateInput | { error: string } {
  if (!body) return { error: 'Invalid request.' }

  let domain: string
  try {
    domain = parsePublicDomain(body.domain).domain
  } catch (error) {
    if (error instanceof UnsafeDomainError) return { error: error.message }
    return { error: 'Enter a valid website URL, like yourcompany.com' }
  }

  const email = String(body.email ?? '').trim().toLowerCase().slice(0, 254)
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { error: 'Enter a valid email address so we can send your blueprint.' }
  }

  if (body.consent !== true) {
    return { error: 'Please confirm you agree to the privacy note before we start.' }
  }

  const startedAt = Number(body.startedAt)
  if (!Number.isFinite(startedAt) || startedAt <= 0 || startedAt > Date.now() + 60_000) {
    return { error: 'Please try the form again.' }
  }

  return {
    domain,
    email,
    consent: true,
    startedAt,
    ...(body.team_size ? { team_size: String(body.team_size).slice(0, 40) } : {}),
    ...(body.primary_bottleneck ? { primary_bottleneck: String(body.primary_bottleneck).slice(0, 80) } : {}),
    ...(Array.isArray(body.tool_stack)
      ? { tool_stack: body.tool_stack.map((t) => String(t).slice(0, 40)).filter(Boolean).slice(0, 6) }
      : {}),
  }
}

/** True when the submission arrived impossibly fast to be human. */
export function looksLikeBot(startedAt: number, minimumMs = 2_500): boolean {
  return Date.now() - startedAt < minimumMs
}
