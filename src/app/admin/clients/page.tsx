'use client'
import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { DataTable, type Column } from '@/components/ui/organisms/DataTable'
import { Button } from '@/components/ui/atoms/Button'
import { Plus } from 'lucide-react'

interface Client {
  id: string
  name: string
  type: 'lender' | 'platform'
  created_at: string
}

const COLUMNS: Column<Client>[] = [
  { key: 'name', header: 'Name', render: r => <span className="font-medium">{r.name}</span> },
  { key: 'type', header: 'Type',  render: r => <span className="capitalize text-xs text-muted-fg">{r.type}</span> },
  {
    key: 'created_at', header: 'Added', sortable: true,
    render: r => <span className="text-xs text-muted-fg">{new Date(r.created_at).toLocaleString('en-IN')}</span>,
  },
]

export default function ClientsPage() {
  const data: Client[] = []
  const loading = false

  return (
    <div>
      <PageHeader
        title="Clients"
        description="NBFCs and partners onboarded onto CredArc"
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Add Client
          </Button>
        }
      />
      <DataTable
        columns={COLUMNS}
        data={data}
        loading={loading}
        getRowId={r => r.id}
        emptyTitle="No clients yet"
        emptyDescription="Add your first NBFC or partner client."
      />
    </div>
  )
}
