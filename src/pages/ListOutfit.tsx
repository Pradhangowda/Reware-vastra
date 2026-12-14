import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react'
import { categories, inr, products } from '../data/catalog'
import { useStore } from '../store/StoreContext'
import { DemoNote, Field } from '../components/ui'

type Mode = 'rent' | 'resale' | 'both'

interface FormState {
  name: string
  category: string
  designer: string
  originalPrice: string
  size: string
  condition: string
  purchaseYear: string
  mode: Mode
  rentalPrice: string
  resalePrice: string
  notes: string
  invoice: string
}

const steps = ['Photographs', 'Garment details', 'Pricing & documents', 'Review & submit']

const conditionOptions = [
  { value: '9.5', label: 'Like new — unworn or worn once' },
  { value: '9', label: 'Excellent — no visible wear' },
  { value: '8.5', label: 'Very good — minor handling' },
  { value: '8', label: 'Good — light wear, cleaned' },
  { value: '7', label: 'Fair — visible wear, disclosed' },
]

const assessmentRows = [
  { key: 'Fabric condition', score: 9.2, note: 'Silk weave intact, no thinning detected in sample frames.' },
  { key: 'Colour consistency', score: 9.0, note: 'Slight tonal variation along inner hem, consistent with handling.' },
  { key: 'Stains & marks', score: 8.6, note: 'Two low-contrast marks detected near hem; cleaning recommended.' },
  { key: 'Embroidery integrity', score: 9.4, note: 'Thread work appears secure; no loose sequins in sample frames.' },
  { key: 'Visible damage', score: 9.5, note: 'No tears, pulls or seam openings detected.' },
]

