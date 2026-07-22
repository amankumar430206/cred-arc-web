import { NextRequest } from 'next/server'
import { proxyRequest } from '@/lib/apiProxy'

export async function GET(req: NextRequest) {
  return proxyRequest(req, '/v1/admin/b2b-leads', { forwardAuth: true })
}
