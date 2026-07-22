import { NextRequest, NextResponse } from 'next/server'
import { proxyRequest } from '@/lib/apiProxy'

const API_URL = process.env.API_URL ?? 'http://localhost:3001'

async function fetchCount(path: string, headers: Record<string, string>): Promise<number> {
  try {
    const res = await fetch(`${API_URL}${path}`, { headers })
    if (!res.ok) return 0
    const json = await res.json()
    return json?.pagination?.total ?? 0
  } catch {
    return 0
  }
}

export async function GET(req: NextRequest) {
  const auth = req.headers.get('Authorization')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (auth) headers['Authorization'] = auth

  const b2bStatuses = ['new', 'reviewing', 'approved', 'rejected', 'on_hold']

  const [b2bTotal, ...b2bStatusCounts] = await Promise.all([
    fetchCount('/v1/admin/b2b-leads?limit=1', headers),
    ...b2bStatuses.map(s => fetchCount(`/v1/admin/b2b-leads?limit=1&status=${s}`, headers)),
  ])

  const b2bCounts: Record<string, number> = {}
  b2bStatuses.forEach((s, i) => {
    b2bCounts[`b2b_${s}`] = b2bStatusCounts[i]
  })

  return NextResponse.json({
    data: {
      b2b_total: b2bTotal,
      ...b2bCounts,
    },
  })
}
