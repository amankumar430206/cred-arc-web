'use client'
import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Building2, User, BarChart3, Banknote, FileText, Download } from 'lucide-react'
import { useB2BLead } from '@/hooks/useB2BLeads'
import { useAuthStore } from '@/store/auth'
import { apiClient } from '@/lib/apiClient'
import { useQueryClient } from '@tanstack/react-query'

const STATUS_COLORS: Record<string, string> = {
  new:       'bg-primary-subtle text-primary border-primary/30',
  reviewing: 'bg-warning text-warning-fg border-yellow-300',
  approved:  'bg-success text-success-fg border-green-300',
  rejected:  'bg-danger text-danger-fg border-red-300',
  on_hold:   'bg-surface-overlay text-muted-fg border-border',
}
const STATUS_OPTIONS = ['new', 'reviewing', 'approved', 'rejected', 'on_hold']

function formatINR(n: number | null | undefined) {
  if (n == null) return '—'
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`
  if (n >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`
  return `₹${n.toLocaleString('en-IN')}`
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-muted-fg">{label}</p>
      <p className="mt-0.5 text-sm text-foreground">{value ?? '—'}</p>
    </div>
  )
}

function Section({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 card-shadow">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-subtle">
          <Icon className="h-3.5 w-3.5 text-primary" />
        </div>
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">{children}</div>
    </div>
  )
}

export default function B2BLeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const token = useAuthStore(s => s.token)
  const qc = useQueryClient()
  const { data: lead, isLoading } = useB2BLead(id)

  const [status, setStatus] = useState<string>('')
  const [notes, setNotes] = useState<string>('')
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  const currentStatus = status || lead?.status || 'new'

  const saveStatus = async () => {
    setSaving(true)
    setSaveMsg('')
    try {
      await apiClient(`/api/admin/b2b-leads/${id}/status`, {
        method: 'PATCH',
        auth: true,
        body: { status: currentStatus, admin_notes: notes || lead?.admin_notes || '' },
      })
      await qc.invalidateQueries({ queryKey: ['admin', 'b2b-leads'] })
      setSaveMsg('Saved')
      setTimeout(() => setSaveMsg(''), 2000)
    } catch {
      setSaveMsg('Error saving')
    } finally {
      setSaving(false)
    }
  }

  const downloadDoc = async (doc: 'incorporation_cert' | 'company_deck') => {
    const json = await apiClient<{ data: { name: string; type: string; data: string } }>(`/api/admin/b2b-leads/${id}/document/${doc}`, { auth: true })
    if (!json.data?.data) return
    const a = document.createElement('a')
    a.href = `data:${json.data.type};base64,${json.data.data}`
    a.download = json.data.name
    a.click()
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary" />
      </div>
    )
  }

  if (!lead) {
    return <div className="py-16 text-center text-muted-fg">Lead not found</div>
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start gap-3">
        <button
          onClick={() => router.push('/admin/b2b-leads')}
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface hover:bg-surface-raised transition-colors"
        >
          <ArrowLeft className="h-4 w-4 text-muted-fg" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-foreground">{lead.company_name}</h1>
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLORS[lead.status]}`}>
              {lead.status.replace(/_/g, ' ')}
            </span>
          </div>
          <p className="mt-0.5 text-sm text-muted-fg">{lead.industry} · Applied {new Date(lead.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

        {/* Main details — left 2 cols */}
        <div className="space-y-5 lg:col-span-2">
          <Section icon={Building2} title="Company Details">
            <Field label="Company Name"      value={lead.company_name} />
            <Field label="Industry"          value={lead.industry} />
            <Field label="Incorporation"     value={lead.incorporation_date} />
            <Field label="GST Number"        value={lead.gst_number} />
          </Section>

          <Section icon={User} title="Director / Contact">
            <Field label="Director Name"  value={lead.director_name} />
            <Field label="Mobile"         value={lead.mobile} />
            <Field label="Email"          value={lead.email} />
            <Field label="ID Type"        value={lead.id_type?.toUpperCase() ?? '—'} />
            {'id_number' in lead && <Field label="ID Number" value={(lead as any).id_number} />}
          </Section>

          <Section icon={BarChart3} title="Business Metrics">
            <Field label="Active Clients"        value={lead.client_count?.toLocaleString('en-IN')} />
            <Field label="Invoices / Month"      value={lead.invoices_per_month?.toLocaleString('en-IN')} />
            <Field label="Avg Billing Cycle"     value={lead.avg_billing_cycle_days ? `${lead.avg_billing_cycle_days} days` : null} />
            <Field label="Avg Bill Value"        value={formatINR(lead.avg_bill_value)} />
            <Field label="Annual Turnover"       value={formatINR(lead.annual_turnover)} />
          </Section>

          <Section icon={Banknote} title="Financing Requirements">
            <Field label="Required Amount"   value={formatINR(lead.required_amount)} />
            <Field label="Financing Type"    value={lead.financing_type} />
          </Section>

          {/* Documents */}
          <div className="rounded-xl border border-border bg-surface p-5 card-shadow">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-subtle">
                <FileText className="h-3.5 w-3.5 text-primary" />
              </div>
              <h2 className="text-sm font-semibold text-foreground">Documents</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'incorporation_cert' as const, label: 'Incorporation Certificate', meta: lead.incorporation_cert },
                { key: 'company_deck' as const,       label: 'Company Deck',              meta: lead.company_deck },
              ].map(({ key, label, meta }) => (
                <div key={key} className={`rounded-lg border p-3 ${meta ? 'border-border bg-surface-raised' : 'border-dashed border-border bg-surface'}`}>
                  <p className="text-xs font-medium text-muted-fg">{label}</p>
                  {meta ? (
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="truncate text-xs text-foreground">{meta.name}</span>
                      <button
                        onClick={() => downloadDoc(key)}
                        className="flex shrink-0 items-center gap-1 rounded-md bg-primary-subtle px-2 py-1 text-[10px] font-medium text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Download className="h-3 w-3" />
                        Download
                      </button>
                    </div>
                  ) : (
                    <p className="mt-1 text-xs text-muted-fg">Not uploaded</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right col — admin actions */}
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-surface p-5 card-shadow">
            <h2 className="mb-4 text-sm font-semibold text-foreground">Review & Status</h2>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-fg">Application status</label>
                <select
                  value={currentStatus}
                  onChange={e => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-muted-fg">Admin notes</label>
                <textarea
                  rows={4}
                  value={notes !== '' ? notes : (lead.admin_notes ?? '')}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Add internal notes about this application…"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <button
                onClick={saveStatus}
                disabled={saving}
                className="w-full rounded-lg py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
              >
                {saving ? 'Saving…' : saveMsg || 'Save Changes'}
              </button>
            </div>
          </div>

          {/* Meta */}
          <div className="rounded-xl border border-border bg-surface p-5 card-shadow text-xs space-y-2.5 text-muted-fg">
            <div className="flex justify-between"><span>Application ID</span><span className="font-mono text-foreground text-[10px]">{lead.id.slice(0, 8)}…</span></div>
            <div className="flex justify-between"><span>Applied</span><span>{new Date(lead.created_at).toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between"><span>Last updated</span><span>{new Date(lead.updated_at).toLocaleString('en-IN')}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
