import { NextRequest, NextResponse } from 'next/server'
import { get } from '@vercel/blob'

export const runtime = 'nodejs'

// Streams a privately stored blueprint PDF for the link in the confirmation email.
export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path') || ''
  if (!path.startsWith('blueprints/') || path.includes('..')) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  }
  try {
    const found = await get(path, { access: 'private', useCache: false })
    if (!found || found.statusCode !== 200) {
      return NextResponse.json({ error: 'Not found.' }, { status: 404 })
    }
    const contentType = (found.blob && found.blob.contentType) || 'application/pdf'
    return new NextResponse(found.stream, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': 'inline; filename="Service-as-Software-Blueprint.pdf"',
        'Cache-Control': 'private, no-store',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  }
}