import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

export interface KftSession {
  id: string
  utm_code: string
  token_valid_till: string
  consent_given: boolean
  consent_at: string | null
  status: string
  created_at: string
}

export function useLeadSessions(leadId: string) {
  return useQuery<{ data: KftSession[] }>({
    queryKey: ['admin', 'leads', leadId, 'sessions'],
    queryFn: () => apiClient(`/api/admin/leads/${leadId}/sessions`, { auth: true }),
    enabled: !!leadId,
    refetchInterval: (query) => {
      const sessions = query.state.data?.data ?? []
      const hasActive = sessions.some(s => s.status === 'redirected')
      return hasActive ? 15000 : false
    },
  })
}
