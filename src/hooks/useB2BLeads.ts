import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

export interface B2BLead {
  id: string
  company_name: string
  industry: string
  incorporation_date: string
  gst_number: string | null
  director_name: string
  mobile: string
  email: string
  id_type: string | null
  client_count: number | null
  invoices_per_month: number | null
  avg_billing_cycle_days: number | null
  avg_bill_value: number | null
  annual_turnover: number | null
  required_amount: number | null
  financing_type: string | null
  incorporation_cert_name: string | null
  company_deck_name: string | null
  status: 'new' | 'reviewing' | 'approved' | 'rejected' | 'on_hold'
  admin_notes: string | null
  created_at: string
  updated_at: string
}

export interface B2BLeadDetail extends B2BLead {
  id_number: string | null
  incorporation_cert: { name: string; size: number; type: string } | null
  company_deck: { name: string; size: number; type: string } | null
}

interface UseB2BLeadsParams {
  search?: string
  status?: string
  financing_type?: string
  limit?: number
  offset?: number
}

export function useB2BLeads(params: UseB2BLeadsParams = {}) {
  const sp = new URLSearchParams()
  if (params.search) sp.set('search', params.search)
  if (params.status) sp.set('status', params.status)
  if (params.financing_type) sp.set('financing_type', params.financing_type)
  if (params.limit !== undefined) sp.set('limit', String(params.limit))
  if (params.offset !== undefined) sp.set('offset', String(params.offset))

  return useQuery({
    queryKey: ['admin', 'b2b-leads', params],
    queryFn: () =>
      apiClient<{ data: B2BLead[]; pagination: { total: number; limit: number; offset: number } }>(
        `/api/admin/b2b-leads?${sp}`, { auth: true }
      ),
  })
}

export function useB2BLead(id: string) {
  return useQuery({
    queryKey: ['admin', 'b2b-leads', id],
    queryFn: async () => {
      const json = await apiClient<{ data: B2BLeadDetail }>(`/api/admin/b2b-leads/${id}`, { auth: true })
      return json.data
    },
    enabled: !!id,
  })
}
