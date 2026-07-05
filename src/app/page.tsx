import Link from 'next/link'
import { ArrowRight, Shield, Zap, BarChart3 } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-raised">
      {/* Nav */}
      <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-white">CA</span>
          </div>
          <span className="font-semibold text-foreground">CredArc</span>
        </div>
        <Link
          href="/admin/login"
          className="rounded-md border border-border bg-surface px-4 py-1.5 text-sm font-medium text-foreground hover:bg-surface-raised transition-colors"
        >
          Admin →
        </Link>
      </header>

      {/* Hero */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          Embedded Lending Infrastructure
        </div>

        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Lending intelligence for{' '}
          <span className="btn-gradient bg-clip-text text-transparent">Indian NBFCs</span>
        </h1>

        <p className="mt-4 max-w-lg text-base text-muted-fg leading-relaxed">
          White-label, API-first credit infrastructure. Connect your customers to loan offers
          from top lenders — in minutes, not months.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/onboarding"
            className="btn-gradient inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Apply for a Loan
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-raised transition-colors"
          >
            Admin Portal
          </Link>
        </div>

        {/* Feature pills */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-2xl w-full">
          {[
            { icon: Zap,      title: 'Instant OTP Verification',  desc: 'Mobile OTP flow — no passwords, no friction' },
            { icon: Shield,   title: 'RBI-Compliant Security',     desc: 'AES-256 encryption, audit trails, consent capture' },
            { icon: BarChart3, title: 'Real-Time Lead Tracking',   desc: 'Every step from click to disbursement, visible' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border bg-surface p-5 text-left card-shadow">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-xs text-muted-fg leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-fg">
        © {new Date().getFullYear()} CredArc · Lending intelligence infrastructure
      </footer>
    </div>
  )
}
