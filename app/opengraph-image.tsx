import { ImageResponse } from 'next/og'

export const alt = 'AI Agentship, AI-Native Apps for service firms: internal, external and agent apps on a decision foundation.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const LOGO_URL = 'https://www.aiagentship.com/logo.png'

/** Inline the logo as a data URI; skip it rather than fail the whole image. */
async function loadLogo(): Promise<string | null> {
  try {
    const response = await fetch(LOGO_URL)
    if (!response.ok) return null
    const bytes = Buffer.from(await response.arrayBuffer())
    return `data:image/png;base64,${bytes.toString('base64')}`
  } catch {
    return null
  }
}

export default async function Image() {
  const logo = await loadLogo()
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: '64px',
          background: 'linear-gradient(135deg, #F6F3EC, #ECE7DA)',
          color: '#16211F',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 32, color: '#0F3D3E' }}>
          {logo ? <img src={logo} width={52} height={52} style={{ borderRadius: 26 }} /> : null}
          <span style={{ fontWeight: 700 }}>AI Agentship</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 1020 }}>
            AI-Native Operations for document-heavy firms.
          </div>
          <div style={{ display: 'flex', fontSize: 30, lineHeight: 1.4, color: '#55665F' }}>
            Agent-led document operations, file management and decision intelligence, in your own infrastructure.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#0F3D3E' }}>
          Free AI-Native Ops Diagnostics · aiagentship.com
        </div>
      </div>
    ),
    size,
  )
}
