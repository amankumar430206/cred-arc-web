'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ShieldCheck, Clock, TrendingUp, Star } from 'lucide-react'
import { Button } from '@/components/ui/atoms/Button'
import { Input } from '@/components/ui/atoms/Input'
import { FormField } from '@/components/ui/molecules/FormField'

const TRUST_POINTS = [
  { icon: ShieldCheck, label: 'RBI-regulated lenders only' },
  { icon: Clock,       label: 'Offers in under 2 minutes' },
  { icon: TrendingUp,  label: 'Up to ₹10 lakh, 100% digital' },
  { icon: Star,        label: 'No impact on CIBIL score' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Enter a valid 10-digit Indian mobile number')
      return
    }

    setLoading(true)
    try {
      const params = new URLSearchParams(window.location.search)

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          mobile,
          ref_source: params.get('ref') ?? 'myntpe',
          utm_source: params.get('utm_source'),
          utm_medium: params.get('utm_medium'),
          utm_campaign: params.get('utm_campaign'),
        }),
      })

      const { data } = await res.json()
      if (!res.ok) throw new Error(data?.error ?? 'Failed to create lead')

      const otpRes = await fetch('/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead_id: data.id, mobile }),
      })
      const otpJson = await otpRes.json()

      const url = new URL('/onboarding/verify', window.location.origin)
      url.searchParams.set('lead_id', data.id)
      url.searchParams.set('mobile', mobile)
      if (otpJson?.data?.dev_otp) url.searchParams.set('dev_otp', otpJson.data.dev_otp)

      router.push(url.pathname + url.search)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left brand panel */}
      <div className="brand-panel hidden lg:flex lg:w-5/12 xl:w-2/5 flex-col justify-between p-10 text-white">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm ring-1 ring-white/20">
            <span className="text-sm font-bold text-white">M</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">MYNTPE<sup className="text-[8px] align-super">™</sup></span>
        </div>

        {/* Headline */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight">
              Instant Credit.<br />
              <span style={{ color: '#C97A2B' }}>Built for You.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              India's most trusted embedded lending platform. Get pre-approved offers from multiple
              RBI-registered lenders — fully digital, no paperwork.
            </p>
          </div>

          <div className="space-y-3">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Icon className="h-3.5 w-3.5 text-white/80" />
                </div>
                <span className="text-sm text-white/80">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom trust badges */}
        <div className="flex flex-wrap gap-3">
          {['RBI Regulated', 'ISO 27001', '256-bit Encrypted'].map(badge => (
            <span
              key={badge}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm"
            >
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
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">1</span>
              <span className="text-xs font-medium text-primary">Your Details</span>
            </div>
            <div className="h-px flex-1 bg-border" />
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-border text-[10px] font-medium text-muted-fg">2</span>
            <div className="h-px flex-1 bg-border" />
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-border text-[10px] font-medium text-muted-fg">3</span>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-surface p-8 card-shadow">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Apply for a Personal Loan</h1>
            <p className="mt-1.5 text-sm text-muted-fg">Get offers from top lenders in under 2 minutes.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <FormField label="Full Name" hint="Helps personalize your loan journey">
                <Input
                  placeholder="Rahul Sharma"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  autoComplete="name"
                />
              </FormField>

              <FormField label="Mobile Number" required error={error}>
                <div className="flex">
                  <span className="inline-flex items-center rounded-l-lg border border-r-0 border-border bg-surface-raised px-3 text-sm font-medium text-muted-fg">
                    +91
                  </span>
                  <Input
                    type="tel"
                    placeholder="98765 43210"
                    value={mobile}
                    onChange={e => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    maxLength={10}
                    autoComplete="tel"
                    error={!!error}
                    className="rounded-l-none"
                  />
                </div>
              </FormField>

              <button
                type="submit"
                disabled={loading}
                className="relative w-full overflow-hidden rounded-xl py-3.5 text-sm font-semibold text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending OTP…
                  </span>
                ) : (
                  'Get OTP →'
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-muted-fg">
              By continuing you agree to our{' '}
              <a href="#" className="text-primary hover:underline">Terms</a> and{' '}
              <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
              <br />
              <span className="mt-1 inline-block">Your data is encrypted and never sold.</span>
            </p>
          </div>

          {/* Mobile trust badges */}
          <div className="mt-5 flex flex-wrap justify-center gap-2 lg:hidden">
            {['RBI Regulated', 'ISO 27001', '256-bit Encrypted'].map(badge => (
              <span
                key={badge}
                className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-fg"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
