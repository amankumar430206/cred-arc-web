import { Badge, type BadgeProps } from '../atoms/Badge'

type LeadStatus = 'captured' | 'otp_sent' | 'otp_verified' | 'kft_redirected' | 'completed' | 'dropped'

const STATUS_MAP: Record<LeadStatus, { label: string; variant: BadgeProps['variant'] }> = {
  captured:       { label: 'Captured',     variant: 'default'  },
  otp_sent:       { label: 'OTP Sent',     variant: 'primary'  },
  otp_verified:   { label: 'OTP Verified', variant: 'primary'  },
  kft_redirected: { label: 'Redirected',   variant: 'warning'  },
  completed:      { label: 'Completed',    variant: 'success'  },
  dropped:        { label: 'Dropped',      variant: 'danger'   },
}

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const config = STATUS_MAP[status as LeadStatus] ?? { label: status, variant: 'default' as const }
  return <Badge variant={config.variant} className={className}>{config.label}</Badge>
}
