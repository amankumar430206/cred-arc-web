'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Users, Building2, Activity, LogOut } from 'lucide-react'

const NAV = [
  { label: 'Dashboard',  href: '/admin/dashboard',  icon: LayoutDashboard },
  { label: 'Leads',      href: '/admin/leads',       icon: Users },
  { label: 'Clients',    href: '/admin/clients',     icon: Building2 },
  { label: 'KFT Sessions', href: '/admin/sessions',  icon: Activity },
]

interface SidebarProps {
  user?: { email: string; role: string }
  onLogout?: () => void
}

export function Sidebar({ user, onLogout }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-56 flex-col bg-nav-bg border-r border-nav-border shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-nav-border">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
          <span className="text-xs font-bold text-white">CA</span>
        </div>
        <span className="text-sm font-semibold text-nav-fg-active">CredArc</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-nav-item-active text-nav-fg-active'
                  : 'text-nav-fg hover:bg-nav-item-hover hover:text-nav-fg-active'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      {user && (
        <div className="border-t border-nav-border p-3">
          <div className="mb-2 px-1">
            <p className="text-xs font-medium text-nav-fg-active truncate">{user.email}</p>
            <p className="text-xs text-nav-fg capitalize">{user.role.replace('_', ' ')}</p>
          </div>
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-nav-fg hover:bg-nav-item-hover hover:text-nav-fg-active transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      )}
    </aside>
  )
}
