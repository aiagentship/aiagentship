'use client'

import { useEffect } from 'react'
import { SITE_DESCRIPTION, SITE_CAPABILITIES, SITE_CTA_URL, SITE_PACKAGES, SITE_PRO_URL, SITE_MAX_URL, SITE_CONSULTATION_URL } from '@/lib/site-content'
import { SERVICES } from '@/lib/services'

type WebMcpTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  execute: (input: Record<string, unknown>) => Promise<Record<string, unknown>>
}

type WebMcpNavigator = Navigator & {
  modelContext?: {
    registerTool?: (tool: WebMcpTool) => void
    provideContext?: (context: unknown) => void
  }
}

const COMPANY_BRAIN_URL = SITE_CTA_URL

const serviceCards = SERVICES.map((service, index) => ({ id: `service-${index + 1}`, title: service.title, description: service.description, category: service.category }))

const sectionMap = {
  about: '#about',
  systems: '#systems',
  services: '#services',
  pricing: '#pricing',
  faq: '#faq',
  contact: '#contact',
} as const

export function WebMcpRegistration() {
  useEffect(() => {
    const modelContext = (navigator as WebMcpNavigator).modelContext
    if (!modelContext) return

    const tools: WebMcpTool[] = [
      {
        name: 'get-site-overview',
        description: 'Return a concise overview of AI Agentship, Forward-Deployed Operators, and AI-native operations.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => ({
          name: 'AI Agentship',
          focus: 'Intelligent Systems',
          summary: SITE_DESCRIPTION,
          capabilities: SITE_CAPABILITIES,
          packages: SITE_PACKAGES,
          maxEnquiryUrl: SITE_MAX_URL,
          consultationUrl: SITE_CONSULTATION_URL,
          proUrl: SITE_PRO_URL,
          bookingUrl: COMPANY_BRAIN_URL,
        }),
      },
      {
        name: 'get-service-cards',
        description: 'Return Intelligent Systems service cards with an optional search filter.',
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string', description: 'Optional search or filter text.' } },
          additionalProperties: false,
        },
        execute: async ({ query }) => {
          const normalizedQuery = typeof query === 'string' ? query.trim().toLowerCase() : ''
          const cards = normalizedQuery
            ? serviceCards.filter((card) => `${card.title} ${card.description} ${card.category}`.toLowerCase().includes(normalizedQuery))
            : serviceCards
          return { cards, count: cards.length, bookingUrl: COMPANY_BRAIN_URL }
        },
      },
      {
        name: 'find-site-section',
        description: 'Return the URL for a public section of the AI Agentship website.',
        inputSchema: {
          type: 'object',
          properties: { section: { type: 'string', enum: Object.keys(sectionMap), description: 'The website section to open.' } },
          required: ['section'],
          additionalProperties: false,
        },
        execute: async ({ section }) => {
          const anchor = sectionMap[section as keyof typeof sectionMap]
          if (!anchor) throw new Error('Unknown section.')
          return { section, url: `${window.location.origin}/${anchor}` }
        },
      },
      {
        name: 'open-organization-booking',
        description: 'Show the free Forward Deployed Operator Workspace and return its resource link.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => {
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return { bookingUrl: COMPANY_BRAIN_URL, section: `${window.location.origin}/#contact`, message: 'Get the free Forward Deployed Operator Workspace on Whop. Subscribe to support or get the full pack through their Whop pages.' }
        },
      },
      {
        name: 'show-organization-faq',
        description: 'Open the FAQ about Intelligent Systems, dashboards, research, reporting, and human review.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => {
          document.querySelector('#faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return { url: `${window.location.origin}/#faq`, topics: ['Intelligent Systems', 'Dashboards', 'Research', 'Reporting', 'Company knowledge', 'Human review'] }
        },
      },
      {
        name: 'start-organization-conversation',
        description: 'Show AI Implementation Support details and return its enquiry URL.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => {
          document.querySelector('#max-call')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return { url: SITE_MAX_URL, bookingUrl: SITE_MAX_URL, message: 'Explore $500/month AI Implementation Support. You implement with guidance; custom development is scoped separately.' }
        },
      },
    ]

    const bookingElement = document.querySelector('[data-webmcp-action="open-organization-booking"]')
    bookingElement?.setAttribute('data-webmcp-tool', 'open-organization-booking')

    if (modelContext.registerTool) {
      tools.forEach((tool) => modelContext.registerTool?.(tool))
      return
    }

    modelContext.provideContext?.({ tools })
  }, [])

  return null
}
