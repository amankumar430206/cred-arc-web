'use client'
import { useRouter } from 'next/navigation'
import { Users, UserCheck, ArrowUpRight, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react'
import { useAdminDashboard } from '@/hooks/useAdminDashboard'
import { useAdminLeads } from '@/hooks/useAdminLeads'
import { useDevOtps } from '@/hooks/useDevOtps'
import { StatusBadge } from '@/components/ui/molecules/StatusBadge'
import { Spinner } from '@/components/ui/atoms/Spinner'

// ── Types ──────────────────────────────────────────────────────────────────────

const STAT_CARDS = [
  { key: 'total',          label: 'Total Leads',     icon: Users,        color: '#2563eb', bg: '#dbeafe' },
  { key: 'otp_verified',   label: 'OTP Verified',    icon: UserCheck,    color: '#7c3aed', bg: '#ede9fe' },
  { key: 'kft_redirected', label: 'KFT Redirected',  icon: ArrowUpRight, color: '#d97706', bg: '#fef3c7' },
  { key: 'completed',      label: 'Completed',       icon: CheckCircle,  color: '#059669', bg: '#d1fae5' },
] as const

const FUNNEL_STAGES = [
  { key: 'captured',       label: 'Captured',    color: '#2563eb' },
  { key: 'otp_sent',       label: 'OTP Sent',    color: '#6366f1' },
  { key: 'otp_verified',   label: 'Verified',    color: '#7c3aed' },
  { key: 'kft_redirected', label: 'Redirected',  color: '#d97706' },
  { key: 'completed',      label: 'Completed',   color: '#059669' },
  { key: 'dropped',        label: 'Dropped',     color: '#dc2626' },
] as const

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

function initials(name: string | null, mobile: string) {
  if (name) return name.slice(0, 2).toUpperCase()
  return mobile.replace(/\D/g, '').slice(0, 2)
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

function FunnelSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="space-y-1.5">
          <div className="flex justify-between">
            <div className="skeleton h-3 w-20 rounded" />
            <div className="skeleton h-3 w-10 rounded" />
          </div>
          <div className="skeleton h-2 w-full rounded-full" />
        </div>
      ))}
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter()
  const { data: statsData, isLoading: statsLoading } = useAdminDashboard()
  const { data: leadsData, isLoading: leadsLoading } = useAdminLeads({ limit: 7 })
  const { data: otpData } = useDevOtps()
  const devOtps = otpData?.data ?? []
  const isDev = process.env.NODE_ENV !== 'production'

  const s = statsData?.data
  const total = s?.total ?? 0
  const conversionRate = total > 0 ? Math.round(((s?.completed ?? 0) / total) * 100) : 0

  return (
    <div className="space-y-6 animate-fade-up">

      {/* ── Page Header ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">{greeting()}</h1>
          <p className="mt-0.5 text-sm text-muted-fg">{today()}</p>
        </div>
        {!statsLoading && total > 0 && (
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg">Conversion rate</p>
            <p className={`mt-1 text-2xl font-bold tabular ${conversionRate >= 10 ? 'text-success-fg' : 'text-warning-fg'}`}>
              {conversionRate}%
            </p>
          </div>
        )}
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {statsLoading
          ? Array.from({ length: 4 }).map((_, i) => <StatSkeleton key={i} />)
          : STAT_CARDS.map(({ key, label, icon: Icon, color, bg }, i) => {
              const value = key === 'total' ? total : (s as Record<string, number>)?.[key] ?? 0
              const pct = total > 0 && key !== 'total'
                ? Math.round((value / total) * 100)
                : null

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

                  <div className="mt-2 flex items-center gap-1.5">
                    {pct !== null ? (
                      <>
                        <span className="text-xs text-muted-fg">{pct}% of total</span>
                      </>
                    ) : (
                      <span className="text-xs text-muted-fg">all time</span>
                    )}
                  </div>
                </div>
              )
            })
        }
      </div>

      {/* ── Lower Grid: Funnel + Recent Leads ── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">

        {/* Conversion Funnel */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-surface p-5 card-shadow animate-fade-up" style={{ animationDelay: '220ms' }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Conversion Funnel</h2>
              <p className="text-xs text-muted-fg mt-0.5">Lead stage progression</p>
            </div>
            <TrendingUp className="h-4 w-4 text-muted-fg" />
          </div>

          {statsLoading ? <FunnelSkeleton /> : (
            <div className="space-y-3">
              {FUNNEL_STAGES.map(({ key, label, color }) => {
                const count = (s as Record<string, number>)?.[key] ?? 0
                const pct = total > 0 ? (count / total) * 100 : 0
                const isDanger = key === 'dropped'

                return (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-xs font-medium ${isDanger ? 'text-muted-fg' : 'text-foreground'}`}>
                        {label}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span className={`text-xs font-bold tabular ${isDanger ? 'text-muted-fg' : 'text-foreground'}`}>
                          {count.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-muted-fg tabular w-7 text-right">
                          {Math.round(pct)}%
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-surface-overlay overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${Math.max(pct, pct === 0 ? 0 : 1)}%`,
                          background: color,
                          opacity: pct === 0 ? 0.15 : 1,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Recent Leads */}
        <div
          className="lg:col-span-3 rounded-xl border border-border bg-surface card-shadow overflow-hidden animate-fade-up"
          style={{ animationDelay: '280ms' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Recent Leads</h2>
              <p className="text-xs text-muted-fg mt-0.5">Latest onboarding activity</p>
            </div>
            <button
              onClick={() => router.push('/admin/leads')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-2"
            >
              View all
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {/* Body */}
          {leadsLoading ? (
            <div className="flex items-center justify-center py-14">
              <Spinner />
            </div>
          ) : !leadsData?.data?.length ? (
            <div className="flex flex-col items-center justify-center py-14 px-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-overlay mb-3">
                <Users className="h-5 w-5 text-muted-fg" />
              </div>
              <p className="text-sm font-medium text-foreground">No leads yet</p>
              <p className="text-xs text-muted-fg mt-1">Leads appear once customers visit the onboarding page.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {leadsData.data.slice(0, 7).map((lead, i) => (
                <div
                  key={lead.id}
                  onClick={() => router.push(`/admin/leads/${lead.id}`)}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-surface-raised transition-colors cursor-pointer animate-fade-up"
                  style={{ animationDelay: `${320 + i * 40}ms` }}
                >
                  {/* Avatar */}
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 shrink-0">
                    <span className="text-[11px] font-bold text-primary">
                      {initials(lead.name, lead.mobile_masked)}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {lead.name ?? 'Unknown'}
                    </p>
                    <p className="text-[11px] text-muted-fg font-mono">{lead.mobile_masked}</p>
                  </div>

                  {/* Status + time */}
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <StatusBadge status={lead.status} />
                    <span className="text-[10px] text-muted-fg">
                      {new Date(lead.created_at).toLocaleString('en-IN', {
                        day: 'numeric', month: 'short',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ── Dev OTP Panel ── only visible in development ── */}
      {isDev && (
        <div className="rounded-xl border-2 border-dashed border-warning-fg/30 bg-warning/40 overflow-hidden animate-fade-up" style={{ animationDelay: '340ms' }}>
          <div className="flex items-center gap-2 px-5 py-3 border-b border-warning-fg/20">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-warning-fg text-white text-[10px] font-bold shrink-0">D</span>
            <div>
              <h2 className="text-sm font-semibold text-warning-fg">Dev OTP Viewer</h2>
              <p className="text-[10px] text-warning-fg/70">Live — refreshes every 3s · hidden in production</p>
            </div>
          </div>

          {devOtps.length === 0 ? (
            <p className="px-5 py-4 text-xs text-warning-fg/60">No OTPs sent yet this session. Send an OTP from the onboarding page to see it here.</p>
          ) : (
            <div className="divide-y divide-warning-fg/10">
              {devOtps.map((otp, i) => {
                const expired = new Date(otp.expiresAt) < new Date()
                return (
                  <div key={i} className="flex items-center gap-4 px-5 py-3">
                    <span className="font-mono text-xl font-bold tracking-widest text-warning-fg">
                      {otp.code}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-warning-fg">{otp.mobile}</p>
                      <p className="text-[10px] text-warning-fg/60">
                        {new Date(otp.createdAt).toLocaleTimeString('en-IN')}
                      </p>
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
