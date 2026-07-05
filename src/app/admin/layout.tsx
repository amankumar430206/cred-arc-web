'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth'
import { Sidebar } from '@/components/admin/Sidebar'
import { Spinner } from '@/components/ui/atoms/Spinner'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { token, user, logout } = useAuthStore()

  useEffect(() => {
    if (!token) router.replace('/login')
  }, [token, router])

  // Block render until we know auth state (avoids flash of sidebar)
  if (!token) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-raised">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f1f5f9' }}>
      <Sidebar
        user={user ?? undefined}
        onLogout={() => { logout(); router.replace('/login') }}
      />
      <main className="flex-1 overflow-y-auto px-7 py-6">
        {children}
      </main>
    </div>
  )
}
