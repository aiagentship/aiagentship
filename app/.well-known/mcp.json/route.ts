import { NextResponse } from "next/server"

const tools = [
  {
    name: "get-site-overview",
    description: "Return AI Agentship's focus, capabilities, and booking link.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get-service-cards",
    description: "Return Intelligent Systems service cards with an optional search filter.",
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
    description: "Show the contact section and return the free Forward Deployed Operator Workspace link.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "show-organization-faq",
    description: "Open the FAQ about Intelligent Systems, dashboards, research, reporting, and human review.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
]

export function GET() {
  return NextResponse.json({
    name: "AI Agentship",
    version: "1.0.0",
    description: "AI implementation for founders and operators: systems packs, guided support, and intelligent systems for research, reporting, dashboards, and operations.",
    homepage: "https://www.aiagentship.com/",
    tools,
  })
}
