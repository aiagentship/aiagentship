import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({ name: 'AI Agentship', description: 'A governed Knowledge System that trains AI agents on how organizations operate.', url: 'https://aiagentship.com/', version: '1.0.0', capabilities: { streaming: false, pushNotifications: false }, skills: [{ id: 'agent-training', name: 'Train AI agents', description: 'Encode organizational rules, workflows, and decision trees for reliable execution.' }, { id: 'agentops-governance', name: 'Govern AgentOps', description: 'Design governed connections between agents and organizational tools.' }], documentationUrl: 'https://aiagentship.com/developers', contactUrl: 'https://aiagentship.com/#contact' })
}
