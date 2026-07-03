'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { FilterBar } from '@/components/ui/organisms/FilterBar'
import { DataTable, type Column } from '@/components/ui/organisms/DataTable'
import { StatusBadge } from '@/components/ui/molecules/StatusBadge'

interface Lead {
  id: string
  name: string | null
  mobile_masked: string
  status: string
  ref_source: string
  utm_source: string | null
  created_at: string
}

const COLUMNS: Column<Lead>[] = [
  { key: 'name',          header: 'Name',    render: r => r.name ?? '—' },
  { key: 'mobile_masked', header: 'Mobile',  className: 'font-mono text-xs' },
  { key: 'status',        header: 'Status',  render: r => <StatusBadge status={r.status} /> },
  { key: 'ref_source',    header: 'Source',  render: r => <span className="text-xs text-muted-fg">{r.ref_source}</span> },
  { key: 'utm_source',    header: 'UTM',     render: r => <span className="text-xs text-muted-fg">{r.utm_source ?? '—'}</span> },
  {
    key: 'created_at', header: 'Created', sortable: true,
    render: r => <span className="text-xs text-muted-fg">{new Date(r.created_at).toLocaleString('en-IN')}</span>,
  },
]

const STATUS_OPTIONS = ['captured', 'otp_sent', 'otp_verified', 'kft_redirected', 'completed', 'dropped']

export default function LeadsPage() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')

  // TODO: replace with real TanStack Query fetch
  const data: Lead[] = []
  const loading = false

  return (
    <div>
      <PageHeader title="Leads" description="All leads captured from onboarding" />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name…"
        hasActiveFilters={!!status}
        onReset={() => setStatus('')}
        filters={
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="h-9 rounded border border-border bg-surface px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map(s => (
              <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
            ))}
          </select>
        }
      />

      <div className="mt-4">
        <DataTable
          columns={COLUMNS}
          data={data}
          loading={loading}
          getRowId={r => r.id}
          onRowClick={r => router.push(`/admin/leads/${r.id}`)}
          emptyTitle="No leads yet"
          emptyDescription="Leads will appear here once customers visit the onboarding page."
        />
      </div>
    </div>
  )
}
