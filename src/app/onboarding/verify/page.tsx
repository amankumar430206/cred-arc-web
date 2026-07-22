'use client'
import { useState, useRef, useEffect, useCallback, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { MessageSquare, RefreshCw } from 'lucide-react'

function VerifyForm() {
  const router = useRouter()
  const params = useSearchParams()
  const leadId = params.get('lead_id') ?? ''
  const mobile = params.get('mobile') ?? ''
  const devOtp = params.get('dev_otp') ?? ''

  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendCountdown, setResendCountdown] = useState(30)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (resendCountdown <= 0) return
    const t = setInterval(() => setResendCountdown(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [resendCountdown])

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]
    next[i] = val
    setOtp(next)
    if (val && i < 5) inputs.current[i + 1]?.focus()
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) {
      setOtp(pasted.split(''))
      inputs.current[5]?.focus()
    }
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
        setError(msg ?? 'Invalid OTP. Please try again.')
        return
      }
      router.push(`/onboarding/consent?lead_id=${leadId}&mobile=${encodeURIComponent(mobile)}`)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [leadId, mobile, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    submit(otp.join(''))
  }

  useEffect(() => {
    if (!devOtp || devOtp.length !== 6) return
    setOtp(devOtp.split(''))
    const t = setTimeout(() => submit(devOtp), 700)
    return () => clearTimeout(t)
  }, [devOtp, submit])

  const maskedMobile = mobile ? `+91 ${mobile.slice(0, 2)}XXXXX${mobile.slice(7)}` : ''
  const filled = otp.every(d => d !== '')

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
            <MessageSquare className="h-7 w-7 text-white/80" />
          </div>
          <h2 className="text-2xl font-bold leading-snug">
            One step away from your<br />
            <span style={{ color: '#C97A2B' }}>loan offers.</span>
          </h2>
          <p className="text-sm leading-relaxed text-white/70">
            We sent a 6-digit code to verify your mobile number.
            This keeps your application secure.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {['RBI Regulated', 'ISO 27001', '256-bit Encrypted'].map(badge => (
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
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">2</span>
            <div className="h-px flex-1 bg-border" />
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-border text-[10px] font-medium text-muted-fg">3</span>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-surface p-8 card-shadow">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Verify Your Number</h1>
            <p className="mt-1.5 text-sm text-muted-fg">
              OTP sent to <span className="font-semibold text-foreground">{maskedMobile}</span>
            </p>

            {devOtp && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-warning px-3 py-2 text-xs font-medium text-warning-fg">
                <span>Dev mode — auto-filling OTP</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7">
              <div className="flex justify-center gap-2.5" onPaste={handlePaste}>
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
                    className={`h-13 w-11 rounded-xl border-2 bg-surface text-center text-xl font-bold text-foreground transition-all focus:outline-none ${
                      digit
                        ? 'border-primary bg-primary-subtle text-primary'
                        : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20'
                    } ${error ? 'border-danger-fg/50' : ''}`}
                  />
                ))}
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2 rounded-lg bg-danger px-4 py-3 text-sm text-danger-fg">
                  <span className="mt-0.5 shrink-0 text-base">⚠</span>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !filled}
                className="mt-6 w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Verifying…
                  </span>
                ) : (
                  'Verify & Continue →'
                )}
              </button>
            </form>

            <div className="mt-5 flex items-center justify-center gap-1 text-xs text-muted-fg">
              {resendCountdown > 0 ? (
                <span>Resend OTP in <span className="font-medium text-foreground">{resendCountdown}s</span></span>
              ) : (
                <button
                  onClick={() => setResendCountdown(30)}
                  className="flex items-center gap-1.5 font-medium text-primary hover:underline"
                >
                  <RefreshCw className="h-3 w-3" />
                  Resend OTP
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-muted-fg">
            Wrong number?{' '}
            <a href="/onboarding" className="font-medium text-primary hover:underline">Go back</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function VerifyPage() {
  return <Suspense><VerifyForm /></Suspense>
}
