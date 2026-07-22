'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Building2, Clock, CheckCircle2, XCircle, ArrowRight, TrendingUp, FileText, PauseCircle, Link2, Check } from 'lucide-react'
import { useAdminDashboard } from '@/hooks/useAdminDashboard'
import { useB2BLeads } from '@/hooks/useB2BLeads'
import { Spinner } from '@/components/ui/atoms/Spinner'
import { useDevOtps } from '@/hooks/useDevOtps'

// ── Constants ──────────────────────────────────────────────────────────────────

const B2B_STAT_CARDS = [
  { key: 'b2b_total',     label: 'Total Applications', icon: FileText,     color: '#C97A2B', bg: '#FBF3E8' },
  { key: 'b2b_new',       label: 'New',                icon: Building2,    color: '#0C1B40', bg: '#E8EAF0' },
  { key: 'b2b_reviewing', label: 'Under Review',       icon: Clock,        color: '#B07D1A', bg: '#fef5e0' },
  { key: 'b2b_approved',  label: 'Approved',           icon: CheckCircle2, color: '#1e7e34', bg: '#e6f4ea' },
] as const

const B2B_STATUS_COLORS: Record<string, string> = {
  new:       'bg-primary-subtle text-primary',
  reviewing: 'bg-warning text-warning-fg',
  approved:  'bg-success text-success-fg',
  rejected:  'bg-danger text-danger-fg',
  on_hold:   'bg-surface-overlay text-muted-fg',
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function today() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
}

