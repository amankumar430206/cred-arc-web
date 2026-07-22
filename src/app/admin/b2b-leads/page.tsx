'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, Building2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { FilterBar } from '@/components/ui/organisms/FilterBar'
import { DataTable, type Column } from '@/components/ui/organisms/DataTable'
import { useB2BLeads, type B2BLead } from '@/hooks/useB2BLeads'

const PAGE_SIZE = 20

const STATUS_COLORS: Record<string, string> = {
  new:       'bg-primary-subtle text-primary',
  reviewing: 'bg-warning text-warning-fg',
  approved:  'bg-success text-success-fg',
  rejected:  'bg-danger text-danger-fg',
  on_hold:   'bg-surface-overlay text-muted-fg',
}

function StatusChip({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLORS[status] ?? 'bg-surface-overlay text-muted-fg'}`}>
      {status.replace(/_/g, ' ')}
    </span>
  )
}

function formatINR(n: number | null) {
  if (n == null) return '—'
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(1)}Cr`
  if (n >= 1_00_000) return `₹${(n / 1_00_000).toFixed(1)}L`
  return `₹${n.toLocaleString('en-IN')}`
}

const COLUMNS: Column<B2BLead>[] = [
  { key: 'company_name',   header: 'Company',    render: r => (
    <div>
      <p className="font-medium text-foreground">{r.company_name}</p>
      <p className="text-xs text-muted-fg">{r.industry}</p>
    </div>
  )},
  { key: 'director_name',  header: 'Director',   render: r => (
    <div>
      <p className="text-sm text-foreground">{r.director_name}</p>
      <p className="text-xs text-muted-fg font-mono">{r.mobile}</p>
    </div>
  )},
  { key: 'financing_type', header: 'Financing',  render: r => <span className="text-xs text-muted-fg">{r.financing_type ?? '—'}</span> },
  { key: 'required_amount', header: 'Required',  render: r => <span className="text-sm font-medium tabular">{formatINR(r.required_amount)}</span> },
  { key: 'annual_turnover', header: 'Turnover',  render: r => <span className="text-xs text-muted-fg tabular">{formatINR(r.annual_turnover)}</span> },
  { key: 'status',         header: 'Status',     render: r => <StatusChip status={r.status} /> },
  { key: 'created_at',     header: 'Applied',    sortable: true,
    render: r => <span className="text-xs text-muted-fg">{new Date(r.created_at).toLocaleDateString('en-IN')}</span> },
]

const STATUS_OPTIONS = ['new', 'reviewing', 'approved', 'rejected', 'on_hold']
const FINANCING_OPTIONS = [
  'Invoice Discounting', 'Working Capital Loan', 'Bill Discounting',
  'Purchase Order Financing', 'Overdraft / CC Limit',
]

export default function B2BLeadsPage() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [financing_type, setFinancingType] = useState('')
  const [page, setPage] = useState(0)

  const { data, isLoading } = useB2BLeads({
    search: search || undefined,
    status: status || undefined,
    financing_type: financing_type || undefined,
    limit: PAGE_SIZE,
    offset: page * PAGE_SIZE,
  })

  const total = data?.pagination?.total ?? 0
  const totalPages = Math.ceil(total / PAGE_SIZE)
  const from = total === 0 ? 0 : page * PAGE_SIZE + 1
  const to = Math.min((page + 1) * PAGE_SIZE, total)

  function reset(fn: () => void) { fn(); setPage(0) }

  return (
    <div>
      <PageHeader
        title="B2B Applications"
        description="Working capital and invoice discounting applications"
      />

      <FilterBar
        search={search}
        onSearchChange={v => reset(() => setSearch(v))}
        searchPlaceholder="Search company, director, mobile…"
        hasActiveFilters={!!status || !!financing_type}
        onReset={() => reset(() => { setStatus(''); setFinancingType('') })}
        filters={
          <div className="flex gap-2">
            <select
              value={status}
              onChange={e => reset(() => setStatus(e.target.value))}
              className="h-9 rounded border border-border bg-surface px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All statuses</option>
              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
            </select>
            <select
              value={financing_type}
              onChange={e => reset(() => setFinancingType(e.target.value))}
              className="h-9 rounded border border-border bg-surface px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All types</option>
              {FINANCING_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        }
      />

      <div className="mt-4">
        <DataTable
          columns={COLUMNS}
          data={data?.data ?? []}
          loading={isLoading}
          getRowId={r => r.id}
          onRowClick={r => router.push(`/admin/b2b-leads/${r.id}`)}
          emptyTitle="No applications yet"
          emptyDescription="Applications submitted via the Apply page will appear here."
        />
      </div>

      {total > PAGE_SIZE && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-fg">{from}–{to} of {total.toLocaleString('en-IN')} applications</p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => p - 1)}
              disabled={page === 0}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-fg hover:bg-surface-raised disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              const p = totalPages <= 7 ? i : (() => {
                if (i === 0) return 0; if (i === 6) return totalPages - 1
                if (page <= 3) return i; if (page >= totalPages - 4) return totalPages - 7 + i
                return page - 3 + i
              })()
              const isEllipsis = totalPages > 7 && ((i === 1 && p > 1) || (i === 5 && p < totalPages - 2))
              if (isEllipsis) return <span key={i} className="flex h-8 w-8 items-center justify-center text-xs text-muted-fg">…</span>
              return (
                <button key={p} onClick={() => setPage(p)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-medium transition-colors ${p === page ? 'border-primary bg-primary text-white' : 'border-border bg-surface text-foreground hover:bg-surface-raised'}`}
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
