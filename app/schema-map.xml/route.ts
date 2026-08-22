import { NextResponse } from 'next/server'

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?><schemaMap xmlns="https://nlweb.ai/schema-map"><feed url="https://aiagentship.com/.well-known/ai-catalog.json" type="application/json"/><feed url="https://aiagentship.com/llms.txt" type="text/markdown"/></schemaMap>`
  return new NextResponse(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
