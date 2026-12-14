import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  ChevronRight,
  Heart,
  MapPin,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wind,
} from 'lucide-react'
import { conditionLabel, inr, products } from '../data/catalog'
import { useStore } from '../store/StoreContext'
import ProductCard from '../components/ProductCard'
import { ConditionBar, DemoNote } from '../components/ui'

const today = new Date()
function iso(d: Date) {
  return d.toISOString().slice(0, 10)
}
function addDays(dateStr: string, days: number) {
  const d = new Date(dateStr)
  d.setDate(d.getDate() + days)
  return iso(d)
}

const tabs = ['Description', 'Fit & Fabric', 'Rental & Returns', 'Authentication'] as const

type ProductMode = 'rent' | 'buy'

export default function ProductPage() {
  const { id } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isWishlisted, pushToast } = useStore()
  const product = products.find((p) => p.id === id)

  const initialMode: ProductMode =
    params.get('mode') === 'buy' && product?.modes.includes('resale') ? 'buy' : 'rent'
  const [mode, setMode] = useState<ProductMode>(initialMode)
  const [size, setSize] = useState('')
  const [start, setStart] = useState(iso(new Date(today.getTime() + 3 * 86400000)))
  const [end, setEnd] = useState(iso(new Date(today.getTime() + 6 * 86400000)))
  const [view, setView] = useState(0)
  const [tab, setTab] = useState<(typeof tabs)[number]>('Description')
  const [error, setError] = useState('')

  const related = useMemo(
    () => products.filter((p) => p.category === product?.category && p.id !== product?.id).slice(0, 4),
    [product],
  )

  if (!product) {
    return (
      <div className="wrap py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 font-display text-4xl text-charcoal">This piece has moved on.</h1>
        <p className="mt-3 text-sm text-muted">The outfit you are looking for is not in the sample catalogue.</p>
        <Link to="/rent" className="btn btn-primary mt-7">
          Browse the collection
        </Link>
      </div>
    )
  }

  const buyable = product.modes.includes('resale')
  const saved = isWishlisted(product.id)
  const price = mode === 'rent' ? product.rentalPrice : (product.resalePrice ?? 0)
  const gallery = [
    { label: 'Full look', pos: 'center 20%', scale: 'scale-100' },
    { label: 'Detail', pos: 'center 40%', scale: 'scale-[1.55]' },
    { label: 'Hem & embroidery', pos: 'center 78%', scale: 'scale-[1.7]' },
  ]

  const changeMode = (next: ProductMode) => {
    setMode(next)
    setError('')
    setParams(next === 'buy' ? { mode: 'buy' } : {}, { replace: true })
  }

  const handleAdd = () => {
    if (mode === 'rent') {
      if (!size) {
        setError('Please select a size to continue.')
        return
      }
      if (!start || !end) {
        setError('Please choose your rental dates.')
        return
      }
      if (new Date(end) <= new Date(start)) {
        setError('Your return date must be after the rental start date.')
        return
      }
    } else if (!size) {
      setError('Please select a size to continue.')
      return
    }
    setError('')
    addToCart({
      productId: product.id,
      mode,
      size,
      startDate: mode === 'rent' ? start : '',
      endDate: mode === 'rent' ? end : '',
      price,
    })
  }

  return (
    <div>
      <div className="wrap pt-6">
        <nav className="flex flex-wrap items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition hover:text-wine">
            Home
          </Link>
          <ChevronRight size={11} />
          <Link to={mode === 'rent' ? '/rent' : '/buy'} className="transition hover:text-wine">
            {mode === 'rent' ? 'Rent an Outfit' : 'Buy Pre-loved'}
          </Link>
          <ChevronRight size={11} />
          <Link to={`/rent?category=${encodeURIComponent(product.category)}`} className="transition hover:text-wine">
            {product.category}
          </Link>
          <ChevronRight size={11} />
          <span className="text-wine">{product.name}</span>
        </nav>
      </div>

      <div className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        {/* Gallery */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden bg-ivory-deep">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                key={view}
                src={product.image}
                alt={`${product.name} — ${gallery[view].label}`}
                className={`h-full w-full object-cover transition-transform duration-700 ${gallery[view].scale}`}
                style={{ objectPosition: gallery[view].pos }}
              />
            </div>
            <div className="pointer-events-none absolute left-4 top-4 flex flex-col gap-1.5">
              <span className="bg-ivory/92 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.16em] text-wine">
                {product.modes.includes('rent') && product.modes.includes('resale')
                  ? 'Rent or Buy'
                  : product.modes.includes('rent')
                    ? 'For Rent'
                    : 'For Sale'}
              </span>
              {!product.available && (
                <span className="bg-wine-deep/90 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.16em] text-ivory">
                  Currently reserved
                </span>
              )}
            </div>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/92 text-wine transition hover:bg-wine hover:text-ivory"
            >
              <Heart size={15} className={saved ? 'fill-current' : ''} />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {gallery.map((g, i) => (
              <button
                key={g.label}
                onClick={() => setView(i)}
                className={`relative aspect-[4/3] overflow-hidden border transition ${
                  view === i ? 'border-wine' : 'border-transparent hover:border-gold/60'
                }`}
              >
                <img
                  src={product.image}
                  alt={g.label}
                  className={`h-full w-full object-cover ${g.scale}`}
                  style={{ objectPosition: g.pos }}
                />
                <span className="absolute inset-x-0 bottom-0 bg-ivory/85 py-0.5 text-[0.53rem] uppercase tracking-[0.12em] text-charcoal">
                  {g.label}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-[0.62rem] text-muted">
            Sample photography — three views of the same demonstration garment.
          </p>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">{product.designer}</p>
            <p className="flex items-center gap-1.5 text-[0.7rem] text-muted">
              <Star size={12} className="fill-gold text-gold" />
              {product.rating.toFixed(1)} · {product.reviews} demo reviews
            </p>
          </div>
          <h1 className="mt-2 font-display text-[2.3rem] leading-tight text-charcoal sm:text-[2.9rem]">
            {product.name}
          </h1>
          <p className="mt-2 text-[0.82rem] text-muted">
            {product.category} · {product.color} · {product.occasion}
          </p>

          {product.modes.length > 1 && (
            <div className="mt-6 inline-flex border border-charcoal/15">
              <button
                onClick={() => changeMode('rent')}
                className={`px-5 py-2.5 text-[0.62rem] uppercase tracking-[0.16em] transition ${
                  mode === 'rent' ? 'bg-wine text-ivory' : 'text-charcoal hover:bg-charcoal/5'
                }`}
              >
                Rent
              </button>
              <button
                onClick={() => changeMode('buy')}
                className={`px-5 py-2.5 text-[0.62rem] uppercase tracking-[0.16em] transition ${
                  mode === 'buy' ? 'bg-wine text-ivory' : 'text-charcoal hover:bg-charcoal/5'
                }`}
              >
                Buy pre-loved
              </button>
            </div>
          )}

          <div className="mt-6 border-y border-charcoal/10 py-5">
            <div className="flex flex-wrap items-end gap-3">
              <p className="font-display text-4xl text-wine">{inr(price)}</p>
              <p className="pb-1 text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                {mode === 'rent' ? product.rentalDuration : 'One-time purchase'}
              </p>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-[0.76rem] text-muted">
              <span className="line-through">Retail {inr(product.originalPrice)}</span>
              <span className="h-3 w-px bg-charcoal/15" />
              <span className="text-wine">
                {mode === 'rent'
                  ? `${Math.round((product.rentalPrice / product.originalPrice) * 100)}% of retail to wear it once`
                  : `${Math.round(((product.resalePrice ?? 0) / product.originalPrice) * 100)}% of original retail`}
              </span>
            </div>
            <p className="mt-2 text-[0.7rem] text-muted">
              {mode === 'rent'
                ? `Refundable security deposit ${inr(product.deposit)} · Cleaning included`
                : 'Authenticity record and condition report included with purchase'}
            </p>
          </div>

          {mode === 'rent' && (
            <div className="mt-6">
              <p className="label mb-2">Rental dates</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.14em] text-muted">Delivery</span>
                  <input
                    type="date"
                    value={start}
                    min={iso(today)}
                    onChange={(e) => {
                      setStart(e.target.value)
                      setEnd(addDays(e.target.value, 3))
                    }}
                    className="field"
                  />
                </div>
                <div>
                  <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.14em] text-muted">Return</span>
                  <input type="date" value={end} min={start} onChange={(e) => setEnd(e.target.value)} className="field" />
                </div>
              </div>
              <p className="mt-2 text-[0.68rem] text-muted">
                Standard cycle is 3 days. Delivery the evening before, return pickup the morning after.
              </p>
            </div>
          )}

          <div className="mt-6">
            <p className="label mb-2">
              Size {size && <span className="text-charcoal normal-case tracking-normal">— {size} selected</span>}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s)
                    setError('')
                  }}
                  className={`flex h-10 min-w-12 items-center justify-center border px-3 text-[0.72rem] tracking-wider transition ${
                    size === s ? 'border-wine bg-wine text-ivory' : 'border-charcoal/20 text-charcoal hover:border-gold'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="mt-4 border border-rose-300 bg-rose-50 px-3 py-2 text-[0.78rem] text-rose-800">{error}</p>}

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              onClick={handleAdd}
              disabled={!product.available}
              className="btn btn-primary flex-1"
            >
              {product.available
                ? mode === 'rent'
                  ? 'Rent Now'
                  : 'Buy Now'
                : 'Join the waitlist'}
              <ArrowRight size={14} />
            </button>
            <button onClick={() => toggleWishlist(product.id)} className="btn btn-outline sm:w-auto">
              <Heart size={14} className={saved ? 'fill-current' : ''} />
              {saved ? 'Saved' : 'Wishlist'}
            </button>
          </div>
          {!product.available && (
            <p className="mt-2 text-[0.7rem] text-muted">
              This piece is reserved for an upcoming date. Listing owners typically release availability 2–3 weeks
              ahead.
            </p>
          )}

          <div className="mt-7 grid grid-cols-2 gap-3">
            {[
              { icon: Truck, title: 'Doorstep delivery', body: 'Bengaluru, 1 day before' },
              { icon: Wind, title: 'Cleaning included', body: 'Rewear Vastra Care partners' },
              { icon: ShieldCheck, title: 'Deposit protected', body: `${inr(product.deposit)} refundable` },
              { icon: MapPin, title: 'Owner verified', body: product.listedBy },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-2.5 border border-charcoal/10 bg-ivory-deep/40 p-3">
                <f.icon size={16} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.72rem] font-medium text-charcoal">{f.title}</p>
                  <p className="text-[0.66rem] text-muted">{f.body}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to={`/technology#passport-${product.passportId}`}
            className="mt-3 flex items-center justify-between border border-gold/40 bg-gold/10 px-4 py-3 transition hover:bg-gold/15"
          >
            <span className="flex items-center gap-2.5">
              <ScanLine size={16} className="text-wine" />
              <span>
                <span className="block text-[0.72rem] font-medium text-wine">NFC digital passport</span>
                <span className="block text-[0.65rem] text-muted">Garment ID {product.passportId}</span>
              </span>
            </span>
            <span className="flex items-center gap-1 text-[0.6rem] uppercase tracking-[0.14em] text-wine">
              View <ArrowRight size={11} />
            </span>
          </Link>

          <div className="mt-8">
            <div className="flex gap-5 border-b border-charcoal/10">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative pb-3 text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
                    tab === t ? 'text-wine' : 'text-muted hover:text-charcoal'
                  }`}
                >
                  {t}
                  {tab === t && <span className="absolute inset-x-0 -bottom-px h-px bg-wine" />}
                </button>
              ))}
            </div>
            <div className="pt-5 text-[0.86rem] leading-relaxed text-charcoal/80">
              {tab === 'Description' && <p>{product.description}</p>}
              {tab === 'Fit & Fabric' && (
                <div>
                  <p>
                    <span className="text-charcoal">Fabric:</span> {product.fabric}
                  </p>
                  <p className="mt-2">
                    <span className="text-charcoal">Work:</span> {product.work}
                  </p>
                  <p className="mt-2">
                    <span className="text-charcoal">Available sizes:</span> {product.sizes.join(' · ')}
                  </p>
                  <p className="mt-2">
                    <span className="text-charcoal">Condition:</span> {product.condition.toFixed(1)} / 10 —{' '}
                    {conditionLabel(product.condition)}
                  </p>
                </div>
              )}
              {tab === 'Rental & Returns' && (
                <div className="space-y-2">
                  <p>Rental cycle is 3 days: delivery the evening before, return pickup the morning after.</p>
                  <p>A refundable security deposit of {inr(product.deposit)} is held and released after inspection.</p>
                  <p>Professional dry cleaning is included. Minor alterations are available on request at the studio.</p>
                  <p>Cancellations up to 72 hours before delivery receive a full refund of the rental fee.</p>
                </div>
              )}
              {tab === 'Authentication' && (
                <div>
                  <p className="flex items-center gap-2 text-charcoal">
                    <ShieldCheck size={15} className="text-gold" /> Passport ID {product.passportId}
                  </p>
                  <p className="mt-2">
                    Ownership and provenance records accompany this garment. Condition is checked at intake by the
                    Rewear Vastra team before every rental cycle.
                  </p>
                  <DemoNote className="mt-3">
                    Demonstration record. Automated photo assessment is indicative; final verification may require a
                    manual inspection.
                  </DemoNote>
                </div>
              )}
            </div>

            <div className="mt-6 border border-charcoal/10 bg-ivory-deep/40 p-4">
              <ConditionBar score={product.condition} label={`Condition score · ${conditionLabel(product.condition)}`} />
              <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
                Graded from photographs and physical intake review. Scores above 9.0 indicate no visible wear beyond
                light handling.
              </p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-charcoal/10 bg-ivory-deep/40 py-16">
          <div className="wrap">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl text-charcoal sm:text-3xl">
                More in <span className="italic text-wine">{product.category}</span>
              </h2>
              <Link
                to={`/rent?category=${encodeURIComponent(product.category)}`}
                className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.16em] text-wine"
              >
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-10">
        <p className="flex items-center gap-2 text-[0.7rem] text-muted">
          <Sparkles size={13} className="text-gold" /> Every rental keeps a couture garment in circulation.
        </p>
        <button onClick={() => navigate('/list')} className="btn btn-outline !py-2.5">
          Own something similar? List it
        </button>
      </div>
    </div>
  )
}
