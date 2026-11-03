import { ImageResponse } from 'next/og'
export const alt = 'AI Agentship builds research intelligence systems for business research teams.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: '64px', background: 'linear-gradient(135deg, #f4e7d9, #faf7f1)', color: '#29231e', fontFamily: 'sans-serif' }}><div style={{ display: 'flex', fontSize: 30, color: '#a34e30' }}>AI Agentship</div><div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}><div style={{ display: 'flex', fontSize: 62, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>Research intelligence systems for business teams.</div><div style={{ display: 'flex', fontSize: 30, lineHeight: 1.4 }}>For agencies, consultancies, recruitment firms, and GTM teams.</div></div><div style={{ display: 'flex', fontSize: 25 }}>Approved sources / Evidence / Expert review</div></div>, size)
}
