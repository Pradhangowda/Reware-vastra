import { useMemo, useState } from 'react'
import { Check, ChevronRight, Clock, MapPin, Shirt, Truck, Wind } from 'lucide-react'
import { cleaningStages, demoCleaning } from '../data/content'
import { categories } from '../data/catalog'
import { useStore } from '../store/StoreContext'
import { DemoNote, Field, SectionHeading } from '../components/ui'

const slots = ['09:00 – 11:00', '11:00 – 13:00', '14:00 – 16:00', '16:00 – 18:00', '18:00 – 20:00']

interface Request {
  id: string
  item: string
  stage: number
  pickup: string
  address: string
  note: string
}

const stageIcons = [Truck, Shirt, Wind, Check, MapPin]

function StageTracker({ stage, compact = false }: { stage: number; compact?: boolean }) {
  return (
    <ol className={`flex ${compact ? 'flex-col gap-2' : 'flex-col gap-4'}`}>
      {cleaningStages.map((s, i) => {
        const done = i < stage
        const active = i === stage
        const Icon = stageIcons[i]
        return (
          <li key={s} className="flex items-start gap-3">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                done
                  ? 'border-wine bg-wine text-ivory'
                  : active
                    ? 'border-gold bg-gold/15 text-wine'
                    : 'border-charcoal/20 text-muted'
              }`}
            >
              {done ? <Check size={12} /> : <Icon size={12} />}
            </span>
            <div className="pt-0.5">
              <p
                className={`text-[0.72rem] uppercase tracking-[0.12em] ${
                  done || active ? 'text-charcoal' : 'text-muted'
                }`}
              >
                {s}
              </p>
              <p className="text-[0.68rem] text-muted">
                {done ? 'Complete' : active ? 'In progress' : 'Pending'}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default function Cleaning() {
  const { pushToast } = useStore()
  const [requests, setRequests] = useState<Request[]>(
    demoCleaning.map((c) => ({ id: c.id, item: c.item, stage: c.stage, pickup: c.pickup, address: c.address, note: c.note })),
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    date: '',
    slot: '',
    address: '',
    pincode: '',
    name: '',
    phone: '',
    email: '',
    category: '',
    notes: '',
  })

  const minDate = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().slice(0, 10)
  }, [])

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (!form.date) err.date = 'Choose a pickup date.'
    if (!form.slot) err.slot = 'Choose a time slot.'
    if (form.address.trim().length < 8) err.address = 'Enter a complete pickup address.'
    if (!/^\d{6}$/.test(form.pincode)) err.pincode = 'Enter a 6-digit PIN code.'
    if (!form.name.trim()) err.name = 'Contact name is required.'
    if (!/^[+]?[\d\s-]{10,14}$/.test(form.phone)) err.phone = 'Enter a valid phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (!form.category) err.category = 'Select a garment category.'
    setErrors(err)
    if (Object.keys(err).length > 0) return

    const request: Request = {
      id: `CLEAN-${Math.floor(5600 + Math.random() * 300)}`,
      item: form.category,
      stage: 0,
      pickup: `${form.date} · ${form.slot}`,
      address: `${form.address}, ${form.pincode}`,
      note: form.notes || 'Scheduled via demo pickup form.',
    }
    setRequests((prev) => [request, ...prev])
    pushToast({
      title: 'Pickup scheduled',
      description: `${request.id} — demo request, no courier will be dispatched.`,
      tone: 'gold',
    })
    setForm({ date: '', slot: '', address: '', pincode: '', name: '', phone: '', email: '', category: '', notes: '' })
  }

  return (
    <div>
      <section className="border-b border-charcoal/10 bg-ivory-deep/50">
        <div className="wrap py-12 lg:py-16">
          <p className="eyebrow">Cleaning &amp; Logistics</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.4rem] leading-tight text-charcoal sm:text-[3.1rem]">
                Doorstep care, <span className="italic text-wine">end to end.</span>
              </h1>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                Schedule a pickup for cleaning, return or intake. Reware Vastra coordinates inspection, professional cleaning,
                quality check and delivery back to you — or to the next renter.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-ivory px-5 py-4">
              <Clock size={18} className="text-gold" />
              <div>
                <p className="font-display text-lg text-wine">48–72 hrs</p>
                <p className="text-[0.6rem] uppercase tracking-[0.14em] text-muted">Typical turnaround</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
        {/* Form */}
        <form onSubmit={submit} className="border border-charcoal/10 bg-ivory p-6 sm:p-8">
          <h2 className="font-display text-2xl text-charcoal">Schedule a pickup</h2>
          <p className="mt-1 text-[0.82rem] text-muted">Available across Bengaluru. Free for active rental returns.</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Pickup date" required error={errors.date}>
              <input
                type="date"
                min={minDate}
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className={`field ${errors.date ? 'field-error' : ''}`}
              />
            </Field>
            <Field label="Time slot" required error={errors.slot}>
              <select
                value={form.slot}
                onChange={(e) => set('slot', e.target.value)}
                className={`field ${errors.slot ? 'field-error' : ''}`}
              >
                <option value="">Select slot</option>
                {slots.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="Pickup address" required error={errors.address}>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={(e) => set('address', e.target.value)}
                  placeholder="Flat / house, street, area"
                  className={`field ${errors.address ? 'field-error' : ''}`}
                />
              </Field>
            </div>
            <Field label="PIN code" required error={errors.pincode}>
              <input
                value={form.pincode}
                onChange={(e) => set('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="560038"
                className={`field ${errors.pincode ? 'field-error' : ''}`}
              />
            </Field>
            <Field label="Garment category" required error={errors.category}>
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
            <Field label="Contact name" required error={errors.name}>
              <input
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="Full name"
                className={`field ${errors.name ? 'field-error' : ''}`}
              />
            </Field>
            <Field label="Phone" required error={errors.phone}>
              <input
                value={form.phone}
                onChange={(e) => set('phone', e.target.value)}
                placeholder="+91 98450 00000"
                className={`field ${errors.phone ? 'field-error' : ''}`}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Email" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="you@example.com"
                  className={`field ${errors.email ? 'field-error' : ''}`}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Notes for the pickup team" hint="Gate access, preferred time, garment specifics.">
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  className="field"
                  placeholder="Optional"
                />
              </Field>
            </div>
          </div>

          <button type="submit" className="btn btn-primary mt-6 w-full">
            Schedule pickup
          </button>
          <DemoNote className="mt-4">
            Demo scheduling — no courier is dispatched and no data leaves your browser.
          </DemoNote>
        </form>

        {/* Process + tracking */}
        <div className="space-y-6">
          <div className="border border-charcoal/10 bg-wine p-6 text-ivory sm:p-8">
            <p className="eyebrow text-gold-light">The Reware Vastra Care cycle</p>
            <h2 className="mt-3 font-display text-2xl">Five stages, one standard.</h2>
            <div className="mt-6">
              <ol className="grid gap-4 sm:grid-cols-5 sm:gap-2">
                {cleaningStages.map((s, i) => (
                  <li key={s} className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1.5">
                    <span className="font-display text-xl text-gold-light">0{i + 1}</span>
                    <span className="text-[0.62rem] uppercase leading-relaxed tracking-[0.1em] text-ivory/70">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-6 border-t border-ivory/10 pt-4 text-[0.74rem] leading-relaxed text-ivory/50">
              Every stage is recorded against the garment passport — so the next renter sees exactly what happened
              between cycles.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-charcoal">Order tracking</h2>
              <span className="text-[0.6rem] uppercase tracking-[0.14em] text-muted">{requests.length} requests</span>
            </div>
            <div className="mt-4 space-y-3">
              {requests.map((r) => (
                <div key={r.id} className="border border-charcoal/10 bg-ivory p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[0.58rem] uppercase tracking-[0.16em] text-muted">{r.id}</p>
                      <p className="font-display text-lg text-charcoal">{r.item}</p>
                    </div>
                    <span
                      className={`px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.12em] ${
                        r.stage >= 4 ? 'bg-wine text-ivory' : 'bg-gold/20 text-wine'
                      }`}
                    >
                      {cleaningStages[Math.min(r.stage, 4)]}
                    </span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-[0.72rem] text-muted">
                    <Clock size={11} /> {r.pickup}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.72rem] text-muted">
                    <MapPin size={11} /> {r.address}
                  </p>
                  <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-beige">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-700"
                      style={{ width: `${((r.stage + 1) / 5) * 100}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                    <span>{cleaningStages[0]}</span>
                    <span>{cleaningStages[4]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-charcoal/10 bg-ivory-deep/40 p-6">
            <SectionHeading eyebrow="Latest" title="What happens inside a cycle" />
            <div className="mt-4">
              <StageTracker stage={2} compact />
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-[0.68rem] text-muted">
              <ChevronRight size={11} /> Sample tracking for demonstration only.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
