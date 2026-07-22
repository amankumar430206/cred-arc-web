import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

interface DashboardStats {
  b2b_total: number
  b2b_new: number
  b2b_reviewing: number
  b2b_approved: number
  b2b_rejected: number
  b2b_on_hold: number
}

export function useAdminDashboard() {
  return useQuery<{ data: DashboardStats }>({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => apiClient('/api/admin/dashboard', { auth: true }),
    refetchInterval: 60_000,
  })
}
