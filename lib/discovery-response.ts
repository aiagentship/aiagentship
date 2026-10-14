export function discoveryText(body: string, type = 'text/plain') {
  return new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'public, max-age=300, stale-while-revalidate=600' } })
}
export function discoveryJson(body: unknown) {
  return Response.json(body, { headers: { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=600' } })
}
