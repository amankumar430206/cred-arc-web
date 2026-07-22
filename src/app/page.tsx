import Link from 'next/link'
import { ArrowRight, Shield, Zap, BarChart3, CheckCircle2, Building2, Users, TrendingUp } from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant OTP Verification',
    desc: 'Frictionless mobile OTP flow. No passwords, no paperwork — customers verified in seconds.',
  },
  {
    icon: Shield,
    title: 'RBI-Compliant Security',
    desc: 'AES-256 encryption, immutable audit trails, and consent capture built into every step.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Lead Tracking',
    desc: 'Track every customer from first click through bureau check, KFT handover, and disbursement.',
  },
]

const STATS = [
  { icon: Building2, value: '₹500 Cr+', label: 'Credit facilitated' },
  { icon: Users,     value: '10,000+',  label: 'Applications processed' },
  { icon: TrendingUp, value: '< 2 min', label: 'Average decisioning time' },
]

const TRUST_ITEMS = [
  'RBI-regulated lending partners only',
  'Bureau checks with 11 hard-filter eligibility rules',
  'End-to-end encryption on all PII data',
  'Webhook-driven disbursement status updates',
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">

      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-sm px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary">
              <span className="text-sm font-bold text-white">M</span>
            </div>
            <span className="font-semibold text-foreground">MYNTPE<sup className="text-[8px] align-super">™</sup></span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/apply"
              className="hidden text-sm font-medium text-muted-fg hover:text-foreground transition-colors sm:block"
            >
              Apply for Loan
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-border bg-surface px-4 py-1.5 text-sm font-medium text-foreground hover:bg-surface-raised transition-colors"
            >
              Admin →
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">

        {/* Hero */}
        <section className="relative overflow-hidden px-6 py-24 text-center">
          {/* Subtle background accent */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-80 w-[600px] opacity-[0.07] blur-3xl"
            style={{ background: 'radial-gradient(ellipse, #C97A2B 0%, transparent 70%)' }}
          />

          <div className="relative mx-auto max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-subtle px-4 py-1.5 text-xs font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Embedded Lending Infrastructure · India
            </div>

            <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Lending intelligence
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                for Indian NBFCs
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-fg sm:text-lg">
              White-label, API-first credit infrastructure. Embed loan journeys directly into your
              platform — bureau checks, KYC, and disbursement in one flow.
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
              >
                Apply for a Loan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-surface-raised transition-colors"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="border-y border-border bg-surface-raised px-6 py-8">
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-6 text-center">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon className="mb-1 h-5 w-5 text-primary" />
                <span className="text-xl font-black tabular text-foreground sm:text-2xl">{value}</span>
                <span className="text-xs text-muted-fg">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Everything you need to embed credit
              </h2>
              <p className="mt-2 text-sm text-muted-fg">
                Built for speed, compliance, and scale — from day one.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-border bg-surface p-6 card-shadow transition-all hover:border-primary/30 hover:card-shadow-hover"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-subtle transition-colors group-hover:bg-primary/20">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-fg">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust / compliance section */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <div
              className="overflow-hidden rounded-3xl p-8 sm:p-12"
              style={{ background: 'linear-gradient(160deg, #0C1B40 0%, #162354 60%, #1e2f6a 100%)' }}
            >
              <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12">
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Built for compliance</p>
                  <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    Trust by design,<br />
                    <span style={{ color: '#C97A2B' }}>not an afterthought.</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    Every loan journey on MYNTPE is governed by RBI regulations, DPDP-compliant
                    data handling, and military-grade encryption.
                  </p>
                </div>
                <ul className="flex-1 space-y-3">
                  {TRUST_ITEMS.map(item => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C97A2B]" />
                      <span className="text-sm text-white/75">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-8">
                {['RBI Regulated', 'ISO 27001', 'DPDP Compliant', 'SOC 2 Ready', '256-bit AES'].map(badge => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/70"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-16 text-center">
          <div className="mx-auto max-w-lg">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Ready to get started?</h2>
            <p className="mt-2 text-sm text-muted-fg">
              Apply in under 2 minutes. No documents needed.
            </p>
            <Link
              href="/apply"
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
            >
              Apply for a Loan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary">
              <span className="text-[10px] font-bold text-white">M</span>
            </div>
            <span className="text-xs font-medium text-muted-fg">MYNTPE · Lending intelligence infrastructure</span>
          </div>
          <p className="text-xs text-muted-fg">© {new Date().getFullYear()} MYNTPE. All rights reserved.</p>
        </div>
      </footer>

    </div>
  )
}
