'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Users, Building2, Activity, LogOut, ChevronRight, ExternalLink, Briefcase, Menu, X } from 'lucide-react'

const NAV = [
  { label: 'Dashboard',        href: '/admin/dashboard',  icon: LayoutDashboard },
  { label: 'B2B Applications', href: '/admin/b2b-leads',  icon: Briefcase },
  { label: 'Personal Leads',   href: '/admin/leads',      icon: Users },
  { label: 'Clients',          href: '/admin/clients',    icon: Building2 },
  { label: 'KFT Sessions',     href: '/admin/sessions',   icon: Activity },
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

function SidebarContent({ user, onLogout, onClose }: SidebarProps & { onClose?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-nav-bg">
      {/* ── Logo ── */}
      <div className="flex items-center justify-between gap-3 px-5 h-16 border-b border-nav-border shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shrink-0">
            <span className="text-xs font-bold text-white tracking-tight">M</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-nav-fg-active leading-none tracking-tight">MYNTPE<sup className="text-[8px] align-super">™</sup></p>
            <p className="text-[10px] text-nav-fg mt-0.5 leading-none font-medium">Admin Portal</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg text-nav-fg hover:bg-nav-item-hover transition-colors">
            <X className="h-4 w-4" />
          </button>
        )}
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
                onClick={onClose}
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
          href="/apply"
          target="_blank"
          onClick={onClose}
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
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-nav-fg hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          Sign out
        </button>
      </div>
    </div>
  )
}

export function Sidebar({ user, onLogout }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside className="hidden lg:flex h-screen w-64 flex-col border-r border-nav-border shrink-0">
        <SidebarContent user={user} onLogout={onLogout} />
      </aside>

      {/* ── Mobile top bar ── */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 flex h-14 items-center justify-between border-b border-nav-border bg-nav-bg px-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <span className="text-[10px] font-bold text-white">M</span>
          </div>
          <span className="text-sm font-bold text-nav-fg-active">MYNTPE<sup className="text-[7px] align-super">™</sup></span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-nav-fg hover:bg-nav-item-hover transition-colors"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      {/* ── Mobile drawer overlay ── */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer */}
          <aside className="relative w-72 max-w-[85vw] h-full border-r border-nav-border shadow-xl">
            <SidebarContent
              user={user}
              onLogout={onLogout}
              onClose={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}
    </>
  )
}
