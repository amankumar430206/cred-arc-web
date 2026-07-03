'use client'
import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Spinner } from '@/components/ui/atoms/Spinner'

function RedirectFlow() {
  const params = useSearchParams()
  const leadId = params.get('lead_id') ?? ''
  const [status, setStatus] = useState<'loading' | 'redirecting' | 'error'>('loading')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (!leadId) return

    const initiate = async () => {
      try {
        const res = await fetch('/api/loans/embed/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead_id: leadId }),
        })
        const { data, error } = await res.json()
        if (!res.ok || !data?.journeyUrl) throw new Error(error ?? 'Failed to initiate journey')

        setStatus('redirecting')
        setTimeout(() => { window.location.href = data.journeyUrl }, 500)
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Something went wrong')
        setStatus('error')
      }
    }

    initiate()
  }, [leadId])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-raised px-4 gap-4">
      {status === 'error' ? (
        <div className="w-full max-w-sm rounded-2xl border border-danger-border bg-surface p-8 text-center card-shadow">
          <p className="text-sm font-medium text-danger-fg">Something went wrong</p>
          <p className="mt-1 text-xs text-muted-fg">{errorMsg}</p>
          <button
            onClick={() => window.history.back()}
            className="mt-4 text-xs text-primary hover:underline"
          >
            Go back
          </button>
        </div>
      ) : (
        <>
          <Spinner size="lg" />
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">
              {status === 'redirecting' ? 'Taking you to your loan offers…' : 'Preparing your personalized loan offers…'}
            </p>
            <p className="mt-1 text-xs text-muted-fg">This takes just a moment.</p>
          </div>
        </>
      )}
    </div>
  )
}

export default function RedirectPage() {
  return <Suspense><RedirectFlow /></Suspense>
}
