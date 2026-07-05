'use client'
import { useState, useRef, useEffect, useCallback, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/atoms/Button'

function VerifyForm() {
  const router = useRouter()
  const params = useSearchParams()
  const leadId = params.get('lead_id') ?? ''
  const mobile = params.get('mobile') ?? ''
  const devOtp = params.get('dev_otp') ?? ''

  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]
    next[i] = val
    setOtp(next)
    if (val && i < 5) inputs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) inputs.current[i - 1]?.focus()
  }

  const submit = useCallback(async (code: string) => {
    if (code.length < 6) { setError('Enter the 6-digit OTP'); return }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead_id: leadId, mobile, code }),
      })
      if (!res.ok) {
        const { error: msg } = await res.json()
        setError(msg ?? 'Invalid OTP')
        return
      }
      router.push(`/onboarding/consent?lead_id=${leadId}&mobile=${encodeURIComponent(mobile)}`)
    } catch {
      setError('Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }, [leadId, mobile, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    submit(otp.join(''))
  }

  // Auto-fill + auto-submit in dev mode when dev_otp is present in URL
  useEffect(() => {
    if (!devOtp || devOtp.length !== 6) return
    setOtp(devOtp.split(''))
    const t = setTimeout(() => submit(devOtp), 700)
    return () => clearTimeout(t)
  }, [devOtp, submit])

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-raised px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 card-shadow">
        <h1 className="text-xl font-bold text-foreground">Verify OTP</h1>
        <p className="mt-1 text-sm text-muted-fg">
          Sent to <span className="font-medium text-foreground">{mobile}</span>
        </p>

        {devOtp && (
          <p className="mt-3 rounded-lg bg-warning px-3 py-2 text-xs font-medium text-warning-fg">
            Dev mode — auto-filling OTP
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex gap-2 justify-center">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                className="h-12 w-10 rounded-md border border-border bg-surface text-center text-lg font-semibold text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            ))}
          </div>

          {error && <p className="mt-3 text-center text-xs text-danger-fg">{error}</p>}

          <Button type="submit" className="mt-6 w-full" loading={loading}>
            Verify
          </Button>
        </form>
      </div>
    </div>
  )
}

export default function VerifyPage() {
  return <Suspense><VerifyForm /></Suspense>
}
