'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Users, Building2, Activity, LogOut } from 'lucide-react'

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

export function Sidebar({ user, onLogout }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-64 flex-col bg-nav-bg border-r border-nav-border shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-nav-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shrink-0">
          <span className="text-xs font-bold text-white">CA</span>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-nav-fg-active leading-none">CredArc</p>
          <p className="text-[10px] text-nav-fg mt-0.5 leading-none">Admin Portal</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-0.5">
        <p className="px-3 mb-3 text-[10px] font-semibold uppercase tracking-widest text-nav-fg/40 select-none">
          Main Menu
        </p>

        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-150',
                active
                  ? 'text-nav-fg-active'
                  : 'text-nav-fg hover:text-nav-fg-active'
              )}
              style={active ? { background: 'rgba(255,255,255,0.07)' } : undefined}
            >
              {/* Left accent bar */}
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 bg-primary rounded-r-full" />
              )}

              {/* Icon container */}
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md shrink-0 transition-colors"
                style={active ? { background: 'rgba(37,99,235,0.25)', color: '#60a5fa' } : { color: 'inherit' }}
              >
                <Icon className="h-4 w-4" />
              </span>

              {label}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      {user && (
        <div className="border-t border-nav-border p-3 space-y-1">
          <div className="flex items-center gap-2.5 rounded-md px-2 py-2">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-full shrink-0"
              style={{ background: 'rgba(37,99,235,0.25)' }}
            >
              <span className="text-[10px] font-bold" style={{ color: '#60a5fa' }}>
                {initials(user.email)}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-nav-fg-active truncate leading-none">{user.email}</p>
              <p className="text-[10px] text-nav-fg mt-0.5 capitalize leading-none">
                {user.role.replace(/_/g, ' ')}
              </p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-xs text-nav-fg transition-colors hover:text-nav-fg-active"
            style={{ '--hover-bg': 'rgba(255,255,255,0.05)' } as React.CSSProperties}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
            onMouseLeave={e => (e.currentTarget.style.background = '')}
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            Sign out
          </button>
        </div>
      )}
    </aside>
  )
}
