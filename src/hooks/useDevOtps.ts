import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

export interface DevOtp {
  mobile: string
  code: string
  leadId: string
  expiresAt: string
  createdAt: string
}

export function useDevOtps() {
  return useQuery<{ data: DevOtp[] }>({
    queryKey: ['dev', 'otps'],
    queryFn: () => apiClient('/api/admin/dev/otps', { auth: true }),
    refetchInterval: 3000,
    enabled: process.env.NODE_ENV !== 'production',
  })
}
