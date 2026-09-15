'use client'

import { useEffect } from 'react'

export function WebMcpRegistration() {
  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: { provideContext: (context: unknown) => void } }).modelContext
    if (!modelContext?.provideContext) return

    modelContext.provideContext({
      tools: [
        {
          name: 'list_ai_agentship_capabilities',
          description: 'Explain how AI Agentship designs AI-native organizations where humans and AI agents work as one operating system.',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          execute: async () => ({ capabilities: ['AI-native organization design', 'operating model design', 'agent team topology', 'decision rights and governance', 'human-agent collaboration'] }),
        },
        {
          name: 'find_ai_agentship_section',
          description: 'Locate a public section of the AI Agentship website.',
          inputSchema: { type: 'object', properties: { section: { type: 'string', enum: ['about', 'how-it-works', 'pricing', 'contact'] } }, required: ['section'], additionalProperties: false },
          execute: async ({ section }: { section: string }) => ({ url: `https://aiagentship.com/#${section}` }),
        },
        {
          name: 'start_ai_agentship_contact',
          description: 'Start a conversation about designing an AI-native organization.',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          execute: async () => ({ url: 'https://aiagentship.com/#contact', message: 'Visit the contact section to start a conversation.' }),
        },
      ],
    })
  }, [])

  return null
}
