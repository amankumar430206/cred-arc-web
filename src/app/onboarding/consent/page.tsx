'use client'
import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ShieldCheck, Lock, FileText, UserCheck } from 'lucide-react'

const DATA_POINTS = [
  { icon: ShieldCheck, text: 'Your data is AES-256 encrypted end-to-end' },
  { icon: FileText,    text: 'Shared only with RBI-registered lending partners' },
  { icon: UserCheck,   text: 'You can withdraw consent at any time' },
  { icon: Lock,        text: 'Never sold to third parties or advertisers' },
]

function ConsentForm() {
  const router = useRouter()
  const params = useSearchParams()
  const leadId = params.get('lead_id') ?? ''
  const mobile = params.get('mobile') ?? ''

  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleContinue = async () => {
    setLoading(true)
    router.push(`/onboarding/redirect?lead_id=${leadId}&mobile=${encodeURIComponent(mobile)}`)
  }

  return (
    <div className="flex min-h-screen">
      {/* Left brand panel */}
      <div className="brand-panel hidden lg:flex lg:w-5/12 xl:w-2/5 flex-col justify-between p-10 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
            <span className="text-sm font-bold text-white">M</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">MYNTPE<sup className="text-[8px] align-super">™</sup></span>
        </div>

        <div className="space-y-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <ShieldCheck className="h-7 w-7 text-white/80" />
          </div>
          <h2 className="text-2xl font-bold leading-snug">
            Your data is safe<br />
            <span style={{ color: '#C97A2B' }}>with us.</span>
          </h2>
          <p className="text-sm leading-relaxed text-white/70">
            We follow strict data protection guidelines under India's DPDP Act.
            Your consent matters — we never share data without it.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {['RBI Regulated', 'ISO 27001', 'DPDP Compliant'].map(badge => (
            <span key={badge} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 flex-col items-center justify-center bg-surface-raised px-6 py-12">
        {/* Mobile logo */}
        <div className="mb-8 flex items-center gap-2 lg:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary">
            <span className="text-sm font-bold text-white">M</span>
          </div>
          <span className="font-semibold text-foreground">MYNTPE<sup className="text-[8px] align-super">™</sup></span>
        </div>

        <div className="w-full max-w-md">
          {/* Step indicator */}
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">✓</span>
            <div className="h-px flex-1 bg-primary/40" />
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">✓</span>
            <div className="h-px flex-1 bg-primary/40" />
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">3</span>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-surface p-8 card-shadow">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Data Consent</h1>
            <p className="mt-1.5 text-sm text-muted-fg leading-relaxed">
              To find you the best loan offers, we need your consent to share your information
              with our network of lending partners.
            </p>

            <div className="mt-5 space-y-3 rounded-xl bg-surface-raised p-4">
              {DATA_POINTS.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary-subtle">
                    <Icon className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <span className="text-sm text-foreground-subtle">{text}</span>
                </div>
              ))}
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:bg-surface-raised has-[:checked]:border-primary has-[:checked]:bg-primary-subtle">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-primary"
              />
              <span className="text-sm leading-relaxed text-foreground">
                I agree to share my data with MYNTPE's lending partners for the purpose of
                processing my personal loan application.
              </span>
            </label>

            <button
              onClick={handleContinue}
              disabled={!agreed || loading}
              className="mt-5 w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Please wait…
                </span>
              ) : (
                'View My Loan Offers →'
              )}
            </button>

            <p className="mt-4 text-center text-xs text-muted-fg">
              Secured by RBI-regulated infrastructure · DPDP Act compliant
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ConsentPage() {
  return <Suspense><ConsentForm /></Suspense>
}
