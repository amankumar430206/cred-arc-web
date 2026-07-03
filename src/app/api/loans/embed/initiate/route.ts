import { NextRequest } from 'next/server'
import { proxyRequest } from '@/lib/apiProxy'

export async function POST(req: NextRequest) {
  return proxyRequest(req, '/v1/loans/embed/initiate')
}
