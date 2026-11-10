// Server-Sent Events helper for the org-audit flow.
// The whole research (or blueprint) run stays inside ONE request so progress
// and results land on the same instance that computed them.

import { NextResponse } from 'next/server'

export type SSEResponse = {
  response: NextResponse
  send: (event: string, data: unknown) => void
  close: () => void
}

/** Create an SSE response whose writer is available before the handler starts. */
export function createSSEResponse(): SSEResponse {
  let enqueue: ((chunk: Uint8Array) => void) | null = null
  let closeController: (() => void) | null = null

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    start(controller) {
      enqueue = (chunk) => {
        try {
          controller.enqueue(chunk)
        } catch {
          // Client disconnected.
        }
      }
      closeController = () => {
        try {
          controller.close()
        } catch {
          // Already closed.
        }
      }
    },
  })

  const response = new NextResponse(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  })

  return {
    response,
    send: (event, data) => enqueue?.(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)),
    close: () => closeController?.(),
  }
}
