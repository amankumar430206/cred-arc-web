import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { Timeline } from '@/components/ui/organisms/Timeline'
import { StatusBadge } from '@/components/ui/molecules/StatusBadge'

interface Props { params: Promise<{ id: string }> }

export default async function LeadDetailPage({ params }: Props) {
  const { id } = await params
  // TODO: fetch from API
  const lead = null as null | {
    id: string; name: string | null; mobile: string; status: string
    ref_source: string; utm_source: string | null; created_at: string
    utm_code: string | null; kft_status: string | null; token_valid_till: string | null
    audit: Array<{ id: string; action: string; actor: string; payload: Record<string, unknown>; created_at: string }>
  }

  if (!lead) {
    return (
      <div>
        <PageHeader title="Lead Detail" breadcrumbs={[{ label: 'Leads', href: '/admin/leads' }, { label: id }]} />
        <p className="text-sm text-muted-fg">Lead not found or data not yet loaded.</p>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title={lead.name ?? 'Unknown'}
        breadcrumbs={[{ label: 'Leads', href: '/admin/leads' }, { label: lead.name ?? id }]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Info card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-5 card-shadow">
            <h2 className="mb-4 text-sm font-semibold text-foreground">Lead Info</h2>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              {[
                ['Status', <StatusBadge key="s" status={lead.status} />],
                ['Mobile', <span key="m" className="font-mono">{lead.mobile}</span>],
                ['Source', lead.ref_source],
                ['UTM Source', lead.utm_source ?? '—'],
                ['Created', new Date(lead.created_at).toLocaleString('en-IN')],
                ['KFT UTM Code', lead.utm_code ?? '—'],
                ['KFT Status', lead.kft_status ?? '—'],
                ['Token Valid Till', lead.token_valid_till ? new Date(lead.token_valid_till).toLocaleString('en-IN') : '—'],
              ].map(([k, v]) => (
                <div key={String(k)}>
                  <dt className="text-xs text-muted-fg mb-0.5">{k}</dt>
                  <dd className="font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Audit trail */}
        <div className="rounded-2xl border border-border bg-surface p-5 card-shadow">
          <h2 className="mb-4 text-sm font-semibold text-foreground">Audit Trail</h2>
          {lead.audit?.length ? (
            <Timeline events={lead.audit} />
          ) : (
            <p className="text-xs text-muted-fg">No events yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
