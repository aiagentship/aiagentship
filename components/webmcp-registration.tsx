'use client'

import { useEffect } from 'react'

type WebMcpNavigator = Navigator & {
  modelContext?: {
    registerTool?: (tool: {
      name: string
      description: string
      inputSchema: Record<string, unknown>
      execute: (input: Record<string, unknown>) => Promise<Record<string, unknown>>
    }) => void
    provideContext?: (context: unknown) => void
  }
}

const JOTFORM_AGENT_URL = 'https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup'

const serviceCards = [
  { id: 'operating-model', title: 'AI-Native Operating Model Design', description: 'Design roles, team topology, work allocation, workflows, decision rights, and human-agent governance.', category: 'Organization Design' },
  { id: 'workflow-decision', title: 'Workflow & Decision Design', description: 'Make responsibilities, handoffs, escalation, and human-agent collaboration explicit.', category: 'Organization Design' },
  { id: 'organization-advisory', title: 'AI-Native Organization Advisory', description: 'Support leaders moving from traditional operating models to human-agent organizations.', category: 'Advisory' },
] as const

const sectionMap = {
  about: '#about',
  systems: '#systems',
  services: '#services',
  pricing: '#pricing',
  faq: '#faq',
  contact: '#calendly',
} as const

export function WebMcpRegistration() {
  useEffect(() => {
    const modelContext = (navigator as WebMcpNavigator).modelContext
    if (!modelContext) return

    const tools = [
      {
        name: 'get-site-overview',
        description: 'Return a concise overview of AI Agentship and its AI-Native Organization Design work.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => ({
          name: 'AI Agentship',
          focus: 'AI-Native Organization Design',
          summary: 'Design operating models where humans and AI agents work as one system.',
          capabilities: ['Operating model design', 'Human-agent team topology', 'Decision rights and governance', 'Workflow and work allocation design', 'MCP and tool architecture'],
          bookingUrl: JOTFORM_AGENT_URL,
        }),
      },
      {
        name: 'get-service-cards',
        description: 'Return AI-Native Organization Design service cards with an optional search filter.',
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
          return { cards, count: cards.length, bookingUrl: JOTFORM_AGENT_URL }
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
        description: 'Open the Calendly booking area for a conversation about building a custom AI harness.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => {
          document.querySelector('#calendly')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return { bookingUrl: JOTFORM_AGENT_URL, section: `${window.location.origin}/#calendly`, message: 'The Calendly booking area is ready. Choose an available time to continue.' }
        },
      },
      {
        name: 'show-organization-faq',
        description: 'Open the FAQ section with answers about AI-Native Organization Design, operating models, governance, and human-agent collaboration.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => {
          document.querySelector('#faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return { url: `${window.location.origin}/#faq`, topics: ['AI-Native Organization Design', 'Operating models', 'Decision rights', 'Human-agent collaboration', 'MCP and tools'] }
        },
      },
      {
        name: 'start-organization-conversation',
        description: 'Start a conversation about building a custom AI harness by taking the visitor to the booking area.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => {
          document.querySelector('#calendly')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return { url: `${window.location.origin}/#calendly`, bookingUrl: JOTFORM_AGENT_URL, message: 'Visit the booking area to schedule a conversation.' }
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
