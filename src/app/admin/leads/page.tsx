'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { FilterBar } from '@/components/ui/organisms/FilterBar'
import { DataTable, type Column } from '@/components/ui/organisms/DataTable'
import { StatusBadge } from '@/components/ui/molecules/StatusBadge'
import { useAdminLeads, type Lead } from '@/hooks/useAdminLeads'

const PAGE_SIZE = 20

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
  const [page, setPage] = useState(0)

  const { data, isLoading } = useAdminLeads({
    search: search || undefined,
    status: status || undefined,
    limit: PAGE_SIZE,
    offset: page * PAGE_SIZE,
  })

  const total = data?.pagination?.total ?? 0
  const totalPages = Math.ceil(total / PAGE_SIZE)
  const from = total === 0 ? 0 : page * PAGE_SIZE + 1
  const to = Math.min((page + 1) * PAGE_SIZE, total)

  function handleFilterChange(fn: () => void) {
    fn()
    setPage(0)
  }

  return (
    <div>
      <PageHeader title="Leads" description="All leads captured from onboarding" />

      <FilterBar
        search={search}
        onSearchChange={v => handleFilterChange(() => setSearch(v))}
        searchPlaceholder="Search by name or mobile…"
        hasActiveFilters={!!status}
        onReset={() => handleFilterChange(() => setStatus(''))}
        filters={
          <select
            value={status}
            onChange={e => handleFilterChange(() => setStatus(e.target.value))}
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
          data={data?.data ?? []}
          loading={isLoading}
          getRowId={r => r.id}
          onRowClick={r => router.push(`/admin/leads/${r.id}`)}
          emptyTitle="No leads yet"
          emptyDescription="Leads will appear here once customers visit the onboarding page."
        />
      </div>

      {/* Pagination */}
      {total > PAGE_SIZE && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-fg">
            {from}–{to} of {total.toLocaleString('en-IN')} leads
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => p - 1)}
              disabled={page === 0}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-fg hover:bg-surface-raised disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              // Show first, last, current ±1, with ellipsis
              const p = totalPages <= 7 ? i : (() => {
                if (i === 0) return 0
                if (i === 6) return totalPages - 1
                if (page <= 3) return i
                if (page >= totalPages - 4) return totalPages - 7 + i
                return page - 3 + i
              })()
              const isEllipsis = totalPages > 7 && ((i === 1 && p > 1) || (i === 5 && p < totalPages - 2))
              if (isEllipsis) return (
                <span key={i} className="flex h-8 w-8 items-center justify-center text-xs text-muted-fg">…</span>
              )
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-medium transition-colors ${
                    p === page
                      ? 'border-primary bg-primary text-white'
                      : 'border-border bg-surface text-foreground hover:bg-surface-raised'
                  }`}
                >
                  {p + 1}
                </button>
              )
            })}

            <button
              onClick={() => setPage(p => p + 1)}
              disabled={page >= totalPages - 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-fg hover:bg-surface-raised disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
