import { NextRequest } from 'next/server'
import { proxyRequest } from '@/lib/apiProxy'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string; doc: string }> }) {
  const { id, doc } = await params
  return proxyRequest(req, `/v1/admin/b2b-leads/${id}/document/${doc}`, { forwardAuth: true })
}