export default function ListOutfit() {
  const { addListing, user } = useStore()
  const [step, setStep] = useState(0)
  const [photos, setPhotos] = useState<{ url: string; name: string }[]>([])
  const [assessing, setAssessing] = useState(false)
  const [assessed, setAssessed] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState<{ id: string } | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const invoiceRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState<FormState>({
    name: '',
    category: '',
    designer: '',
    originalPrice: '',
    size: '',
    condition: '',
    purchaseYear: '',
    mode: 'both',
    rentalPrice: '',
    resalePrice: '',
    notes: '',
    invoice: '',
  })

  const overall = useMemo(
    () => (assessmentRows.reduce((s, r) => s + r.score, 0) / assessmentRows.length).toFixed(1),
    [],
  )

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  const addFiles = (files: FileList | null) => {
    if (!files) return
    const next = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 6 - photos.length)
      .map((f) => ({ url: URL.createObjectURL(f), name: f.name }))
    setPhotos((p) => [...p, ...next].slice(0, 6))
    setAssessed(false)
    setErrors((e) => ({ ...e, photos: '' }))
  }

  const runAssessment = () => {
    if (photos.length === 0) {
      setErrors((e) => ({ ...e, photos: 'Add at least one photograph to run the demo assessment.' }))
      return
    }
    setAssessing(true)
    setAssessed(false)
    window.setTimeout(() => {
      setAssessing(false)
      setAssessed(true)
    }, 1900)
  }

  const validateStep = () => {
    const e: Record<string, string> = {}
    if (step === 0 && photos.length === 0) e.photos = 'Upload at least one clear photograph of the garment.'
    if (step === 1) {
      if (!form.name.trim()) e.name = 'Garment name is required.'
      if (!form.category) e.category = 'Select a category.'
      if (!form.designer.trim()) e.designer = 'Designer or brand is required.'
      if (!form.originalPrice || Number(form.originalPrice) <= 0) e.originalPrice = 'Enter the original purchase price.'
      if (!form.size.trim()) e.size = 'Enter or select a size.'
      if (!form.condition) e.condition = 'Select the garment condition.'
      if (!form.purchaseYear || Number(form.purchaseYear) < 1990 || Number(form.purchaseYear) > 2026)
        e.purchaseYear = 'Enter a purchase year between 1990 and 2026.'
    }
    if (step === 2) {
      if ((form.mode === 'rent' || form.mode === 'both') && (!form.rentalPrice || Number(form.rentalPrice) <= 0))
        e.rentalPrice = 'Set a rental price for a 3-day cycle.'
      if ((form.mode === 'resale' || form.mode === 'both') && (!form.resalePrice || Number(form.resalePrice) <= 0))
        e.resalePrice = 'Set a resale price.'
      if (form.notes.trim().length > 0 && form.notes.trim().length < 20)
        e.notes = 'Add a little more detail (at least 20 characters), or leave it empty.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validateStep()) return
    setStep((s) => Math.min(s + 1, 3))
  }

  const submit = () => {
    if (!validateStep()) return
    const listing = addListing({
      name: form.name,
      designer: form.designer,
      category: form.category,
      modes: form.mode === 'both' ? ['rent', 'resale'] : form.mode === 'rent' ? ['rent'] : ['resale'],
      rentalPrice: Number(form.rentalPrice) || 0,
      resalePrice: Number(form.resalePrice) || 0,
      originalPrice: Number(form.originalPrice),
      size: form.size,
      condition: Number(form.condition),
      image: categories.find((c) => c.name === form.category)?.image ?? products[0].image,
      photoCount: photos.length,
    })
    setSubmitted({ id: listing.id })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    return (
      <div className="wrap max-w-2xl py-20 text-center lg:py-28">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-wine pulse-gold">
          <BadgeCheck size={34} strokeWidth={1.3} />
        </div>
        <p className="eyebrow mt-8">Listing received</p>
        <h1 className="mt-3 font-display text-[2.4rem] leading-tight text-charcoal sm:text-[2.9rem]">
          Thank you — your piece is in <span className="italic text-wine">review.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[0.9rem] leading-relaxed text-muted">
          Listing <span className="text-charcoal">{submitted.id}</span> has been recorded in this browser. In a live
          Rewear Vastra flow, our team would verify documents, complete a physical intake inspection and issue a garment
          passport before the piece goes live.
        </p>
        <div className="mx-auto mt-8 max-w-md border border-charcoal/10 bg-ivory-deep/40 p-6 text-left">
          {[
            ['Listing ID', submitted.id],
            ['Status', 'Pending review (demo)'],
            ['Visibility', 'Visible in your dashboard only'],
            ['Next step', 'Document & intake verification'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between border-b border-charcoal/10 py-2.5 last:border-0">
              <span className="text-[0.66rem] uppercase tracking-[0.14em] text-muted">{k}</span>
              <span className="text-[0.8rem] text-charcoal">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/dashboard?tab=listings" className="btn btn-primary">
            View in dashboard
          </Link>
          <button
            onClick={() => {
              setSubmitted(null)
              setStep(0)
              setPhotos([])
              setAssessed(false)
              setForm({
                name: '',
                category: '',
                designer: '',
                originalPrice: '',
                size: '',
                condition: '',
                purchaseYear: '',
                mode: 'both',
                rentalPrice: '',
                resalePrice: '',
                notes: '',
                invoice: '',
              })
            }}
            className="btn btn-outline"
          >
            List another outfit
          </button>
        </div>
        <DemoNote className="mx-auto mt-8 max-w-md">
          Demo submission — no data leaves your browser and no listing is published publicly.
        </DemoNote>
      </div>
    )
  }

  return (
    <div>
      <section className="border-b border-charcoal/10 bg-ivory-deep/50">
        <div className="wrap py-12 lg:py-16">
          <p className="eyebrow">For owners</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.4rem] leading-tight text-charcoal sm:text-[3.1rem]">
                List your outfit. <span className="italic text-wine">Earn from the archive.</span>
              </h1>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                Upload a few photographs, set your terms, and let Rewear Vastra handle verification, logistics, cleaning and
                payments. You keep control of price and availability.
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-3xl text-wine">10%</p>
              <p className="text-[0.6rem] uppercase tracking-[0.16em] text-muted">Sample platform fee</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[240px_1fr] lg:gap-16">
        {/* Stepper */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <ol className="flex gap-3 overflow-x-auto lg:flex-col lg:gap-0">
            {steps.map((s, i) => {
              const done = i < step
              const active = i === step
              return (
                <li key={s} className="relative flex min-w-max items-center gap-3 lg:min-w-0 lg:pb-8">
                  {i < steps.length - 1 && (
                    <span className="absolute left-[13px] top-7 hidden h-full w-px bg-charcoal/10 lg:block" />
                  )}
                  <span
                    className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.65rem] ${
                      done
                        ? 'border-wine bg-wine text-ivory'
                        : active
                          ? 'border-gold bg-gold/15 text-wine'
                          : 'border-charcoal/20 text-muted'
                    }`}
                  >
                    {done ? <Check size={12} /> : `0${i + 1}`}
                  </span>
                  <span
                    className={`text-[0.66rem] uppercase tracking-[0.14em] ${
                      active ? 'text-wine' : done ? 'text-charcoal' : 'text-muted'
                    }`}
                  >
                    {s}
                  </span>
                </li>
              )
            })}
          </ol>
          <div className="mt-6 hidden border-t border-charcoal/10 pt-6 lg:block">
            <p className="flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-muted">
              <ShieldCheck size={13} className="text-gold" /> Demo listing flow
            </p>
            <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">
              Photos and documents stay in your browser. No upload service is connected in this build.
            </p>
          </div>
        </aside>

        {/* Form */}
        <div>
          {step === 0 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal">Photographs</h2>
              <p className="mt-1.5 text-[0.84rem] text-muted">
                Front, back and a close-up of the embroidery. Natural light, plain background, no filters.
              </p>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  addFiles(e.dataTransfer.files)
                }}
                onClick={() => inputRef.current?.click()}
                className="mt-5 flex cursor-pointer flex-col items-center justify-center border border-dashed border-charcoal/25 bg-ivory-deep/30 px-6 py-14 text-center transition hover:border-gold hover:bg-gold/5"
              >
                <ImagePlus size={28} strokeWidth={1.2} className="text-gold" />
                <p className="mt-4 font-display text-lg text-charcoal">Drop photographs, or browse</p>
                <p className="mt-1 text-[0.72rem] text-muted">JPG or PNG · up to 6 images · demo only</p>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => addFiles(e.target.files)}
                />
              </div>
              {errors.photos && <p className="error-text">{errors.photos}</p>}

              {photos.length > 0 && (
                <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {photos.map((p) => (
                    <div key={p.url} className="group relative aspect-[3/4] overflow-hidden bg-ivory-deep">
                      <img src={p.url} alt={p.name} className="h-full w-full object-cover" />
                      <button
                        onClick={() => {
                          URL.revokeObjectURL(p.url)
                          setPhotos((prev) => prev.filter((x) => x.url !== p.url))
                          setAssessed(false)
                        }}
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ivory/90 text-wine opacity-0 transition group-hover:opacity-100"
                        aria-label="Remove photograph"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                  {photos.length < 6 && (
                    <button
                      onClick={() => inputRef.current?.click()}
                      className="flex aspect-[3/4] items-center justify-center border border-dashed border-charcoal/25 text-muted transition hover:border-gold hover:text-wine"
                      aria-label="Add more photographs"
                    >
                      <ImagePlus size={18} />
                    </button>
                  )}
                </div>
              )}

              {/* Demo assessment */}
              <div className="mt-8 border border-charcoal/10 bg-ivory p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-xl text-charcoal">
                      <Sparkles size={16} className="text-gold" /> Demo condition assessment
                    </h3>
                    <p className="mt-1 max-w-md text-[0.78rem] leading-relaxed text-muted">
                      Generate an indicative report from your photographs. This build uses fixed sample values — no AI
                      service is connected, and no verification is being performed.
                    </p>
                  </div>
                  <button onClick={runAssessment} disabled={assessing} className="btn btn-outline !px-4 !py-2.5 !text-[0.6rem]">
                    {assessing ? (
                      <>
                        <Loader2 size={13} className="animate-spin" /> Analysing…
                      </>
                    ) : assessed ? (
                      'Re-run demo assessment'
                    ) : (
                      'Run demo assessment'
                    )}
                  </button>
                </div>

                {assessing && (
                  <div className="mt-5 space-y-2.5">
                    {['Reading image frames', 'Checking fabric weave', 'Detecting stains & wear', 'Scoring condition'].map(
                      (t, i) => (
                        <div key={t} className="flex items-center gap-3 text-[0.74rem] text-muted">
                          <Loader2 size={12} className="animate-spin text-gold" style={{ animationDelay: `${i * 120}ms` }} />
                          {t}
                        </div>
                      ),
                    )}
                    <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-beige">
                      <div className="h-full w-1/2 animate-pulse rounded-full bg-gold" />
                    </div>
                  </div>
                )}

                {assessed && !assessing && (
                  <div className="mt-5 anim-up">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/10 pb-4">
                      <p className="text-[0.66rem] uppercase tracking-[0.16em] text-muted">Demo report</p>
                      <p className="font-display text-2xl text-wine">
                        {overall}
                        <span className="text-[0.7rem] text-muted"> / 10 suggested</span>
                      </p>
                    </div>
                    <ul className="mt-3 divide-y divide-charcoal/5">
                      {assessmentRows.map((r) => (
                        <li key={r.key} className="py-3">
                          <div className="flex items-center justify-between gap-4">
                            <p className="text-[0.8rem] text-charcoal">{r.key}</p>
                            <p className="font-display text-base text-wine">{r.score.toFixed(1)}</p>
                          </div>
                          <p className="mt-0.5 text-[0.72rem] text-muted">{r.note}</p>
                        </li>
                      ))}
                    </ul>
                    <DemoNote className="mt-4">
                      This is a clearly labelled demonstration output with fixed sample values. It is not the result of
                      an AI model or a physical inspection. Final grading is completed manually at intake.
                    </DemoNote>
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal">Garment details</h2>
              <p className="mt-1.5 text-[0.84rem] text-muted">
                Everything a renter needs to decide with confidence.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Garment name" required error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      placeholder="e.g. Rani Bagh Lehenga"
                      className={`field ${errors.name ? 'field-error' : ''}`}
                    />
                  </Field>
                </div>
                <Field label="Category" required error={errors.category}>
                  <select
                    value={form.category}
                    onChange={(e) => set('category', e.target.value)}
                    className={`field ${errors.category ? 'field-error' : ''}`}
                  >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Designer / brand" required error={errors.designer}>
                  <input
                    value={form.designer}
                    onChange={(e) => set('designer', e.target.value)}
                    placeholder="e.g. House of Sindoori"
                    className={`field ${errors.designer ? 'field-error' : ''}`}
                  />
                </Field>
                <Field label="Original purchase price (₹)" required error={errors.originalPrice}>
                  <input
                    type="number"
                    min={0}
                    value={form.originalPrice}
                    onChange={(e) => set('originalPrice', e.target.value)}
                    placeholder="145000"
                    className={`field ${errors.originalPrice ? 'field-error' : ''}`}
                  />
                </Field>
                <Field label="Size" required error={errors.size}>
                  <input
                    value={form.size}
                    onChange={(e) => set('size', e.target.value)}
                    placeholder="e.g. M, 40, Free size"
                    className={`field ${errors.size ? 'field-error' : ''}`}
                  />
                </Field>
                <Field label="Condition" required error={errors.condition}>
                  <select
                    value={form.condition}
                    onChange={(e) => set('condition', e.target.value)}
                    className={`field ${errors.condition ? 'field-error' : ''}`}
                  >
                    <option value="">Select condition</option>
                    {conditionOptions.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Purchase year" required error={errors.purchaseYear}>
                  <input
                    type="number"
                    min={1990}
                    max={2026}
                    value={form.purchaseYear}
                    onChange={(e) => set('purchaseYear', e.target.value)}
                    placeholder="2024"
                    className={`field ${errors.purchaseYear ? 'field-error' : ''}`}
                  />
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal">Availability, pricing & documents</h2>
              <p className="mt-1.5 text-[0.84rem] text-muted">Choose how the piece can move through Rewear Vastra.</p>

              <div className="mt-6">
                <p className="label">Listing type</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {[
                    { value: 'rent', title: 'Available for Rent', sub: 'Earn per event, keep ownership' },
                    { value: 'resale', title: 'Available for Resale', sub: 'Sell the piece outright' },
                    { value: 'both', title: 'Available for Both', sub: 'Rent first, sell on request' },
                  ].map((o) => (
                    <button
                      key={o.value}
                      onClick={() => set('mode', o.value)}
                      className={`border p-4 text-left transition ${
                        form.mode === o.value ? 'border-wine bg-wine text-ivory' : 'border-charcoal/15 hover:border-gold'
                      }`}
                    >
                      <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em]">{o.title}</p>
                      <p className={`mt-1 text-[0.68rem] ${form.mode === o.value ? 'text-ivory/60' : 'text-muted'}`}>
                        {o.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {(form.mode === 'rent' || form.mode === 'both') && (
                  <Field
                    label="Rental price per 3-day cycle (₹)"
                    required
                    error={errors.rentalPrice}
                    hint="Similar pieces in the sample catalogue rent for ₹1,800 – ₹11,000."
                  >
                    <input
                      type="number"
                      min={0}
                      value={form.rentalPrice}
                      onChange={(e) => set('rentalPrice', e.target.value)}
                      placeholder="9500"
                      className={`field ${errors.rentalPrice ? 'field-error' : ''}`}
                    />
                  </Field>
                )}
                {(form.mode === 'resale' || form.mode === 'both') && (
                  <Field
                    label="Resale price (₹)"
                    required
                    error={errors.resalePrice}
                    hint="Resale is typically 30–40% of original retail for excellent condition."
                  >
                    <input
                      type="number"
                      min={0}
                      value={form.resalePrice}
                      onChange={(e) => set('resalePrice', e.target.value)}
                      placeholder="52000"
                      className={`field ${errors.resalePrice ? 'field-error' : ''}`}
                    />
                  </Field>
                )}
              </div>

              <div className="mt-6">
                <Field label="Listing notes" error={errors.notes} hint="Fabric, fit, alterations, provenance — anything a renter should know.">
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={(e) => set('notes', e.target.value)}
                    placeholder="Worn once at a reception. Blouse altered to a 34-inch bust. Includes matching dupatta and pouch."
                    className={`field ${errors.notes ? 'field-error' : ''}`}
                  />
                </Field>
              </div>

              <div className="mt-6">
                <p className="label">Purchase invoice / authenticity documents</p>
                <div className="flex flex-wrap items-center gap-3 border border-dashed border-charcoal/25 bg-ivory-deep/30 px-4 py-5">
                  <Upload size={18} className="text-gold" />
                  <div className="flex-1">
                    <p className="text-[0.8rem] text-charcoal">
                      {form.invoice || 'Attach a purchase invoice, certificate or atelier confirmation'}
                    </p>
                    <p className="text-[0.68rem] text-muted">PDF or image · stored in your browser for this demo</p>
                  </div>
                  <button onClick={() => invoiceRef.current?.click()} className="btn btn-outline !px-4 !py-2 !text-[0.6rem]">
                    Attach
                  </button>
                  <input
                    ref={invoiceRef}
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => set('invoice', e.target.files?.[0]?.name ?? '')}
                  />
                </div>
                <DemoNote className="mt-3">
                  No document upload service is connected. Files never leave this device; only the file name is
                  recorded.
                </DemoNote>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="font-display text-2xl text-charcoal">Review your listing</h2>
              <p className="mt-1.5 text-[0.84rem] text-muted">
                Confirm the details below. You can go back to edit any step before submitting.
              </p>

              <div className="mt-6 overflow-hidden border border-charcoal/10">
                <div className="flex flex-col gap-5 bg-ivory-deep/40 p-5 sm:flex-row">
                  <div className="h-36 w-28 shrink-0 overflow-hidden bg-ivory-deep">
                    {photos[0] ? (
                      <img src={photos[0].url} alt="Listing preview" className="h-full w-full object-cover" />
                    ) : (
                      <img
                        src={categories.find((c) => c.name === form.category)?.image ?? products[0].image}
                        alt="Category placeholder"
                        className="h-full w-full object-cover opacity-70"
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-[0.6rem] uppercase tracking-[0.16em] text-muted">{form.designer}</p>
                    <p className="font-display text-2xl text-charcoal">{form.name}</p>
                    <p className="mt-1 text-[0.78rem] text-muted">
                      {form.category} · Size {form.size} · Condition {form.condition}/10 · Purchased {form.purchaseYear}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.82rem]">
                      {(form.mode === 'rent' || form.mode === 'both') && (
                        <span className="text-wine">
                          {inr(Number(form.rentalPrice))} <span className="text-[0.62rem] text-muted">rental</span>
                        </span>
                      )}
                      {(form.mode === 'resale' || form.mode === 'both') && (
                        <span className="text-charcoal">
                          {inr(Number(form.resalePrice))} <span className="text-[0.62rem] text-muted">resale</span>
                        </span>
                      )}
                      <span className="text-[0.72rem] text-muted line-through">{inr(Number(form.originalPrice))} retail</span>
                    </div>
                  </div>
                </div>
                <dl className="divide-y divide-charcoal/5 px-5">
                  {[
                    ['Photographs', `${photos.length} uploaded`],
                    ['Documents', form.invoice || 'None attached'],
                    ['Demo condition report', assessed ? `${overall} / 10 indicative` : 'Not run'],
                    ['Listing owner', user ? `${user.name} · ${user.email}` : 'Guest demo session'],
                    ['Launch city', 'Bengaluru'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between gap-6 py-3">
                      <dt className="text-[0.68rem] uppercase tracking-[0.12em] text-muted">{k}</dt>
                      <dd className="text-right text-[0.8rem] text-charcoal">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {form.notes && (
                <div className="mt-5">
                  <p className="label">Listing notes</p>
                  <p className="text-[0.84rem] leading-relaxed text-charcoal/80">{form.notes}</p>
                </div>
              )}

              <label className="mt-6 flex items-start gap-3 text-[0.76rem] leading-relaxed text-muted">
                <input type="checkbox" defaultChecked className="mt-1 h-3.5 w-3.5 accent-[#4a1220]" />
                <span>
                  I confirm these details are accurate and understand that a manual intake inspection would be
                  required before the piece is published on a live Rewear Vastra marketplace.
                </span>
              </label>

              <DemoNote className="mt-4">
                Demo submission — this creates a local record only. No listing goes live and no payment or verification
                occurs.
              </DemoNote>
            </div>
          )}

          {/* Nav buttons */}
          <div className="mt-9 flex items-center justify-between border-t border-charcoal/10 pt-6">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn btn-outline !py-2.5 disabled:opacity-30"
            >
              <ArrowLeft size={13} /> Back
            </button>
            {step < 3 ? (
              <button onClick={next} className="btn btn-primary">
                Continue <ArrowRight size={13} />
              </button>
            ) : (
              <button onClick={submit} className="btn btn-primary">
                Submit listing <Check size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
