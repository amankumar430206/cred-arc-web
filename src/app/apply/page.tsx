'use client'
import { useState, useRef } from 'react'
import { Building2, User, BarChart3, Banknote, CheckCircle2, Upload, X } from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

interface FilePayload { name: string; size: number; type: string; data: string }

interface FormData {
  // Step 1 — Company
  company_name: string
  industry: string
  incorporation_date: string
  gst_number: string
  incorporation_cert: FilePayload | null

  // Step 2 — Director
  director_name: string
  mobile: string
  email: string
  id_number: string
  id_type: 'aadhaar' | 'pan' | ''

  // Step 3 — Business
  client_count: string
  invoices_per_month: string
  avg_billing_cycle_days: string
  avg_bill_value: string
  annual_turnover: string

  // Step 4 — Financing
  required_amount: string
  financing_type: string
  company_deck: FilePayload | null
}

// ─── Constants ───────────────────────────────────────────────────────────────

const INDUSTRIES = [
  'Manufacturing', 'Trading & Distribution', 'IT & Technology', 'Healthcare & Pharma',
  'Construction & Real Estate', 'Retail & E-commerce', 'Logistics & Transport',
  'Food & Beverages', 'Textiles & Apparel', 'Education', 'Media & Entertainment', 'Other',
]

const FINANCING_TYPES = [
  'Invoice Discounting', 'Working Capital Loan', 'Bill Discounting',
  'Purchase Order Financing', 'Overdraft / CC Limit',
]

