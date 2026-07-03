'use client'
import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { StatCard } from '@/components/ui/organisms/StatCard'
import { useAdminDashboard } from '@/hooks/useAdminDashboard'
import { Users, UserCheck, ArrowUpRight, CheckCircle, XCircle } from 'lucide-react'

export default function DashboardPage() {
  const { data, isLoading } = useAdminDashboard()
  const s = data?.data

  const fmt = (n: number | undefined) => (isLoading ? '…' : (n ?? 0).toString())

  const stats = [
    { title: 'Total Leads',       value: fmt(s?.total),         description: 'All time',          icon: <Users className="h-4 w-4" />,         variant: 'gradient' as const },
    { title: "Today's Leads",     value: fmt(s?.captured),      description: 'Status: captured',   icon: <Users className="h-4 w-4" /> },
    { title: 'OTP Verified',      value: fmt(s?.otp_verified),  description: 'Verified mobile',    icon: <UserCheck className="h-4 w-4" /> },
    { title: 'Redirected to KFT', value: fmt(s?.kft_redirected), description: 'Active journeys',  icon: <ArrowUpRight className="h-4 w-4" /> },
    { title: 'Completed',         value: fmt(s?.completed),     description: 'Loan journey done',  icon: <CheckCircle className="h-4 w-4" /> },
    { title: 'Dropped',           value: fmt(s?.dropped),       description: 'Did not complete',   icon: <XCircle className="h-4 w-4" /> },
  ]

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of leads and loan journeys" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stats.map(s => <StatCard key={s.title} {...s} />)}
      </div>
    </div>
  )
}
