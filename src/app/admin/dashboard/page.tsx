import { PageHeader } from '@/components/ui/organisms/PageHeader'
import { StatCard } from '@/components/ui/organisms/StatCard'
import { Users, UserCheck, ArrowUpRight, CheckCircle } from 'lucide-react'

export default function DashboardPage() {
  // TODO: replace with real data via TanStack Query
  const stats = [
    { title: 'Total Leads',       value: '—', description: 'All time',          icon: <Users className="h-4 w-4" />,       variant: 'gradient' as const },
    { title: "Today's Leads",     value: '—', description: 'Last 24 hours',     icon: <Users className="h-4 w-4" /> },
    { title: 'OTP Verified',      value: '—', description: 'Verified today',    icon: <UserCheck className="h-4 w-4" /> },
    { title: 'Redirected to KFT', value: '—', description: 'Active journeys',   icon: <ArrowUpRight className="h-4 w-4" /> },
    { title: 'Completed',         value: '—', description: 'Loan journey done', icon: <CheckCircle className="h-4 w-4" /> },
  ]

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of leads and loan journeys"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stats.map(s => (
          <StatCard key={s.title} {...s} />
        ))}
      </div>
    </div>
  )
}