const STEPS = [
  { label: 'Company',   icon: Building2 },
  { label: 'Director',  icon: User },
  { label: 'Business',  icon: BarChart3 },
  { label: 'Financing', icon: Banknote },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function toBase64(file: File): Promise<FilePayload> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve({
      name: file.name,
      size: file.size,
      type: file.type,
      data: (reader.result as string).split(',')[1],
    })
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Field({ label, required, error, hint, children }: {
  label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">
        {label} {required && <span className="text-danger-fg">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted-fg">{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger-fg">{error}</p>}
    </div>
  )
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border px-3.5 py-2.5 text-sm text-foreground bg-surface placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${err ? 'border-danger-fg/50' : 'border-border focus:border-primary'}`

function FileDropzone({ label, accept, value, onChange }: {
  label: string; accept: string; value: FilePayload | null; onChange: (f: FilePayload | null) => void
}) {
  const ref = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    if (file.size > 20 * 1024 * 1024) { alert('File must be under 20 MB'); return }
    onChange(await toBase64(file))
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  if (value) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-border bg-surface-raised px-4 py-3">
        <div>
          <p className="text-sm font-medium text-foreground">{value.name}</p>
          <p className="text-xs text-muted-fg">{formatFileSize(value.size)}</p>
        </div>
        <button onClick={() => onChange(null)} className="rounded-lg p-1.5 text-muted-fg hover:bg-danger/10 hover:text-danger-fg transition-colors">
          <X className="h-4 w-4" />
        </button>
      </div>
    )
  }

  return (
    <div
      onDrop={onDrop}
      onDragOver={e => e.preventDefault()}
      onClick={() => ref.current?.click()}
      className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border bg-surface px-4 py-6 text-center transition-colors hover:border-primary/40 hover:bg-primary-subtle/30"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-subtle">
        <Upload className="h-4 w-4 text-primary" />
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">Drop {label} here</p>
        <p className="text-xs text-muted-fg">or click to browse · Max 20 MB</p>
      </div>
      <input ref={ref} type="file" accept={accept} className="sr-only" onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }} />
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

const EMPTY: FormData = {
  company_name: '', industry: '', incorporation_date: '', gst_number: '', incorporation_cert: null,
  director_name: '', mobile: '', email: '', id_number: '', id_type: '',
  client_count: '', invoices_per_month: '', avg_billing_cycle_days: '', avg_bill_value: '', annual_turnover: '',
  required_amount: '', financing_type: '', company_deck: null,
}

const TEST_DATA: FormData = {
  company_name: 'Acme Trading Pvt Ltd',
  industry: 'Trading & Distribution',
  incorporation_date: '06/18',
  gst_number: '27AABCU9603R1ZX',
  incorporation_cert: null,
  director_name: 'Rajesh Mehta',
  mobile: '9876543210',
  email: 'rajesh@acmetrade.in',
  id_type: 'pan',
  id_number: 'AABPM1234C',
  client_count: '250',
  invoices_per_month: '120',
  avg_billing_cycle_days: '45',
  avg_bill_value: '250000',
  annual_turnover: '30000000',
  required_amount: '5000000',
  financing_type: 'Invoice Discounting',
  company_deck: null,
}

export default function ApplyPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(TEST_DATA)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState<{ id: string; company: string } | null>(null)
  const [submitError, setSubmitError] = useState('')

  const set = <K extends keyof FormData>(k: K, v: FormData[K]) =>
    setForm(f => ({ ...f, [k]: v }))

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {}

    if (step === 0) {
      if (!form.company_name.trim()) e.company_name = 'Required'
      if (!form.industry) e.industry = 'Required'
      if (!form.incorporation_date.trim()) {
        e.incorporation_date = 'Required'
      } else if (!/^\d{2}\/\d{2}$/.test(form.incorporation_date)) {
        e.incorporation_date = 'Format: MM/YY'
      } else {
        const month = parseInt(form.incorporation_date.slice(0, 2))
        if (month < 1 || month > 12) e.incorporation_date = 'Month must be 01–12'
      }
      if (form.gst_number && !/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(form.gst_number)) {
        e.gst_number = 'Invalid GST format (e.g. 27AABCU9603R1ZX)'
      }
    }

    if (step === 1) {
      if (!form.director_name.trim()) e.director_name = 'Required'
      if (!form.mobile || !/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Enter a valid 10-digit mobile'
      if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
      if (form.id_type && !form.id_number.trim()) {
        e.id_number = 'Enter the ID number'
      } else if (!form.id_type && form.id_number.trim()) {
        e.id_type = 'Select ID type'
      } else if (form.id_type === 'aadhaar' && !/^\d{12}$/.test(form.id_number.replace(/\s/g, ''))) {
        e.id_number = 'Aadhaar must be 12 digits'
      } else if (form.id_type === 'pan' && !/^[A-Z]{5}\d{4}[A-Z]$/.test(form.id_number.toUpperCase())) {
        e.id_number = 'PAN format: ABCDE1234F'
      }
    }

    if (step === 2) {
      if (form.client_count && Number(form.client_count) < 1) e.client_count = 'Must be at least 1'
      if (form.invoices_per_month && Number(form.invoices_per_month) < 1) e.invoices_per_month = 'Must be at least 1'
      if (form.avg_billing_cycle_days && Number(form.avg_billing_cycle_days) < 1) e.avg_billing_cycle_days = 'Must be at least 1 day'
      if (form.avg_bill_value && Number(form.avg_bill_value) < 1) e.avg_bill_value = 'Must be a positive amount'
      if (form.annual_turnover && Number(form.annual_turnover) < 1) e.annual_turnover = 'Must be a positive amount'
    }

    if (step === 3) {
      if (!form.financing_type) e.financing_type = 'Please select a financing type'
      if (form.required_amount && Number(form.required_amount) < 100000) {
        e.required_amount = 'Minimum amount is ₹1,00,000'
      }
    }

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validate()) setStep(s => s + 1) }
  const back = () => setStep(s => s - 1)

  const submit = async () => {
    if (!validate()) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const body = {
        ...form,
        client_count: form.client_count ? Number(form.client_count) : undefined,
        invoices_per_month: form.invoices_per_month ? Number(form.invoices_per_month) : undefined,
        avg_billing_cycle_days: form.avg_billing_cycle_days ? Number(form.avg_billing_cycle_days) : undefined,
        avg_bill_value: form.avg_bill_value ? Number(form.avg_bill_value) : undefined,
        annual_turnover: form.annual_turnover ? Number(form.annual_turnover) : undefined,
        required_amount: form.required_amount ? Number(form.required_amount) : undefined,
        id_type: form.id_type || undefined,
        gst_number: form.gst_number || undefined,
        id_number: form.id_number || undefined,
      }
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Submission failed')
      setDone({ id: json.data.id, company: json.data.company_name })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  // ─── Success screen ───────────────────────────────────────────────────────
  if (done) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-surface-raised px-6 py-16">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-success">
            <CheckCircle2 className="h-8 w-8 text-success-fg" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Application Submitted!</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-fg">
            Thank you, <strong>{done.company}</strong>. Our team will review your application
            and reach out within 2 business days.
          </p>
          <div className="mt-5 rounded-xl border border-border bg-surface p-4 text-left">
            <p className="text-xs font-medium text-muted-fg">Reference ID</p>
            <p className="mt-0.5 font-mono text-sm text-foreground">{done.id}</p>
          </div>
          <button
            onClick={() => { setDone(null); setForm(EMPTY); setStep(0) }}
            className="mt-6 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}
          >
            Submit Another Application
          </button>
        </div>
      </div>
    )
  }

  // ─── Form layout ─────────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen">
      {/* Left brand panel */}
      <div className="brand-panel hidden lg:flex lg:w-5/12 xl:w-2/5 flex-col justify-between p-10 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
            <span className="text-sm font-bold">M</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">MYNTPE<sup className="text-[8px] align-super">™</sup></span>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold leading-tight">
              Working Capital<br />
              <span style={{ color: '#C97A2B' }}>Made Simple.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Access invoice discounting, working capital loans, and credit facilities from
              RBI-registered lenders. Apply once — compare multiple offers.
            </p>
          </div>

          {/* Step progress on left panel */}
          <div className="space-y-2">
            {STEPS.map(({ label, icon: Icon }, i) => (
              <div key={i} className={`flex items-center gap-3 rounded-xl p-3 transition-all ${i === step ? 'bg-white/15' : 'opacity-50'}`}>
                <div className={`flex h-7 w-7 items-center justify-center rounded-lg shrink-0 ${i < step ? 'bg-[#C97A2B]' : i === step ? 'bg-white/20' : 'bg-white/10'}`}>
                  {i < step ? <CheckCircle2 className="h-4 w-4 text-white" /> : <Icon className="h-3.5 w-3.5 text-white/80" />}
                </div>
                <span className={`text-sm font-medium ${i === step ? 'text-white' : 'text-white/60'}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {['RBI Regulated', 'ISO 27001', 'DPDP Compliant'].map(b => (
            <span key={b} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">{b}</span>
          ))}
        </div>
      </div>

      {/* Right form area */}
      <div className="flex flex-1 flex-col items-center justify-center bg-surface-raised px-6 py-12">
        {/* Mobile logo */}
        <div className="mb-6 flex items-center gap-2 lg:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary">
            <span className="text-sm font-bold text-white">M</span>
          </div>
          <span className="font-semibold">MYNTPE<sup className="text-[8px] align-super">™</sup></span>
        </div>

        {/* Mobile step indicator */}
        <div className="mb-6 flex items-center gap-1.5 lg:hidden">
          {STEPS.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all ${i === step ? 'w-6 bg-primary' : i < step ? 'w-3 bg-primary/40' : 'w-3 bg-border'}`} />
          ))}
        </div>

        <div className="w-full max-w-xl">
          <div className="rounded-2xl border border-border bg-surface p-8 card-shadow">
            {/* Step header */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-subtle">
                {(() => { const Icon = STEPS[step].icon; return <Icon className="h-4.5 w-4.5 text-primary" /> })()}
              </div>
              <div>
                <p className="text-xs font-medium text-muted-fg">Step {step + 1} of {STEPS.length}</p>
                <h1 className="text-lg font-bold text-foreground">{
                  ['Company Details', 'Director & Contact', 'Business Metrics', 'Financing Requirements'][step]
                }</h1>
              </div>
            </div>

            {/* ─── Step 1: Company ───────────────────────────────────────── */}
            {step === 0 && (
              <div className="space-y-4">
                <Field label="Company Name" required error={errors.company_name}>
                  <input className={inputCls(errors.company_name)} placeholder="Acme Trading Pvt Ltd"
                    value={form.company_name} onChange={e => set('company_name', e.target.value)} />
                </Field>

                <Field label="Industry" required error={errors.industry}>
                  <select className={inputCls(errors.industry)} value={form.industry} onChange={e => set('industry', e.target.value)}>
                    <option value="">Select industry…</option>
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Incorporation Date" required error={errors.incorporation_date} hint="MM/YY format">
                    <input className={inputCls(errors.incorporation_date)} placeholder="06/18"
                      value={form.incorporation_date}
                      onChange={e => {
                        let v = e.target.value.replace(/[^\d/]/g, '')
                        if (v.length === 2 && !v.includes('/')) v += '/'
                        set('incorporation_date', v.slice(0, 5))
                      }} />
                  </Field>
                  <Field label="GST Number" hint="Optional" error={errors.gst_number}>
                    <input className={inputCls(errors.gst_number)} placeholder="27AABCU9603R1ZX"
                      value={form.gst_number} onChange={e => set('gst_number', e.target.value.toUpperCase())} />
                  </Field>
                </div>

                <Field label="Incorporation Certificate" hint="PDF · Max 20 MB">
                  <FileDropzone label="incorporation certificate" accept=".pdf,application/pdf"
                    value={form.incorporation_cert} onChange={v => set('incorporation_cert', v)} />
                </Field>
              </div>
            )}

            {/* ─── Step 2: Director ──────────────────────────────────────── */}
            {step === 1 && (
              <div className="space-y-4">
                <Field label="Director Name" required error={errors.director_name}>
                  <input className={inputCls(errors.director_name)} placeholder="Rajesh Mehta"
                    value={form.director_name} onChange={e => set('director_name', e.target.value)} />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Mobile Number" required error={errors.mobile}>
                    <div className="flex">
                      <span className="inline-flex items-center rounded-l-xl border border-r-0 border-border bg-surface-raised px-3 text-sm font-medium text-muted-fg">+91</span>
                      <input className={`${inputCls(errors.mobile)} rounded-l-none`} type="tel" placeholder="9876543210"
                        value={form.mobile} onChange={e => set('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} />
                    </div>
                  </Field>
                  <Field label="Email ID" required error={errors.email}>
                    <input className={inputCls(errors.email)} type="email" placeholder="rajesh@acme.com"
                      value={form.email} onChange={e => set('email', e.target.value)} />
                  </Field>
                </div>

                <Field label="Aadhaar / PAN Number" hint="We keep this encrypted" error={errors.id_number || errors.id_type}>
                  <div className="flex gap-2">
                    <select
                      value={form.id_type}
                      onChange={e => set('id_type', e.target.value as 'aadhaar' | 'pan' | '')}
                      className={`w-28 shrink-0 rounded-xl border bg-surface px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 ${errors.id_type ? 'border-danger-fg/50' : 'border-border'}`}
                    >
                      <option value="">Type</option>
                      <option value="aadhaar">Aadhaar</option>
                      <option value="pan">PAN</option>
                    </select>
                    <input className={inputCls(errors.id_number)} placeholder={form.id_type === 'pan' ? 'ABCDE1234F' : '1234 5678 9012'}
                      value={form.id_number} onChange={e => set('id_number', e.target.value)} />
                  </div>
                </Field>
              </div>
            )}

            {/* ─── Step 3: Business ──────────────────────────────────────── */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Active Client Base" hint="Number of clients" error={errors.client_count}>
                    <input className={inputCls(errors.client_count)} type="number" min="1" placeholder="250"
                      value={form.client_count} onChange={e => set('client_count', e.target.value)} />
                  </Field>
                  <Field label="Invoices / Month" hint="Volume of invoices" error={errors.invoices_per_month}>
                    <input className={inputCls(errors.invoices_per_month)} type="number" min="1" placeholder="120"
                      value={form.invoices_per_month} onChange={e => set('invoices_per_month', e.target.value)} />
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Avg Billing Cycle" hint="In days" error={errors.avg_billing_cycle_days}>
                    <input className={inputCls(errors.avg_billing_cycle_days)} type="number" min="1" placeholder="45"
                      value={form.avg_billing_cycle_days} onChange={e => set('avg_billing_cycle_days', e.target.value)} />
                  </Field>
                  <Field label="Avg Bill Value" hint="In ₹" error={errors.avg_bill_value}>
                    <input className={inputCls(errors.avg_bill_value)} type="number" min="1" placeholder="250000"
                      value={form.avg_bill_value} onChange={e => set('avg_bill_value', e.target.value)} />
                  </Field>
                </div>

                <Field label="Annual Turnover" hint="In ₹ — approximate is fine" error={errors.annual_turnover}>
                  <input className={inputCls(errors.annual_turnover)} type="number" min="1" placeholder="10000000"
                    value={form.annual_turnover} onChange={e => set('annual_turnover', e.target.value)} />
                </Field>
              </div>
            )}

            {/* ─── Step 4: Financing ─────────────────────────────────────── */}
            {step === 3 && (
              <div className="space-y-4">
                <Field label="Type of Financing" required error={errors.financing_type}>
                  <div className="grid grid-cols-1 gap-2">
                    {FINANCING_TYPES.map(f => (
                      <label key={f} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-all ${form.financing_type === f ? 'border-primary bg-primary-subtle' : 'border-border hover:bg-surface-raised'}`}>
                        <input type="radio" name="financing_type" value={f} checked={form.financing_type === f}
                          onChange={() => set('financing_type', f)} className="accent-primary" />
                        <span className="text-sm font-medium text-foreground">{f}</span>
                      </label>
                    ))}
                  </div>
                </Field>

                <Field label="Required Amount" hint="In ₹ · Minimum ₹1,00,000" error={errors.required_amount}>
                  <input className={inputCls(errors.required_amount)} type="number" min="100000" placeholder="5000000"
                    value={form.required_amount} onChange={e => set('required_amount', e.target.value)} />
                </Field>

                <Field label="Company Deck / Pitch Deck" hint="PDF or PPT · Max 20 MB">
                  <FileDropzone label="company deck" accept=".pdf,.ppt,.pptx,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                    value={form.company_deck} onChange={v => set('company_deck', v)} />
                </Field>

                {submitError && (
                  <div className="rounded-lg bg-danger px-4 py-3 text-sm text-danger-fg">
                    {submitError}
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center gap-3">
              {step > 0 && (
                <button onClick={back}
                  className="flex-1 rounded-xl border border-border py-3 text-sm font-semibold text-foreground hover:bg-surface-raised transition-colors">
                  ← Back
                </button>
              )}
              {step < STEPS.length - 1 ? (
                <button onClick={next}
                  className="flex-1 rounded-xl py-3 text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}>
                  Continue →
                </button>
              ) : (
                <button onClick={submit} disabled={submitting}
                  className="flex-1 rounded-xl py-3 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #C97A2B 0%, #B56A20 100%)' }}>
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Submitting…
                    </span>
                  ) : 'Submit Application →'}
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-muted-fg">
            Your information is encrypted and shared only with RBI-regulated lenders.
          </p>
        </div>
      </div>
    </div>
  )
}
