import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { DataTable, type Column } from '@/components/ui/organisms/DataTable'
import { Badge } from '@/components/ui/atoms/Badge'

interface KftSession {
  id: string
  lead_id: string
  lead_name: string | null
  utm_code: string | null
  token_valid_till: string | null
  status: string
  created_at: string
}

const COLUMNS: Column<KftSession>[] = [
  { key: 'lead_name',       header: 'Lead',     render: r => r.lead_name ?? '—' },
  { key: 'utm_code',        header: 'UTM Code', className: 'font-mono text-xs', render: r => r.utm_code ?? '—' },
  { key: 'status',          header: 'Status',   render: r => <Badge variant={r.status === 'redirected' ? 'warning' : r.status === 'completed' ? 'success' : 'default'}>{r.status}</Badge> },
  { key: 'token_valid_till', header: 'Token Expires', render: r => r.token_valid_till ? <span className="text-xs text-muted-fg">{new Date(r.token_valid_till).toLocaleString('en-IN')}</span> : '—' },
  { key: 'created_at',      header: 'Created',  sortable: true, render: r => <span className="text-xs text-muted-fg">{new Date(r.created_at).toLocaleString('en-IN')}</span> },
]

export default function SessionsPage() {
  const data: KftSession[] = []
  const loading = false

  return (
    <div>
      <PageHeader title="KFT Sessions" description="Active and recent KFT loan journey sessions" />
      <DataTable
        columns={COLUMNS}
        data={data}
        loading={loading}
        getRowId={r => r.id}
        emptyTitle="No active sessions"
        emptyDescription="Sessions appear once customers start the loan journey."
      />
    </div>
  )
}
