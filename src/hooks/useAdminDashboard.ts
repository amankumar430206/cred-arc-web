import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

interface DashboardStats {
  total: number
  captured: number
  otp_sent: number
  otp_verified: number
  kft_redirected: number
  completed: number
  dropped: number
}

export function useAdminDashboard() {
  return useQuery<{ data: DashboardStats }>({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => apiClient('/api/admin/dashboard', { auth: true }),
    refetchInterval: 60_000,
  })
}
