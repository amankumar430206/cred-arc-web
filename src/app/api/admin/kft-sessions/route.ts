import { NextRequest } from 'next/server'
import { proxyRequest } from '@/lib/apiProxy'

export async function GET(req: NextRequest) {
  return proxyRequest(req, '/v1/admin/kft-sessions', { forwardAuth: true })
}
