'use client'
import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Spinner } from '@/components/ui/atoms/Spinner'
import { XCircle, ShieldOff, PhoneCall } from 'lucide-react'

interface FailureItem {
  rule: string
  label: string
  reason: string
}

interface IneligibleData {
  eligible: false
  score: number | null
  failures: FailureItem[]
  checkId: string
}

function RejectionScreen({ data }: { data: IneligibleData }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-raised px-4 py-10">
      <div className="w-full max-w-sm space-y-4">

        {/* Header card */}
        <div className="rounded-2xl border border-border bg-surface p-8 text-center card-shadow">
          <div className="flex justify-center mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-danger/10">
              <ShieldOff className="h-7 w-7 text-danger-fg" />
            </div>
          </div>
          <h1 className="text-lg font-bold text-foreground">Not eligible at this time</h1>
          <p className="mt-2 text-sm text-muted-fg leading-relaxed">
            Based on your credit profile, we're unable to process a loan application right now.
          </p>
          {data.score !== null && (
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-surface-raised px-3 py-1.5 text-xs font-medium text-muted-fg">
              CIBIL score: <span className="font-bold text-foreground">{data.score}</span>
            </div>
          )}
        </div>

        {/* Failure reasons */}
        {data.failures.length > 0 && (
          <div className="rounded-2xl border border-border bg-surface card-shadow overflow-hidden">
            <div className="px-5 py-3 border-b border-border">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-fg">Reasons</p>
            </div>
            <ul className="divide-y divide-border">
              {data.failures.map(f => (
                <li key={f.rule} className="flex items-start gap-3 px-5 py-3">
                  <XCircle className="h-4 w-4 text-danger-fg mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground">{f.label}</p>
                    <p className="text-xs text-muted-fg mt-0.5">{f.reason}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Next steps */}
        <div className="rounded-2xl border border-border bg-surface p-5 card-shadow">
          <div className="flex items-center gap-2 mb-3">
            <PhoneCall className="h-4 w-4 text-primary shrink-0" />
            <p className="text-xs font-semibold text-foreground">What can you do?</p>
          </div>
          <ul className="space-y-2 text-xs text-muted-fg">
            <li>• Clear any existing overdue balances on your accounts.</li>
            <li>• Avoid multiple loan enquiries in a short period.</li>
            <li>• Maintain a clean repayment track for 6–12 months and reapply.</li>
          </ul>
        </div>

        <p className="text-center text-[10px] text-muted-fg">Ref: {data.checkId}</p>
      </div>
    </div>
  )
}

function RedirectFlow() {
  const params = useSearchParams()
  const leadId = params.get('lead_id') ?? ''
  const [status, setStatus] = useState<'loading' | 'redirecting' | 'ineligible' | 'error'>('loading')
  const [errorMsg, setErrorMsg] = useState('')
  const [ineligibleData, setIneligibleData] = useState<IneligibleData | null>(null)

  useEffect(() => {
    if (!leadId) return

    const initiate = async () => {
      try {
        const res = await fetch('/api/loans/embed/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead_id: leadId }),
        })
        const json = await res.json()

        if (res.status === 422 && json.data?.eligible === false) {
          setIneligibleData(json.data)
          setStatus('ineligible')
          return
        }

        if (!res.ok || !json.data?.journeyUrl) {
          throw new Error(json.error ?? 'Failed to initiate journey')
        }

        setStatus('redirecting')
        setTimeout(() => { window.location.href = json.data.journeyUrl }, 500)
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Something went wrong')
        setStatus('error')
      }
    }

    initiate()
  }, [leadId])

  if (status === 'ineligible' && ineligibleData) {
    return <RejectionScreen data={ineligibleData} />
  }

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
              {status === 'redirecting' ? 'Taking you to your loan offers…' : 'Checking your eligibility…'}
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
