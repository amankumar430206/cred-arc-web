'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Users, Building2, Activity, LogOut, ChevronRight, ExternalLink } from 'lucide-react'

const NAV = [
  { label: 'Dashboard',    href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Leads',        href: '/admin/leads',      icon: Users },
  { label: 'Clients',      href: '/admin/clients',    icon: Building2 },
  { label: 'KFT Sessions', href: '/admin/sessions',   icon: Activity },
]

interface SidebarProps {
  user?: { email: string; role: string }
  onLogout?: () => void
}

function initials(email: string) {
  return email.split('@')[0].slice(0, 2).toUpperCase()
}

function roleLabel(role: string) {
  return role.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

export function Sidebar({ user, onLogout }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-64 flex-col bg-nav-bg border-r border-nav-border shrink-0">

      {/* ── Logo ── */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-nav-border shrink-0">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shrink-0">
          <span className="text-xs font-bold text-white tracking-tight">CA</span>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-nav-fg-active leading-none tracking-tight">CredArc</p>
          <p className="text-[10px] text-nav-fg mt-0.5 leading-none font-medium">Admin Portal</p>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-nav-fg/60 select-none">
          Main Menu
        </p>

        <div className="space-y-0.5">
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 select-none',
                  active
                    ? 'bg-nav-item-active text-nav-fg-active'
                    : 'text-nav-fg hover:bg-nav-item-hover hover:text-nav-fg-active'
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary" />
                )}
                <span className={cn(
                  'flex h-[30px] w-[30px] items-center justify-center rounded-md shrink-0 transition-colors',
                  active ? 'bg-primary/10 text-primary' : 'text-nav-fg group-hover:text-nav-fg-active'
                )}>
                  <Icon className="h-[15px] w-[15px]" />
                </span>
                <span className="flex-1">{label}</span>
                {active && <ChevronRight className="h-3.5 w-3.5 text-primary/40 shrink-0" />}
              </Link>
            )
          })}
        </div>

        {/* ── Quick links ── */}
        <p className="px-3 mt-5 mb-2 text-[10px] font-semibold uppercase tracking-widest text-nav-fg/60 select-none">
          Quick Links
        </p>
        <Link
          href="/onboarding"
          target="_blank"
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-nav-fg hover:bg-nav-item-hover hover:text-nav-fg-active transition-colors"
        >
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-md text-nav-fg group-hover:text-nav-fg-active shrink-0">
            <ExternalLink className="h-[15px] w-[15px]" />
          </span>
          <span className="flex-1">Onboarding Page</span>
        </Link>
      </nav>

      {/* ── User footer ── */}
      <div className="border-t border-nav-border px-3 py-3 shrink-0">
        {/* User info */}
        {user && (
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-2 mb-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 shrink-0">
              <span className="text-[11px] font-bold text-primary">{initials(user.email)}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-nav-fg-active truncate leading-none">{user.email}</p>
              <p className="text-[10px] text-nav-fg mt-0.5 leading-none">{roleLabel(user.role)}</p>
            </div>
          </div>
        )}

        {/* Sign out — always visible */}
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-nav-fg hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          Sign out
        </button>
      </div>
    </aside>
  )
}
