import { NextResponse } from "next/server"

const tools = [
  {
    name: "get-site-overview",
    description: "Return AI Agentship's focus, capabilities, and booking link.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get-service-cards",
    description: "Return AI-Native Organization Design service cards with an optional search filter.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Optional search or filter text." } },
      additionalProperties: false,
    },
  },
  {
    name: "find-site-section",
    description: "Return a deep link to a public section of the AI Agentship website.",
    inputSchema: {
      type: "object",
      properties: {
        section: { type: "string", enum: ["about", "systems", "services", "pricing", "faq", "contact"] },
      },
      required: ["section"],
      additionalProperties: false,
    },
  },
  {
    name: "open-organization-booking",
    description: "Open the Calendly booking area for an AI-Native Organization Design conversation.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "show-organization-faq",
    description: "Open the FAQ about AI-Native Organization Design, operating models, governance, and human-agent collaboration.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
]

export function GET() {
  return NextResponse.json({
    name: "AI Agentship",
    version: "1.0.0",
    description: "AI-Native Organization Design for companies where humans and AI agents work as one operating system.",
    homepage: "https://www.aiagentship.com/",
    tools,
  })
}
