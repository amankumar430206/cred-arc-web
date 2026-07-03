import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

export interface KftSession {
  id: string
  lead_id: string
  lead_name: string | null
  utm_code: string | null
  token_valid_till: string | null
  status: string
  created_at: string
}

interface SessionsResponse {
  data: KftSession[]
}

export function useAdminSessions() {
  return useQuery<SessionsResponse>({
    queryKey: ['admin', 'kft-sessions'],
    queryFn: () => apiClient('/api/admin/kft-sessions', { auth: true }),
  })
}
