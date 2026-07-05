'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/atoms/Button'
import { Input } from '@/components/ui/atoms/Input'
import { FormField } from '@/components/ui/molecules/FormField'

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
      // Get UTM params from URL (passed from myntpe.com redirect)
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

      // Send OTP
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
    <div className="flex min-h-screen items-center justify-center bg-surface-raised px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 card-shadow">
        {/* Logo */}
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-white">CA</span>
          </div>
          <span className="font-semibold text-foreground">CredArc</span>
        </div>

        <h1 className="text-xl font-bold text-foreground">Apply for a Personal Loan</h1>
        <p className="mt-1 text-sm text-muted-fg">Get offers from top lenders in minutes.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <FormField label="Full Name" hint="Optional — helps personalize your journey">
            <Input
              placeholder="Rahul Sharma"
              value={name}
              onChange={e => setName(e.target.value)}
              autoComplete="name"
            />
          </FormField>

          <FormField label="Mobile Number" required error={error}>
            <Input
              type="tel"
              placeholder="9876543210"
              value={mobile}
              onChange={e => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              maxLength={10}
              autoComplete="tel"
              error={!!error}
            />
          </FormField>

          <Button type="submit" className="w-full mt-2" loading={loading}>
            Get OTP
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-muted-fg">
          By continuing you agree to our{' '}
          <a href="#" className="text-primary hover:underline">Terms</a> and{' '}
          <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  )
}
