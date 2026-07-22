import { NextRequest } from 'next/server'
import { proxyRequest } from '@/lib/apiProxy'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return proxyRequest(req, `/v1/admin/b2b-leads/${id}/status`, { forwardAuth: true })
}
