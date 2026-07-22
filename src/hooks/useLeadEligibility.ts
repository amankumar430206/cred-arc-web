import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/apiClient'

export interface EligibilityFailure {
  rule: string
  label: string
  reason: string
}

export interface EligibilityCheck {
  id: string
  status: 'eligible' | 'ineligible' | 'error'
  score: number | null
  failures: EligibilityFailure[]
  checked_at: string
}

export function useLeadEligibility(leadId: string) {
  return useQuery<{ data: EligibilityCheck[] }>({
    queryKey: ['admin', 'leads', leadId, 'eligibility'],
    queryFn: () => apiClient(`/api/admin/leads/${leadId}/eligibility`, { auth: true }),
    enabled: !!leadId,
  })
}
