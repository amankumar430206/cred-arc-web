'use client'
import { use } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft, CheckCircle2, XCircle, AlertCircle, Clock,
  ShieldCheck, ShieldOff, Link2, RefreshCw,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { Timeline } from '@/components/ui/organisms/Timeline'
import { StatusBadge } from '@/components/ui/molecules/StatusBadge'
import { Spinner } from '@/components/ui/atoms/Spinner'
import { useAdminLead } from '@/hooks/useAdminLeads'
import { useLeadEligibility, type EligibilityCheck } from '@/hooks/useLeadEligibility'
import { useLeadSessions, type KftSession } from '@/hooks/useLeadSessions'

interface Props { params: Promise<{ id: string }> }

// ── Helpers ────────────────────────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-fg mb-0.5">{label}</dt>
      <dd className="text-sm font-medium text-foreground">{children}</dd>
    </div>
  )
}

function Card({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-border bg-surface card-shadow ${className}`}>
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

// ── Eligibility card ───────────────────────────────────────────────────────────

function EligibilityCard({ checks, isLoading }: { checks?: EligibilityCheck[]; isLoading: boolean }) {
  if (isLoading) return (
    <Card title="Eligibility">
      <div className="flex justify-center py-6"><Spinner /></div>
    </Card>
  )

  if (!checks?.length) return (
    <Card title="Eligibility">
      <p className="text-xs text-muted-fg">No eligibility checks run yet.</p>
    </Card>
  )

  const latest = checks[0]
  const isEligible = latest.status === 'eligible'
  const isError = latest.status === 'error'

  return (
    <Card title="Eligibility">
      {/* Status banner */}
      <div className={`flex items-center gap-3 rounded-lg p-3 mb-4 ${
        isEligible ? 'bg-success/10' : isError ? 'bg-warning/20' : 'bg-danger/10'
      }`}>
        {isEligible
          ? <ShieldCheck className="h-5 w-5 text-success-fg shrink-0" />
          : isError
          ? <AlertCircle className="h-5 w-5 text-warning-fg shrink-0" />
          : <ShieldOff className="h-5 w-5 text-danger-fg shrink-0" />}
        <div>
          <p className={`text-sm font-semibold ${
            isEligible ? 'text-success-fg' : isError ? 'text-warning-fg' : 'text-danger-fg'
          }`}>
            {isEligible ? 'Eligible' : isError ? 'Check Error' : 'Ineligible'}
          </p>
          <p className="text-xs text-muted-fg">
            {latest.score !== null ? `CIBIL ${latest.score} · ` : ''}
            {new Date(latest.checked_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>

      {/* Failures */}
      {latest.failures.length > 0 && (
        <div className="space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg mb-2">Failed rules</p>
          {latest.failures.map(f => (
            <div key={f.rule} className="flex items-start gap-2">
              <XCircle className="h-3.5 w-3.5 text-danger-fg mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-foreground">{f.label}</p>
                <p className="text-[11px] text-muted-fg">{f.reason}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {isEligible && (
        <div className="flex flex-col gap-1">
          {Array.from({ length: 11 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-success-fg shrink-0" />
              <span className="text-xs text-muted-fg">All {11} bureau rules passed</span>
            </div>
          )).slice(0, 1)}
        </div>
      )}

      {/* History */}
      {checks.length > 1 && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg mb-2">Previous checks</p>
          {checks.slice(1).map(c => (
            <div key={c.id} className="flex items-center justify-between py-1.5">
              <span className={`text-xs font-medium ${c.status === 'eligible' ? 'text-success-fg' : 'text-danger-fg'}`}>
                {c.status}
              </span>
              <span className="text-[11px] text-muted-fg">
                {new Date(c.checked_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

// ── KFT Sessions card ──────────────────────────────────────────────────────────

function SessionsCard({ sessions, isLoading }: { sessions?: KftSession[]; isLoading: boolean }) {
  if (isLoading) return (
    <Card title="KFT Sessions">
      <div className="flex justify-center py-6"><Spinner /></div>
    </Card>
  )

  if (!sessions?.length) return (
    <Card title="KFT Sessions">
      <p className="text-xs text-muted-fg">No KFT session initiated yet.</p>
    </Card>
  )

  return (
    <Card title="KFT Sessions">
      <div className="space-y-4">
        {sessions.map((s, i) => {
          const tokenExpiry = new Date(s.token_valid_till)
          const isExpired = tokenExpiry <= new Date()
          const isLatest = i === 0

          return (
            <div key={s.id} className={`rounded-lg border p-3 space-y-2 ${isLatest ? 'border-border' : 'border-border/40 opacity-60'}`}>
              {isLatest && (
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">Latest session</span>
                  <StatusBadge status={s.status} />
                </div>
              )}

              <div className="flex items-center gap-2">
                <Link2 className="h-3 w-3 text-muted-fg shrink-0" />
                <span className="font-mono text-xs text-foreground break-all">{s.utm_code}</span>
              </div>

              <div className="flex items-center gap-2">
                {isExpired
                  ? <XCircle className="h-3 w-3 text-danger-fg shrink-0" />
                  : <Clock className="h-3 w-3 text-success-fg shrink-0" />}
                <span className={`text-xs ${isExpired ? 'text-danger-fg' : 'text-muted-fg'}`}>
                  Token {isExpired ? 'expired' : 'valid until'} {tokenExpiry.toLocaleString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {s.consent_given
                  ? <CheckCircle2 className="h-3 w-3 text-success-fg shrink-0" />
                  : <XCircle className="h-3 w-3 text-muted-fg shrink-0" />}
                <span className="text-xs text-muted-fg">
                  Consent {s.consent_given ? `given ${s.consent_at ? new Date(s.consent_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''}` : 'not recorded'}
                </span>
              </div>

              {s.status === 'redirected' && !isExpired && (
                <div className="flex items-center gap-1.5 mt-1 text-[10px] text-warning-fg">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  Polling for completion every 15s…
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}

// ── Main page ──────────────────────────────────────────────────────────────────

export default function LeadDetailPage({ params }: Props) {
  const { id } = use(params)
  const router = useRouter()

  const { data, isLoading, error } = useAdminLead(id)
  const { data: eligData, isLoading: eligLoading } = useLeadEligibility(id)
  const { data: sessData, isLoading: sessLoading } = useLeadSessions(id)

  const lead = data?.data

  if (isLoading) return (
    <div className="flex items-center justify-center py-20"><Spinner size="lg" /></div>
  )

  if (error || !lead) return (
    <div>
      <PageHeader title="Lead Detail" breadcrumbs={[{ label: 'Leads', href: '/admin/leads' }, { label: id }]} />
      <p className="text-sm text-danger-fg mt-4">{error ? 'Failed to load lead.' : 'Lead not found.'}</p>
    </div>
  )

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.push('/admin/leads')}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface hover:bg-surface-raised transition-colors"
        >
          <ArrowLeft className="h-4 w-4 text-muted-fg" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-foreground">{lead.name ?? 'Unknown'}</h1>
          <p className="text-xs text-muted-fg font-mono">{lead.mobile}</p>
        </div>
        <div className="ml-auto">
          <StatusBadge status={lead.status} />
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

        {/* Left col — Lead info + Eligibility + Sessions */}
        <div className="lg:col-span-2 space-y-4">

          {/* Lead info */}
          <Card title="Lead Information">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              <Field label="Status"><StatusBadge status={lead.status} /></Field>
              <Field label="Mobile"><span className="font-mono">{lead.mobile}</span></Field>
              <Field label="Ref Source">{lead.ref_source ?? '—'}</Field>
              <Field label="UTM Source">{lead.utm_source ?? '—'}</Field>
              <Field label="UTM Medium">{(lead as any).utm_medium ?? '—'}</Field>
              <Field label="UTM Campaign">{(lead as any).utm_campaign ?? '—'}</Field>
              <Field label="Created">
                {new Date(lead.created_at).toLocaleString('en-IN', {
                  day: 'numeric', month: 'short', year: 'numeric',
                  hour: '2-digit', minute: '2-digit',
                })}
              </Field>
              <Field label="Lead ID">
                <span className="font-mono text-[11px] text-muted-fg">{lead.id}</span>
              </Field>
            </dl>
          </Card>

          <EligibilityCard checks={eligData?.data} isLoading={eligLoading} />
          <SessionsCard sessions={sessData?.data} isLoading={sessLoading} />
        </div>

        {/* Right col — Audit trail */}
        <div>
          <Card title="Audit Trail">
            {lead.audit?.length ? (
              <Timeline events={lead.audit} />
            ) : (
              <p className="text-xs text-muted-fg">No events recorded yet.</p>
            )}
          </Card>
        </div>

      </div>
    </div>
  )
}
