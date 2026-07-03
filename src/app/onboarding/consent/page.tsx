'use client'
import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/atoms/Button'

function ConsentForm() {
  const router = useRouter()
  const params = useSearchParams()
  const leadId = params.get('lead_id') ?? ''
  const mobile = params.get('mobile') ?? ''

  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleContinue = async () => {
    setLoading(true)
    // Consent is recorded server-side when initiating the KFT flow.
    // This screen captures the user's explicit agreement before we proceed.
    router.push(`/onboarding/redirect?lead_id=${leadId}&mobile=${encodeURIComponent(mobile)}`)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-raised px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 card-shadow">
        <h1 className="text-xl font-bold text-foreground">Data Consent</h1>
        <p className="mt-2 text-sm text-muted-fg leading-relaxed">
          To process your loan application, we will share your information with our lending partners.
          This includes your name, mobile number, and the loan details you provide.
        </p>

        <ul className="mt-4 space-y-2 text-sm text-foreground-subtle">
          {[
            'Your data is encrypted and stored securely',
            'Only shared with RBI-registered lenders',
            'You can withdraw consent at any time',
          ].map(t => (
            <li key={t} className="flex items-start gap-2">
              <span className="mt-0.5 text-success-fg">✓</span>
              {t}
            </li>
          ))}
        </ul>

        <label className="mt-6 flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={e => setAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-primary"
          />
          <span className="text-sm text-foreground">
            I agree to share my data with lending partners for the purpose of processing my loan application.
          </span>
        </label>

        <Button
          className="mt-6 w-full"
          disabled={!agreed}
          loading={loading}
          onClick={handleContinue}
        >
          Continue to Loan Offers
        </Button>
      </div>
    </div>
  )
}

export default function ConsentPage() {
  return <Suspense><ConsentForm /></Suspense>
}
