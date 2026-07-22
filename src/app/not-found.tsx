import Link from 'next/link'
import { ArrowLeft, Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      {/* Minimal nav */}
      <header className="border-b border-border bg-surface px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary">
              <span className="text-sm font-bold text-white">M</span>
            </div>
            <span className="font-semibold text-foreground">MYNTPE<sup className="text-[8px] align-super">™</sup></span>
          </div>
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-fg hover:bg-surface-raised transition-colors"
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-lg text-center">

          {/* Illustration */}
          <div className="relative mx-auto mb-10 flex h-40 w-40 items-center justify-center">
            {/* Outer ring */}
            <div
              className="absolute inset-0 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #C97A2B 0%, transparent 70%)' }}
            />
            <div
              className="absolute inset-4 rounded-full opacity-20"
              style={{ background: 'radial-gradient(circle, #C97A2B 0%, transparent 70%)' }}
            />
            {/* Number */}
            <div className="relative z-10 flex flex-col items-center">
              <span
                className="text-8xl font-black tracking-tight leading-none"
                style={{ color: '#C97A2B' }}
              >
                404
              </span>
            </div>
          </div>

          {/* Copy */}
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-fg">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back on track.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:w-auto"
              style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
            >
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              href="/onboarding"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-raised focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:w-auto"
            >
              Apply for a Loan →
            </Link>
          </div>

          {/* Helpful links */}
          <div className="mt-10 border-t border-border pt-8">
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-muted-fg">
              Quick links
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { href: '/onboarding', label: 'Loan Application' },
                { href: '/admin', label: 'Admin Portal' },
                { href: '/login', label: 'Login' },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-primary hover:underline underline-offset-4"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-muted-fg">
            © {new Date().getFullYear()} MYNTPE. All rights reserved.
          </p>
          <div className="flex gap-3">
            {['RBI Regulated', 'ISO 27001', '256-bit Encrypted'].map(badge => (
              <span
                key={badge}
                className="rounded-full border border-border px-2.5 py-0.5 text-[10px] font-medium text-muted-fg"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
