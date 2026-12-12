import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Heart,
  LogOut,
  Package,
  Receipt,
  RotateCcw,
  Shirt,
  User,
  Wallet,
  Wind,
} from 'lucide-react'
import { conditionLabel, inr, products } from '../data/catalog'
import { cleaningStages, demoCleaning, demoPayments, demoRentals } from '../data/content'
import { useStore } from '../store/StoreContext'
import { DemoNote } from '../components/ui'
import ProductCard from '../components/ProductCard'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'rentals', label: 'My Rentals' },
  { id: 'purchases', label: 'My Purchases' },
  { id: 'listings', label: 'My Listings' },
  { id: 'wishlist', label: 'Wishlist' },
  { id: 'payments', label: 'Payments' },
  { id: 'cleaning', label: 'Cleaning Status' },
  { id: 'returns', label: 'Returns & Refunds' },
]

export default function Dashboard() {
  const { user, logout, listings, wishlist, bookings, pushToast } = useStore()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') ?? 'overview'
  const [profile, setProfile] = useState({ name: user?.name ?? '', email: user?.email ?? '', phone: '+91 98450 00000' })

  const wishlistProducts = useMemo(() => products.filter((p) => wishlist.includes(p.id)), [wishlist])

  if (!user) {
    return (
      <div className="wrap max-w-xl py-24 text-center lg:py-32">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-wine">
          <User size={24} strokeWidth={1.4} />
        </span>
        <p className="eyebrow mt-7">Members</p>
        <h1 className="mt-3 font-display text-[2.3rem] leading-tight text-charcoal">
          Your wardrobe, <span className="italic text-wine">in one place.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[0.9rem] leading-relaxed text-muted">
          Sign in to view rentals, purchases, listings, wishlist, payments and cleaning status. Demo accounts live in
          this browser only.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/login?redirect=/dashboard" className="btn btn-primary">
            Login / Sign up
          </Link>
          <Link to="/rent" className="btn btn-outline">
            Browse outfits
          </Link>
        </div>
      </div>
    )
  }

  const setTab = (id: string) => {
    setParams(id === 'overview' ? {} : { tab: id })
  }

  const activeRentals = demoRentals.filter((r) => r.status !== 'Returned').length + bookings.length
  const spend = demoPayments.filter((p) => p.amount < 0).reduce((s, p) => s + Math.abs(p.amount), 0) + 15000

  return (
    <div>
      <section className="border-b border-charcoal/10 bg-ivory-deep/50">
        <div className="wrap py-10 lg:py-12">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Member dashboard</p>
              <h1 className="mt-2 font-display text-[2.2rem] leading-tight text-charcoal sm:text-[2.7rem]">
                Good to see you, <span className="italic text-wine">{user.name.split(' ')[0]}.</span>
              </h1>
              <p className="mt-2 text-[0.82rem] text-muted">
                {user.email} · {user.city}
              </p>
            </div>
            <button onClick={logout} className="btn btn-outline !py-2.5">
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-10 py-10 lg:grid-cols-[220px_1fr] lg:py-12">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center justify-between gap-3 border-b border-charcoal/5 px-3 py-3 text-left text-[0.72rem] uppercase tracking-[0.1em] transition lg:border-b-0 lg:border-l ${
                  tab === t.id
                    ? 'border-wine bg-wine/5 text-wine lg:border-l-2'
                    : 'text-muted hover:bg-charcoal/[0.02] hover:text-charcoal lg:border-l-charcoal/10'
                }`}
              >
                {t.label}
                <ChevronRight size={12} className="hidden opacity-40 lg:block" />
              </button>
            ))}
          </nav>
          <div className="mt-6 border border-gold/30 bg-gold/10 p-4">
            <p className="text-[0.62rem] uppercase tracking-[0.14em] text-wine">Demo account</p>
            <p className="mt-1.5 text-[0.72rem] leading-relaxed text-muted">
              All activity is simulated and stored in this browser.
            </p>
          </div>
        </aside>

        <div>
          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { icon: Package, label: 'Active rentals', value: String(activeRentals) },
                  { icon: Heart, label: 'Wishlist', value: String(wishlist.length) },
                  { icon: Shirt, label: 'Listed outfits', value: String(listings.length) },
                  { icon: Wallet, label: 'Demo spend', value: inr(spend) },
                ].map((s) => (
                  <div key={s.label} className="border border-charcoal/10 bg-ivory p-5">
                    <s.icon size={16} className="text-gold" />
                    <p className="mt-3 font-display text-2xl text-wine">{s.value}</p>
                    <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="border border-charcoal/10 bg-ivory p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-xl text-charcoal">Next rental</h2>
                  <Link to="/cleaning" className="text-[0.64rem] uppercase tracking-[0.14em] text-wine">
                    Manage pickup
                  </Link>
                </div>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row">
                  <img src={demoRentals[0].image} alt={demoRentals[0].name} className="h-40 w-32 object-cover" />
                  <div className="flex-1">
                    <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">{demoRentals[0].id}</p>
                    <p className="font-display text-xl text-charcoal">{demoRentals[0].name}</p>
                    <p className="mt-1 flex items-center gap-2 text-[0.76rem] text-muted">
                      <CalendarDays size={13} className="text-gold" /> {demoRentals[0].dates}
                    </p>
                    <p className="mt-1 text-[0.76rem] text-muted">Total {inr(demoRentals[0].total)} · Deposit refundable</p>
                    <div className="mt-4 flex items-center gap-2">
                      {['Booked', 'Out for delivery', 'Delivered', 'Return pickup', 'Closed'].map((s, i) => (
                        <div key={s} className="flex-1">
                          <div className={`h-1 ${i <= demoRentals[0].stage ? 'bg-wine' : 'bg-beige'}`} />
                          <p className="mt-1.5 text-[0.5rem] uppercase tracking-[0.06em] text-muted">{s}</p>
                        </div>
                      ))}
                    </div>
                    <span className="mt-3 inline-block bg-gold/20 px-2 py-0.5 text-[0.58rem] uppercase tracking-[0.12em] text-wine">
                      {demoRentals[0].status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { to: '/rent', title: 'Find an outfit', sub: 'Browse the rental edit' },
                  { to: '/list', title: 'List a piece', sub: 'Earn from your wardrobe' },
                  { to: '/technology/condition', title: 'Check condition', sub: 'Run a demo assessment' },
                ].map((q) => (
                  <Link
                    key={q.to}
                    to={q.to}
                    className="group border border-charcoal/10 bg-ivory p-5 transition hover:border-gold"
                  >
                    <p className="font-display text-lg text-charcoal">{q.title}</p>
                    <p className="mt-1 text-[0.72rem] text-muted">{q.sub}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[0.6rem] uppercase tracking-[0.14em] text-wine">
                      Go <ArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>

              <div className="border border-charcoal/10 bg-ivory p-6">
                <h2 className="font-display text-xl text-charcoal">Profile</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="label">Name</span>
                    <input
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="field"
                    />
                  </label>
                  <label className="block">
                    <span className="label">Email</span>
                    <input
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="field"
                    />
                  </label>
                  <label className="block">
                    <span className="label">Phone</span>
                    <input
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="field"
                    />
                  </label>
                  <label className="block">
                    <span className="label">City</span>
                    <input value={user.city} readOnly className="field bg-ivory-deep/60" />
                  </label>
                </div>
                <button
                  onClick={() => pushToast({ title: 'Profile saved', description: 'Demo only — not stored on a server.', tone: 'gold' })}
                  className="btn btn-primary mt-4 !py-2.5"
                >
                  Save profile
                </button>
              </div>
            </div>
          )}

          {tab === 'rentals' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-charcoal">Rentals</h2>
                <Link to="/rent" className="text-[0.64rem] uppercase tracking-[0.14em] text-wine">
                  New rental
                </Link>
              </div>
              {bookings.map((b) => (
                <div key={b.id} className="border border-gold/40 bg-gold/5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">{b.id} · {b.createdAt}</p>
                      <p className="font-display text-lg text-charcoal">{b.items.length} item demo request</p>
                    </div>
                    <span className="bg-gold/25 px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.12em] text-wine">
                      {b.status}
                    </span>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {b.items.map((item) => {
                      const p = products.find((x) => x.id === item.productId)
                      return (
                        <p key={item.key} className="flex items-center gap-2 text-[0.76rem] text-muted">
                          <img src={p?.image} alt="" className="h-10 w-8 object-cover" />
                          {p?.name} · {item.mode === 'rent' ? 'Rental' : 'Purchase'} · {inr(item.price)}
                        </p>
                      )
                    })}
                  </div>
                </div>
              ))}
              {demoRentals.map((r) => (
                <div key={r.id} className="flex flex-col gap-4 border border-charcoal/10 bg-ivory p-5 sm:flex-row">
                  <img src={r.image} alt={r.name} className="h-32 w-24 shrink-0 object-cover" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">{r.id}</p>
                        <p className="font-display text-lg text-charcoal">{r.name}</p>
                      </div>
                      <span
                        className={`px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.12em] ${
                          r.status === 'Returned' ? 'bg-ivory-deep text-muted' : 'bg-wine text-ivory'
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-center gap-2 text-[0.74rem] text-muted">
                      <CalendarDays size={12} className="text-gold" /> {r.dates} · {inr(r.total)}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Link to={`/product/${r.productId}`} className="btn btn-outline !px-3 !py-1.5 !text-[0.56rem]">
                        View garment
                      </Link>
                      <Link to="/cleaning" className="btn btn-outline !px-3 !py-1.5 !text-[0.56rem]">
                        Schedule return
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
              <DemoNote>Rental history is demonstration data.</DemoNote>
            </div>
          )}

          {tab === 'purchases' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-charcoal">Purchases</h2>
              {[
                { id: 'ORD-7712', product: products[4], price: 15000, status: 'Delivered', date: '14 Oct 2026' },
                { id: 'ORD-7604', product: products[11], price: 9500, status: 'Delivered', date: '02 Sep 2026' },
              ].map((o) => (
                <div key={o.id} className="flex flex-col gap-4 border border-charcoal/10 bg-ivory p-5 sm:flex-row">
                  <img src={o.product.image} alt={o.product.name} className="h-32 w-24 shrink-0 object-cover" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                          {o.id} · {o.date}
                        </p>
                        <p className="font-display text-lg text-charcoal">{o.product.name}</p>
                        <p className="text-[0.72rem] text-muted">{o.product.designer}</p>
                      </div>
                      <span className="bg-ivory-deep px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.12em] text-wine">
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-2 text-[0.8rem] text-charcoal">{inr(o.price)}</p>
                    <p className="mt-1 text-[0.7rem] text-muted">
                      Condition {o.product.condition.toFixed(1)} · {conditionLabel(o.product.condition)} · Passport{' '}
                      {o.product.passportId}
                    </p>
                    <Link to={`/product/${o.product.id}`} className="btn btn-outline mt-3 !px-3 !py-1.5 !text-[0.56rem]">
                      View piece
                    </Link>
                  </div>
                </div>
              ))}
              <DemoNote>Purchase records are demonstration data.</DemoNote>
            </div>
          )}

          {tab === 'listings' && (
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-charcoal">Listed outfits</h2>
                <Link to="/list" className="btn btn-primary !px-4 !py-2 !text-[0.58rem]">
                  List an outfit
                </Link>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {listings.map((l) => (
                  <div key={l.id} className="border border-charcoal/10 bg-ivory">
                    <div className="flex gap-4 p-4">
                      <img src={l.image} alt={l.name} className="h-28 w-20 shrink-0 object-cover" />
                      <div className="flex-1">
                        <p className="text-[0.56rem] uppercase tracking-[0.14em] text-muted">{l.id} · {l.createdAt}</p>
                        <p className="font-display text-lg leading-snug text-charcoal">{l.name}</p>
                        <p className="text-[0.68rem] text-muted">{l.designer}</p>
                        <div className="mt-1.5 flex flex-wrap gap-x-3 text-[0.72rem]">
                          {l.modes.includes('rent') && <span className="text-wine">{inr(l.rentalPrice)} rent</span>}
                          {l.modes.includes('resale') && l.resalePrice > 0 && (
                            <span className="text-charcoal">{inr(l.resalePrice)} sale</span>
                          )}
                        </div>
                        <span className="mt-2 inline-block bg-gold/20 px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.12em] text-wine">
                          {l.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-charcoal/10 px-4 py-2.5">
                      <p className="text-[0.66rem] text-muted">{l.photoCount} photos · Condition {l.condition}/10</p>
                      <button
                        onClick={() => pushToast({ title: 'Listing actions are disabled in demo', description: 'No live marketplace is connected.', tone: 'default' })}
                        className="text-[0.6rem] uppercase tracking-[0.12em] text-wine"
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <DemoNote className="mt-4">
                Submitted listings are stored locally. In production each listing would pass document and intake
                verification before publishing.
              </DemoNote>
            </div>
          )}

          {tab === 'wishlist' && (
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-charcoal">Wishlist</h2>
                <span className="text-[0.62rem] uppercase tracking-[0.14em] text-muted">{wishlistProducts.length} saved</span>
              </div>
              {wishlistProducts.length === 0 ? (
                <div className="mt-5 border border-dashed border-charcoal/20 px-6 py-20 text-center">
                  <Heart size={22} className="mx-auto text-gold" />
                  <p className="mt-3 font-display text-xl text-charcoal">Nothing saved yet.</p>
                  <p className="mt-2 text-[0.82rem] text-muted">
                    Tap the heart on any piece to keep it here for later.
                  </p>
                  <Link to="/rent" className="btn btn-primary mt-6">
                    Browse the collection
                  </Link>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3">
                  {wishlistProducts.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'payments' && (
            <div>
              <h2 className="font-display text-2xl text-charcoal">Payment history</h2>
              <div className="mt-5 overflow-x-auto border border-charcoal/10 bg-ivory">
                <table className="w-full min-w-[640px] text-left text-[0.8rem]">
                  <thead>
                    <tr className="border-b border-charcoal/10 text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                      <th className="px-5 py-3 font-medium">Reference</th>
                      <th className="px-5 py-3 font-medium">Date</th>
                      <th className="px-5 py-3 font-medium">Description</th>
                      <th className="px-5 py-3 text-right font-medium">Amount</th>
                      <th className="px-5 py-3 font-medium">Mode</th>
                    </tr>
                  </thead>
                  <tbody>
                    {demoPayments.map((p) => (
                      <tr key={p.id} className="border-b border-charcoal/5 last:border-0">
                        <td className="whitespace-nowrap px-5 py-3 text-charcoal">{p.id}</td>
                        <td className="whitespace-nowrap px-5 py-3 text-muted">{p.date}</td>
                        <td className="px-5 py-3 text-charcoal/80">{p.label}</td>
                        <td className={`whitespace-nowrap px-5 py-3 text-right ${p.amount < 0 ? 'text-charcoal' : 'text-wine'}`}>
                          {p.amount < 0 ? '−' : '+'}
                          {inr(Math.abs(p.amount))}
                        </td>
                        <td className="px-5 py-3 text-[0.62rem] uppercase tracking-[0.1em] text-muted">{p.mode}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex items-start gap-2.5 border border-gold/40 bg-gold/10 px-4 py-3">
                <Receipt size={14} className="mt-0.5 text-wine" />
                <p className="text-[0.74rem] leading-relaxed text-wine">
                  Demonstration ledger. No payment gateway or settlement account is connected to this build.
                </p>
              </div>
            </div>
          )}

          {tab === 'cleaning' && (
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-charcoal">Cleaning status</h2>
                <Link to="/cleaning" className="text-[0.64rem] uppercase tracking-[0.14em] text-wine">
                  Schedule pickup
                </Link>
              </div>
              <div className="mt-5 space-y-4">
                {demoCleaning.map((c) => (
                  <div key={c.id} className="border border-charcoal/10 bg-ivory p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">{c.id}</p>
                        <p className="font-display text-lg text-charcoal">{c.item}</p>
                      </div>
                      <span className="bg-gold/20 px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.12em] text-wine">
                        {cleaningStages[Math.min(c.stage, 4)]}
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-center gap-2 text-[0.72rem] text-muted">
                      <Wind size={12} className="text-gold" /> Pickup {c.pickup} · {c.address}
                    </p>
                    <div className="mt-3 flex gap-1">
                      {cleaningStages.map((_, i) => (
                        <div key={i} className={`h-1 flex-1 ${i <= c.stage ? 'bg-wine' : 'bg-beige'}`} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'returns' && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl text-charcoal">Returns &amp; refunds</h2>
              <div className="border border-charcoal/10 bg-ivory p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">RET-3391 · 05 Nov 2026</p>
                    <p className="font-display text-lg text-charcoal">Nayantara Kanjivaram — deposit release</p>
                  </div>
                  <span className="bg-ivory-deep px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.12em] text-wine">
                    Refunded
                  </span>
                </div>
                <p className="mt-2 text-[0.8rem] text-muted">
                  Deposit of ₹5,000 released after return inspection. Reflected in demo ledger on 06 Nov 2026.
                </p>
              </div>
              <div className="border border-charcoal/10 bg-ivory p-6">
                <div className="flex items-center gap-2">
                  <RotateCcw size={16} className="text-gold" />
                  <p className="font-display text-lg text-charcoal">Start a return</p>
                </div>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
                  Rental returns are collected automatically at the end of your cycle. For purchases, unused pieces can
                  be returned within 48 hours of delivery in the recorded condition.
                </p>
                <Link to="/policies/returns" className="btn btn-outline mt-4 !py-2.5">
                  Read the return policy
                </Link>
              </div>
              <DemoNote>Refund records and dates are demonstration data.</DemoNote>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
