import { NextRequest, NextResponse } from 'next/server'

const API_URL = process.env.API_URL ?? 'http://localhost:3001'

export async function proxyRequest(
  req: NextRequest,
  backendPath: string,
  opts: { forwardAuth?: boolean } = {}
): Promise<NextResponse> {
  const url = `${API_URL}${backendPath}`
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (opts.forwardAuth) {
    const auth = req.headers.get('Authorization')
    if (auth) headers['Authorization'] = auth
  }

  let body: string | undefined
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    try { body = await req.text() } catch { /* empty body */ }
  }

  // Forward query params
  const searchParams = req.nextUrl.searchParams.toString()
  const fullUrl = searchParams ? `${url}?${searchParams}` : url

  const res = await fetch(fullUrl, {
    method: req.method,
    headers,
    body,
  })

  const json = await res.json().catch(() => ({}))
  return NextResponse.json(json, { status: res.status })
}