function formatINR(n: number | null | undefined) {
  if (n == null) return '—'
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(1)} Cr`
  if (n >= 1_00_000) return `₹${(n / 1_00_000).toFixed(1)} L`
  return `₹${n.toLocaleString('en-IN')}`
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function StatSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 card-shadow space-y-3">
      <div className="flex items-center justify-between">
        <div className="skeleton h-3 w-24 rounded" />
        <div className="skeleton h-8 w-8 rounded-lg" />
      </div>
      <div className="skeleton h-7 w-16 rounded" />
      <div className="skeleton h-3 w-20 rounded" />
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter()
  const { data: statsData, isLoading: statsLoading } = useAdminDashboard()
  const { data: leadsData, isLoading: leadsLoading } = useB2BLeads({ limit: 8 })
  const { data: otpData } = useDevOtps()
  const isDev = process.env.NODE_ENV !== 'production'
  const [copied, setCopied] = useState(false)

  async function copyOnboardingLink() {
    const url = `${window.location.origin}/apply`
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const s = statsData?.data
  const total = s?.b2b_total ?? 0
  const approvalRate = total > 0 ? Math.round(((s?.b2b_approved ?? 0) / total) * 100) : 0

  // Pipeline breakdown for funnel
  const pipeline = [
    { label: 'New',       count: s?.b2b_new ?? 0,       color: '#0C1B40' },
    { label: 'Reviewing', count: s?.b2b_reviewing ?? 0,  color: '#C97A2B' },
    { label: 'Approved',  count: s?.b2b_approved ?? 0,   color: '#1e7e34' },
    { label: 'On Hold',   count: s?.b2b_on_hold ?? 0,    color: '#8C7660' },
    { label: 'Rejected',  count: s?.b2b_rejected ?? 0,   color: '#c0392b' },
  ]

  return (
    <div className="space-y-6 animate-fade-up">

      {/* ── Page Header ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">{greeting()}</h1>
          <p className="mt-0.5 text-sm text-muted-fg">{today()}</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={copyOnboardingLink}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-raised transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-success-fg" /> : <Link2 className="h-3.5 w-3.5 text-muted-fg" />}
            {copied ? 'Copied!' : 'Copy onboarding link'}
          </button>
          {!statsLoading && total > 0 && (
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg">Approval rate</p>
              <p className={`mt-1 text-2xl font-bold tabular ${approvalRate >= 20 ? 'text-success-fg' : 'text-warning-fg'}`}>
                {approvalRate}%
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── B2B Stat Cards ── */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {statsLoading
          ? Array.from({ length: 4 }).map((_, i) => <StatSkeleton key={i} />)
          : B2B_STAT_CARDS.map(({ key, label, icon: Icon, color, bg }, i) => {
              const value = (s as Record<string, number>)?.[key] ?? 0
              const pct = key !== 'b2b_total' && total > 0 ? Math.round((value / total) * 100) : null

              return (
                <div
                  key={key}
                  className="rounded-xl border border-border bg-surface p-5 card-shadow animate-fade-up"
                  style={{ animationDelay: `${i * 55}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <p className="text-xs font-medium text-muted-fg leading-none">{label}</p>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg shrink-0" style={{ background: bg }}>
                      <Icon className="h-4 w-4" style={{ color }} />
                    </span>
                  </div>
                  <p className="text-3xl font-bold tabular text-foreground leading-none">
                    {value.toLocaleString('en-IN')}
                  </p>
                  <div className="mt-2">
                    {pct !== null
                      ? <span className="text-xs text-muted-fg">{pct}% of total</span>
                      : <span className="text-xs text-muted-fg">all time</span>
                    }
                  </div>
                </div>
              )
            })
        }
      </div>

      {/* ── Lower Grid: Pipeline + Recent Applications ── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">

        {/* Pipeline Breakdown */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-surface p-5 card-shadow animate-fade-up" style={{ animationDelay: '220ms' }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Application Pipeline</h2>
              <p className="text-xs text-muted-fg mt-0.5">Status distribution</p>
            </div>
            <TrendingUp className="h-4 w-4 text-muted-fg" />
          </div>

          {statsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between">
                    <div className="skeleton h-3 w-20 rounded" />
                    <div className="skeleton h-3 w-10 rounded" />
                  </div>
                  <div className="skeleton h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {pipeline.map(({ label, count, color }) => {
                const pct = total > 0 ? (count / total) * 100 : 0
                return (
                  <div key={label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-foreground">{label}</span>
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold tabular text-foreground">{count.toLocaleString('en-IN')}</span>
                        <span className="text-[10px] text-muted-fg tabular w-7 text-right">{Math.round(pct)}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-surface-overlay overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${Math.max(pct, pct === 0 ? 0 : 1)}%`, background: color, opacity: pct === 0 ? 0.15 : 1 }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Quick stats row */}
          {!statsLoading && (
            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-border pt-4">
              <div className="flex items-center gap-2">
                <PauseCircle className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-fg">On Hold</p>
                  <p className="text-xs font-bold text-foreground">{s?.b2b_on_hold ?? 0}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="h-3.5 w-3.5 text-danger-fg shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-fg">Rejected</p>
                  <p className="text-xs font-bold text-foreground">{s?.b2b_rejected ?? 0}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recent B2B Applications */}
        <div
          className="lg:col-span-3 rounded-xl border border-border bg-surface card-shadow overflow-hidden animate-fade-up"
          style={{ animationDelay: '280ms' }}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Recent Applications</h2>
              <p className="text-xs text-muted-fg mt-0.5">Latest B2B submissions</p>
            </div>
            <button
              onClick={() => router.push('/admin/b2b-leads')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-2"
            >
              View all
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {leadsLoading ? (
            <div className="flex items-center justify-center py-14">
              <Spinner />
            </div>
          ) : !leadsData?.data?.length ? (
            <div className="flex flex-col items-center justify-center py-14 px-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-overlay mb-3">
                <Building2 className="h-5 w-5 text-muted-fg" />
              </div>
              <p className="text-sm font-medium text-foreground">No applications yet</p>
              <p className="text-xs text-muted-fg mt-1">Applications appear once businesses submit the form at /apply.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {leadsData.data.slice(0, 8).map((lead, i) => (
                <div
                  key={lead.id}
                  onClick={() => router.push(`/admin/b2b-leads/${lead.id}`)}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-surface-raised transition-colors cursor-pointer animate-fade-up"
                  style={{ animationDelay: `${320 + i * 40}ms` }}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 shrink-0">
                    <span className="text-[11px] font-bold text-primary">
                      {lead.company_name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{lead.company_name}</p>
                    <p className="text-[11px] text-muted-fg truncate">{lead.industry} · {lead.director_name}</p>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${B2B_STATUS_COLORS[lead.status]}`}>
                      {lead.status.replace(/_/g, ' ')}
                    </span>
                    {lead.required_amount && (
                      <span className="text-[10px] text-muted-fg">{formatINR(lead.required_amount)}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ── Dev OTP Panel ── */}
      {isDev && (
        <div className="rounded-xl border-2 border-dashed border-warning-fg/30 bg-warning/40 overflow-hidden animate-fade-up" style={{ animationDelay: '340ms' }}>
          <div className="flex items-center gap-2 px-5 py-3 border-b border-warning-fg/20">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-warning-fg text-white text-[10px] font-bold shrink-0">D</span>
            <div>
              <h2 className="text-sm font-semibold text-warning-fg">Dev OTP Viewer</h2>
              <p className="text-[10px] text-warning-fg/70">Live — refreshes every 3s · hidden in production</p>
            </div>
          </div>
          {(otpData?.data ?? []).length === 0 ? (
            <p className="px-5 py-4 text-xs text-warning-fg/60">No OTPs sent yet this session.</p>
          ) : (
            <div className="divide-y divide-warning-fg/10">
              {(otpData?.data ?? []).map((otp, i) => {
                const expired = new Date(otp.expiresAt) < new Date()
                return (
                  <div key={i} className="flex items-center gap-4 px-5 py-3">
                    <span className="font-mono text-xl font-bold tracking-widest text-warning-fg">{otp.code}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-warning-fg">{otp.mobile}</p>
                      <p className="text-[10px] text-warning-fg/60">{new Date(otp.createdAt).toLocaleTimeString('en-IN')}</p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${expired ? 'bg-danger/20 text-danger-fg' : 'bg-success/30 text-success-fg'}`}>
                      {expired ? 'expired' : 'valid'}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

    </div>
  )
}
