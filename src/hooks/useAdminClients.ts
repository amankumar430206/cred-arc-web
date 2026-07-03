import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

export interface Client {
  id: string
  name: string
  type: 'lender' | 'platform'
  created_at: string
}

interface ClientsResponse {
  data: Client[]
}

export function useAdminClients() {
  return useQuery<ClientsResponse>({
    queryKey: ['admin', 'clients'],
    queryFn: () => apiClient('/api/admin/clients', { auth: true }),
  })
}
