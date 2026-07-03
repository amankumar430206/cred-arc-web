import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

export interface Lead {
  id: string
  name: string | null
  mobile_masked: string
  status: string
  ref_source: string
  utm_source: string | null
  created_at: string
}

export interface LeadDetail extends Lead {
  mobile: string
  utm_code: string | null
  kft_status: string | null
  token_valid_till: string | null
  audit: Array<{
    id: string
    action: string
    actor: string
    payload: Record<string, unknown>
    created_at: string
  }>
}

interface LeadsResponse {
  data: Lead[]
  pagination: { total: number; limit: number; offset: number }
}

export function useAdminLeads(params: { search?: string; status?: string; limit?: number; offset?: number } = {}) {
  const qs = new URLSearchParams()
  if (params.search) qs.set('search', params.search)
  if (params.status) qs.set('status', params.status)
  if (params.limit)  qs.set('limit', String(params.limit))
  if (params.offset) qs.set('offset', String(params.offset))

  return useQuery<LeadsResponse>({
    queryKey: ['admin', 'leads', params],
    queryFn: () => apiClient(`/api/admin/leads?${qs}`, { auth: true }),
  })
}

export function useAdminLead(id: string) {
  return useQuery<{ data: LeadDetail }>({
    queryKey: ['admin', 'leads', id],
    queryFn: () => apiClient(`/api/admin/leads/${id}`, { auth: true }),
    enabled: !!id,
  })
}
