import { ImageResponse } from 'next/og'
export const alt = 'AI Agentship builds agentic research systems for firms that sell expertise.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: '64px', background: 'linear-gradient(135deg, #f4e7d9, #faf7f1)', color: '#29231e', fontFamily: 'sans-serif' }}><div style={{ display: 'flex', fontSize: 30, color: '#a34e30' }}>AI Agentship</div><div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}><div style={{ display: 'flex', fontSize: 66, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>Agentic research systems</div><div style={{ display: 'flex', fontSize: 30, lineHeight: 1.4 }}>For firms that sell expertise</div></div><div style={{ display: 'flex', fontSize: 25 }}>Sourced evidence · Draft briefs · Expert approval</div></div>, size)
}
