import { NextRequest, NextResponse } from 'next/server'

const API_URL = process.env.API_URL ?? 'http://localhost:3001'

export async function GET(req: NextRequest) {
  const auth = req.headers.get('Authorization')
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (auth) headers['Authorization'] = auth

  const statuses = ['captured', 'otp_sent', 'otp_verified', 'kft_redirected', 'completed', 'dropped']

  // Fetch total leads + per-status counts in parallel
  const [totalRes, ...statusRes] = await Promise.all([
    fetch(`${API_URL}/v1/admin/leads?limit=1`, { headers }),
    ...statuses.map(s => fetch(`${API_URL}/v1/admin/leads?limit=1&status=${s}`, { headers })),
  ])

  if (!totalRes.ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: totalRes.status })
  }

  const totalJson = await totalRes.json()
  const statusJsons = await Promise.all(statusRes.map(r => r.json()))

  const counts: Record<string, number> = {}
  statuses.forEach((s, i) => {
    counts[s] = statusJsons[i]?.pagination?.total ?? 0
  })

  return NextResponse.json({
    data: {
      total: totalJson?.pagination?.total ?? 0,
      ...counts,
    },
  })
}
