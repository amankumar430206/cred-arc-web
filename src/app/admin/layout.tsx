'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/auth'
import { Sidebar } from '@/components/admin/Sidebar'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { token, user, logout } = useAuthStore()

  useEffect(() => {
    if (!token && pathname !== '/admin/login') {
      router.replace('/admin/login')
    }
    if (token && pathname === '/admin/login') {
      router.replace('/admin/dashboard')
    }
  }, [token, pathname, router])

  // Never show sidebar on login page
  if (!token || pathname === '/admin/login') return <>{children}</>

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f1f5f9' }}>
      <Sidebar
        user={user ?? undefined}
        onLogout={() => { logout(); router.replace('/admin/login') }}
      />
      <main className="flex-1 overflow-y-auto px-7 py-6">
        {children}
      </main>
    </div>
  )
}
