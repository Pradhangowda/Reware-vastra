import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BadgeCheck, Lock, ShieldCheck, Truck } from 'lucide-react'
import { inr } from '../data/catalog'
import { useStore, type Booking } from '../store/StoreContext'
import { DemoNote, Field } from '../components/ui'

const paymentMethods = [
  { value: 'upi', label: 'UPI', note: 'GPay, PhonePe, Paytm' },
  { value: 'card', label: 'Card', note: 'Credit or debit' },
  { value: 'netbanking', label: 'Net banking', note: 'All major banks' },
]

export default function Checkout() {
  const { cart, getProduct, addBooking, clearCart, user, pushToast } = useStore()
  const [done, setDone] = useState<Booking | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [method, setMethod] = useState('upi')
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: 'Bengaluru',
    pincode: '',
    terms: false,
  })

  const set = (k: keyof typeof form, v: string | boolean) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const rentals = cart.filter((c) => c.mode === 'rent')
  const purchases = cart.filter((c) => c.mode === 'buy')
  const rentalSubtotal = rentals.reduce((s, c) => s + c.price, 0)
  const purchaseSubtotal = purchases.reduce((s, c) => s + c.price, 0)
  const deposits = rentals.reduce((s, c) => s + (getProduct(c.productId)?.deposit ?? 0), 0)
  const total = rentalSubtotal + purchaseSubtotal + deposits

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (form.name.trim().length < 2) err.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (!/^[+]?[\d\s-]{10,14}$/.test(form.phone)) err.phone = 'Enter a valid phone number.'
    if (form.address.trim().length < 8) err.address = 'Enter a complete delivery address.'
    if (!/^\d{6}$/.test(form.pincode)) err.pincode = 'Enter a 6-digit PIN code.'
    if (!form.terms) err.terms = 'Please acknowledge the demo checkout notice.'
    setErrors(err)
    if (Object.keys(err).length > 0) return

    const booking = addBooking({ items: cart, total })
    pushToast({
      title: 'Demo request recorded',
      description: `${booking.id} — no payment has been taken.`,
      tone: 'gold',
    })
    clearCart()
    setDone(booking)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (done) {
    return (
      <div className="wrap max-w-2xl py-20 text-center lg:py-28">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-wine pulse-gold">
          <BadgeCheck size={34} strokeWidth={1.3} />
        </div>
        <p className="eyebrow mt-8">Request recorded</p>
        <h1 className="mt-3 font-display text-[2.3rem] leading-tight text-charcoal sm:text-[2.8rem]">
          Your demo request is <span className="italic text-wine">in.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[0.9rem] leading-relaxed text-muted">
          Reference <span className="text-charcoal">{done.id}</span>. This build has no payment gateway and no owner
          notifications connected — nothing has been charged and no garment is reserved with a real owner.
        </p>
        <div className="mx-auto mt-8 max-w-md border border-charcoal/10 bg-ivory-deep/40 p-6 text-left">
          {done.items.map((item) => {
            const p = getProduct(item.productId)
            if (!p) return null
            return (
              <div key={item.key} className="flex items-center gap-3 border-b border-charcoal/10 py-3 first:pt-0 last:border-0 last:pb-0">
                <img src={p.image} alt={p.name} className="h-16 w-12 object-cover" />
                <div className="flex-1">
                  <p className="text-[0.78rem] text-charcoal">{p.name}</p>
                  <p className="text-[0.66rem] text-muted">
                    {item.mode === 'rent' ? 'Rental' : 'Purchase'} · Size {item.size}
                    {item.startDate && ` · ${item.startDate} → ${item.endDate}`}
                  </p>
                </div>
                <p className="text-[0.78rem] text-wine">{inr(item.price)}</p>
              </div>
            )
          })}
          <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-3">
            <span className="text-[0.66rem] uppercase tracking-[0.14em] text-muted">Recorded total</span>
            <span className="font-display text-xl text-wine">{inr(done.total)}</span>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/dashboard?tab=rentals" className="btn btn-primary">
            View in dashboard
          </Link>
          <Link to="/rent" className="btn btn-outline">
            Continue browsing
          </Link>
        </div>
        <DemoNote className="mx-auto mt-8 max-w-md">
          Demonstration checkout only. No money is transferred and no confirmation is sent by email.
        </DemoNote>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="wrap max-w-xl py-24 text-center lg:py-32">
        <p className="eyebrow">Checkout</p>
        <h1 className="mt-3 font-display text-4xl text-charcoal">Your bag is empty.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Add a rental or a pre-loved piece before proceeding to checkout.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link to="/rent" className="btn btn-primary">
            Rent an outfit
          </Link>
          <Link to="/buy" className="btn btn-outline">
            Buy pre-loved
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <section className="border-b border-charcoal/10 bg-ivory-deep/50">
        <div className="wrap py-10">
          <Link to="/rent" className="flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-muted hover:text-wine">
            <ArrowLeft size={12} /> Continue browsing
          </Link>
          <h1 className="mt-4 font-display text-[2.2rem] text-charcoal sm:text-[2.8rem]">
            Demo <span className="italic text-wine">checkout</span>
          </h1>
          <p className="mt-2 text-[0.85rem] text-muted">
            Review your selection, share delivery details and confirm the request. No payment will be taken.
          </p>
        </div>
      </section>

      <form onSubmit={submit} className="wrap grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-xl text-charcoal">Contact details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required error={errors.name}>
                <input
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  className={`field ${errors.name ? 'field-error' : ''}`}
                  placeholder="Ananya Rao"
                />
              </Field>
              <Field label="Email" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  className={`field ${errors.email ? 'field-error' : ''}`}
                  placeholder="you@example.com"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Phone" required error={errors.phone}>
                  <input
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className={`field ${errors.phone ? 'field-error' : ''}`}
                    placeholder="+91 98450 00000"
                  />
                </Field>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl text-charcoal">Delivery address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Address" required error={errors.address}>
                  <textarea
                    rows={2}
                    value={form.address}
                    onChange={(e) => set('address', e.target.value)}
                    className={`field ${errors.address ? 'field-error' : ''}`}
                    placeholder="Flat / house, street, area"
                  />
                </Field>
              </div>
              <Field label="City">
                <select value={form.city} onChange={(e) => set('city', e.target.value)} className="field">
                  <option value="Bengaluru">Bengaluru</option>
                </select>
              </Field>
              <Field label="PIN code" required error={errors.pincode}>
                <input
                  value={form.pincode}
                  onChange={(e) => set('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className={`field ${errors.pincode ? 'field-error' : ''}`}
                  placeholder="560038"
                />
              </Field>
            </div>
            <p className="mt-3 flex items-center gap-2 text-[0.72rem] text-muted">
              <Truck size={13} className="text-gold" /> Delivery and return pickup included within Bengaluru.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-charcoal">Payment method</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {paymentMethods.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setMethod(m.value)}
                  className={`border p-4 text-left transition ${
                    method === m.value ? 'border-wine bg-wine text-ivory' : 'border-charcoal/15 hover:border-gold'
                  }`}
                >
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em]">{m.label}</p>
                  <p className={`mt-1 text-[0.66rem] ${method === m.value ? 'text-ivory/60' : 'text-muted'}`}>{m.note}</p>
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2.5 border border-gold/40 bg-gold/10 px-4 py-3">
              <Lock size={14} className="mt-0.5 shrink-0 text-wine" />
              <p className="text-[0.74rem] leading-relaxed text-wine">
                Demo mode: no payment gateway is connected. Selecting a method has no effect and no card details are
                requested.
              </p>
            </div>
          </div>

          <div>
            <label className="flex items-start gap-2.5 text-[0.76rem] leading-relaxed text-muted">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => set('terms', e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 accent-[#4a1220]"
              />
              I understand this is a demonstration checkout: no payment is taken, no owner is notified and no garment is
              reserved.
            </label>
            {errors.terms && <p className="error-text">{errors.terms}</p>}
          </div>

          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            Record demo request <ArrowRight size={13} />
          </button>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-charcoal/10 bg-ivory">
            <div className="border-b border-charcoal/10 px-6 py-4">
              <h2 className="font-display text-xl text-charcoal">Order summary</h2>
              <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted">{cart.length} items</p>
            </div>
            <ul className="divide-y divide-charcoal/5 px-6">
              {cart.map((item) => {
                const p = getProduct(item.productId)
                if (!p) return null
                return (
                  <li key={item.key} className="flex gap-4 py-4">
                    <img src={p.image} alt={p.name} className="h-24 w-[4.5rem] object-cover" />
                    <div className="flex-1">
                      <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">{p.designer}</p>
                      <p className="font-display text-base leading-snug text-charcoal">{p.name}</p>
                      <p className="mt-1 text-[0.68rem] text-muted">
                        {item.mode === 'rent' ? 'Rental · 3-day cycle' : 'Purchase'} · Size {item.size}
                      </p>
                      {item.mode === 'rent' && (
                        <p className="mt-0.5 text-[0.66rem] text-muted">
                          {item.startDate} → {item.endDate}
                        </p>
                      )}
                    </div>
                    <p className="text-[0.8rem] text-wine">{inr(item.price)}</p>
                  </li>
                )
              })}
            </ul>
            <div className="space-y-2 border-t border-charcoal/10 px-6 py-5 text-[0.8rem]">
              {rentalSubtotal > 0 && (
                <div className="flex justify-between text-muted">
                  <span>Rental subtotal</span>
                  <span className="text-charcoal">{inr(rentalSubtotal)}</span>
                </div>
              )}
              {purchaseSubtotal > 0 && (
                <div className="flex justify-between text-muted">
                  <span>Purchase subtotal</span>
                  <span className="text-charcoal">{inr(purchaseSubtotal)}</span>
                </div>
              )}
              {deposits > 0 && (
                <div className="flex justify-between text-muted">
                  <span>Refundable deposits</span>
                  <span className="text-charcoal">{inr(deposits)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Delivery &amp; pickup</span>
                <span className="text-wine">Included</span>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-charcoal/10 pt-3">
                <span className="text-[0.66rem] uppercase tracking-[0.14em] text-muted">Total</span>
                <span className="font-display text-2xl text-wine">{inr(total)}</span>
              </div>
            </div>
            <div className="border-t border-charcoal/10 px-6 py-4">
              <p className="flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.12em] text-muted">
                <ShieldCheck size={12} className="text-gold" /> Cleaning included · Deposit refundable
              </p>
            </div>
          </div>
          <DemoNote className="mt-4">
            Prices are illustrative sample data. This checkout records a local demo request only.
          </DemoNote>
        </aside>
      </form>
    </div>
  )
}
