import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Compass,
  Cpu,
  PackageOpen,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { categories, inr, products } from '../data/catalog'
import { articles, testimonials } from '../data/content'
import ProductCard from '../components/ProductCard'
import { DemoNote, Reveal, SectionHeading } from '../components/ui'

const trendingFilters = ['All', 'Bridal Lehengas', 'Designer Sarees', "Men's Sherwanis", 'Indo-Western Wear']

const steps = [
  {
    icon: Compass,
    title: 'Discover',
    body: 'Browse a verified edit of bridal lehengas, sarees and sherwanis — each with a recorded condition grade.',
  },
  {
    icon: CalendarCheck,
    title: 'Book',
    body: 'Choose your size and rental dates. Availability, deposit and cleaning terms are confirmed upfront.',
  },
  {
    icon: PackageOpen,
    title: 'Experience',
    body: 'Your outfit arrives professionally cleaned and pressed, at your doorstep, ahead of the occasion.',
  },
  {
    icon: RefreshCw,
    title: 'Return',
    body: 'Schedule a pickup from your dashboard. Reware Vastra handles inspection, cleaning and safe storage.',
  },
]

const techCards = [
  {
    icon: ShieldCheck,
    title: 'AI Authentication',
    body: 'AI-assisted garment inspection and authenticity verification, with supporting verification records stored against each garment ID.',
    note: 'Documentation + intake review. Photo-based checks are indicative.',
  },
  {
    icon: ScanLine,
    title: 'NFC Digital Passport',
    body: 'Scan the garment\u2019s NFC tag to see its registered identity, ownership history and every completed rental.',
    note: 'Simulated in this demo — live scanning requires tag hardware and a connected backend.',
  },
  {
    icon: Cpu,
    title: 'AI Condition Score',
    body: 'Uploaded photographs are used to flag staining, colour fade, embroidery wear and visible damage before a garment circulates.',
    note: 'Demo assessment only until the AI service is connected.',
  },
]

const compareOptions = [
  { name: 'Bridal Lehenga', purchase: 145000, rental: 9500, image: '/images/lehenga-crimson.png' },
  { name: 'Designer Sherwani', purchase: 86000, rental: 5200, image: '/images/sherwani-wine.png' },
  { name: 'Kanjivaram Saree', purchase: 62000, rental: 3200, image: '/images/saree-emerald.png' },
]

const sustainablePoints = [
  'Every rental adds a wear cycle to a garment that already exists.',
  'Fewer single-use purchases, less textile waste heading to landfill.',
  'Responsible consumption without giving up on craftsmanship.',
  'Affordable access to couture for first-time luxury customers.',
  'Longer garment lifecycles through professional care and storage.',
]

export default function Home() {
  const [filter, setFilter] = useState('All')
  const [compareIdx, setCompareIdx] = useState(0)
  const [events, setEvents] = useState(3)

  const shown = useMemo(() => {
    const list = filter === 'All' ? products : products.filter((p) => p.category === filter)
    return list.slice(0, 8)
  }, [filter])

  const compare = compareOptions[compareIdx]
  const rentalTotal = compare.rental * events
  const saving = compare.purchase - rentalTotal
  const savingPct = Math.max(0, Math.min(100, (saving / compare.purchase) * 100))

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-wine-deep lg:min-h-[90vh]">
        <img
          src="/images/hero.png"
          alt="Indian bride and groom in couture ethnic wear at a heritage palace"
          className="absolute inset-0 h-full w-full object-cover object-[62%_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-wine-deep/95 via-wine-deep/78 to-wine-deep/35 lg:via-wine-deep/60 lg:to-wine-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/90 via-transparent to-wine-deep/25" />

        <div className="wrap relative z-10 w-full pb-16 pt-32 sm:pb-20 lg:pb-24">
          <div className="max-w-xl">
            <div className="anim-up flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <p className="text-[0.62rem] uppercase tracking-[0.3em] text-gold-light">
                Bengaluru · Circular Luxury Fashion
              </p>
            </div>
            <h1
              className="anim-up mt-6 font-display text-[2.9rem] leading-[1.03] text-ivory sm:text-[3.9rem] lg:text-[4.6rem]"
              style={{ animationDelay: '90ms' }}
            >
              Luxury Looks.
              <br />
              <span className="italic text-gold-light">Smarter Choices.</span>
            </h1>
            <p
              className="anim-up mt-6 max-w-md text-[0.95rem] leading-relaxed text-ivory/75 sm:text-base"
              style={{ animationDelay: '180ms' }}
            >
              Discover, rent and resell extraordinary designer outfits. Experience the luxury of designer fashion
              without the lifetime price tag.
            </p>
            <div className="anim-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: '260ms' }}>
              <Link to="/rent" className="btn btn-light">
                Explore Collection <ArrowRight size={14} />
              </Link>
              <Link to="/list" className="btn btn-ghost-light">
                List Your Outfit
              </Link>
            </div>
            <p
              className="anim-up mt-8 flex items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.2em] text-ivory/55"
              style={{ animationDelay: '340ms' }}
            >
              <Sparkles size={13} className="text-gold" />
              Making Indian Luxury Fashion Circular
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden w-full justify-end px-10 pb-8 lg:flex">
          <div className="flex items-center gap-8 text-ivory/60">
            <span className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em]">
              <ShieldCheck size={14} className="text-gold" /> Verified intake
            </span>
            <span className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em]">
              <ScanLine size={14} className="text-gold" /> NFC passport
            </span>
            <span className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em]">
              <Truck size={14} className="text-gold" /> Doorstep delivery
            </span>
          </div>
        </div>
      </section>

      {/* ── TICKER ───────────────────────────────────────────── */}
      <div className="border-b border-charcoal/10 bg-ivory-deep/60">
        <div className="wrap no-scrollbar flex items-center gap-8 overflow-x-auto py-4 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
          {['Bridal Lehengas', 'Designer Sarees', 'Men\u2019s Sherwanis', 'Wedding Guest', 'Indo-Western', 'Festive'].map(
            (t, i) => (
              <span key={t} className="flex shrink-0 items-center gap-8">
                {t}
                {i < 5 && <span className="h-1 w-1 rounded-full bg-gold/70" />}
              </span>
            ),
          )}
          <span className="ml-auto hidden shrink-0 text-wine sm:block">Sample inventory</span>
        </div>
      </div>

      {/* ── B. SHOP BY CATEGORY ──────────────────────────────── */}
      <section className="wrap py-20 lg:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="The Edit"
              title={
                <>
                  Shop by <span className="italic text-wine">category</span>
                </>
              }
              intro="Six considered categories, curated for the Indian occasion calendar — from bridal heirlooms to quiet festive pieces."
            />
            <Link
              to="/rent"
              className="group flex items-center gap-2 pb-2 text-[0.68rem] uppercase tracking-[0.18em] text-wine"
            >
              View all rentals
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 60}>
              <Link
                to={`/rent?category=${encodeURIComponent(cat.name)}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-ivory-deep sm:aspect-[5/6]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="img-zoom h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/85 via-wine-deep/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[0.55rem] uppercase tracking-[0.2em] text-gold-light">
                    {String(i + 1).padStart(2, '0')} · {cat.count} pieces
                  </p>
                  <h3 className="mt-1.5 font-display text-[1.35rem] leading-tight text-ivory sm:text-2xl">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 hidden max-w-[15rem] text-[0.72rem] leading-relaxed text-ivory/65 sm:block">
                    {cat.blurb}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.18em] text-ivory/80 transition-colors group-hover:text-gold">
                    Explore <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── C. TRENDING ──────────────────────────────────────── */}
      <section className="border-y border-charcoal/10 bg-ivory-deep/40 py-20 lg:py-28">
        <div className="wrap">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Trending Now"
                title={
                  <>
                    Most requested <span className="italic text-wine">this season</span>
                  </>
                }
                intro="Sample inventory, priced for the Bengaluru launch. Every piece carries a condition score and a garment passport ID."
              />
              <div className="no-scrollbar -mb-1 flex max-w-full gap-2 overflow-x-auto pb-1">
                {trendingFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`chip shrink-0 ${filter === f ? 'chip-active' : ''}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {shown.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-charcoal/10 pt-6 sm:flex-row sm:items-center">
            <DemoNote>
              Demonstration catalogue — garments, owners, prices and availability are illustrative samples, not live
              listings.
            </DemoNote>
            <Link to="/rent" className="btn btn-outline !py-3">
              View full collection <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── D. HOW IT WORKS ──────────────────────────────────── */}
      <section className="wrap py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="How Reware Vastra Works"
            title={
              <>
                Four steps between you and <span className="italic text-wine">the outfit</span>
              </>
            }
            intro="A rental experience designed around the occasion, not the paperwork."
          />
        </Reveal>
        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-charcoal/10 lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="relative">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ivory text-wine">
                  <s.icon size={19} strokeWidth={1.5} />
                </div>
                <p className="mt-5 text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                  Step {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-display text-2xl text-charcoal">{s.title}</h3>
                <p className="mt-2 max-w-xs text-[0.85rem] leading-relaxed text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/how-it-works" className="btn btn-outline">
            See the full journey <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* ── E. TECHNOLOGY ────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-wine py-20 text-ivory lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #e2cea2 0, transparent 40%), radial-gradient(circle at 80% 70%, #e2cea2 0, transparent 45%)',
          }}
        />
        <div className="wrap relative">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <SectionHeading
                tone="light"
                eyebrow="The Reware Vastra Difference"
                title={
                  <>
                    Luxury fashion, powered by <span className="italic text-gold-light">technology.</span>
                  </>
                }
                intro="Trust is the product. Every garment carries a recorded identity, a condition history and a verifiable chain of custody."
              />
              <Link
                to="/technology"
                className="group flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-gold-light"
              >
                Explore the passport
                <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {techCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <div className="group flex h-full flex-col border border-ivory/12 bg-ivory/[0.03] p-7 transition-colors duration-500 hover:border-gold/40 hover:bg-ivory/[0.06]">
                  <card.icon size={26} strokeWidth={1.2} className="text-gold" />
                  <h3 className="mt-6 text-[0.72rem] uppercase tracking-[0.2em] text-ivory">{card.title}</h3>
                  <p className="mt-3 flex-1 text-[0.86rem] leading-relaxed text-ivory/65">{card.body}</p>
                  <p className="mt-4 border-t border-ivory/10 pt-3 text-[0.68rem] leading-relaxed text-ivory/40">
                    {card.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── F. RENT VS BUY ───────────────────────────────────── */}
      <section className="wrap py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="The Arithmetic of Renting"
              title={
                <>
                  The same outfit. A fraction of <span className="italic text-wine">the spend.</span>
                </>
              }
              intro="Select a piece and move the slider to see how rental compares with a one-time purchase across multiple occasions."
            />
            <div className="mt-7 space-y-3">
              {['Security deposit refunded after inspection', 'Professional cleaning included in every cycle', 'Sizes confirmed before dispatch'].map(
                (t) => (
                  <p key={t} className="flex items-center gap-3 text-[0.85rem] text-muted">
                    <span className="h-1 w-1 rounded-full bg-gold" /> {t}
                  </p>
                ),
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-charcoal/10 bg-ivory-deep/50 p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {compareOptions.map((o, i) => (
                  <button
                    key={o.name}
                    onClick={() => setCompareIdx(i)}
                    className={`chip ${compareIdx === i ? 'chip-active' : ''}`}
                  >
                    {o.name}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 border-b border-charcoal/10 pb-6">
                <img src={compare.image} alt={compare.name} className="h-24 w-20 object-cover" />
                <div>
                  <p className="text-[0.58rem] uppercase tracking-[0.18em] text-muted">Selected piece</p>
                  <p className="font-display text-xl text-charcoal">{compare.name}</p>
                  <p className="mt-1 text-[0.78rem] text-muted">{inr(compare.rental)} per 3-day rental</p>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-[0.66rem] uppercase tracking-[0.16em] text-muted">
                  <span>Occasions per year</span>
                  <span className="font-display text-xl normal-case tracking-normal text-wine">{events}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={events}
                  onChange={(e) => setEvents(Number(e.target.value))}
                  className="mt-3 w-full"
                  aria-label="Occasions per year"
                />
                <div className="mt-1 flex justify-between text-[0.6rem] text-muted/70">
                  <span>1</span>
                  <span>10</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="border border-charcoal/10 bg-ivory p-4">
                  <p className="text-[0.58rem] uppercase tracking-[0.16em] text-muted">Buy once</p>
                  <p className="mt-1.5 font-display text-2xl text-charcoal">{inr(compare.purchase)}</p>
                </div>
                <div className="border border-wine/25 bg-wine p-4 text-ivory">
                  <p className="text-[0.58rem] uppercase tracking-[0.16em] text-ivory/55">
                    Rent × {events}
                  </p>
                  <p className="mt-1.5 font-display text-2xl text-gold-light">{inr(rentalTotal)}</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <p className="text-[0.66rem] uppercase tracking-[0.16em] text-muted">Potential difference</p>
                  <p className={`font-display text-xl ${saving >= 0 ? 'text-wine' : 'text-charcoal'}`}>
                    {saving >= 0 ? inr(saving) : `${inr(Math.abs(saving))} more`}
                  </p>
                </div>
                <div className="mt-2 flex h-2 gap-0.5 overflow-hidden rounded-full bg-beige">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${savingPct}%` }} />
                </div>
                <p className="mt-2 text-[0.68rem] text-muted">
                  {saving >= 0
                    ? `Renting ${events} time${events > 1 ? 's' : ''} costs ${Math.round(savingPct)}% less than a single purchase.`
                    : 'Rental total exceeds the purchase price at this number of occasions.'}
                </p>
              </div>

              <DemoNote className="mt-5">
                Illustrative prices only. Rental and retail figures are sample data for demonstration, not offers.
              </DemoNote>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── G. SUSTAINABILITY ────────────────────────────────── */}
      <section className="bg-ivory-deep/50 py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <img
                src="/images/sustainability.png"
                alt="Folded couture lehengas archived in a muslin-lined garment box"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-4 hidden max-w-[15rem] bg-wine p-5 text-ivory sm:block lg:-right-8">
                <p className="font-display text-3xl leading-none text-gold-light">2–3×</p>
                <p className="mt-2 text-[0.68rem] uppercase leading-relaxed tracking-[0.14em] text-ivory/60">
                  Typical wear cycles a couture garment can support with professional care
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Circular by Design"
              title={
                <>
                  Give every outfit <span className="italic text-wine">another occasion.</span>
                </>
              }
              intro="Indian luxury clothing is among the most under-used in the world. Reware Vastra keeps it moving — between owners, cities and celebrations."
            />
            <ul className="mt-7 space-y-3.5">
              {sustainablePoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.88rem] leading-relaxed text-charcoal/80">
                  <Sparkles size={14} className="mt-1 shrink-0 text-gold" />
                  {p}
                </li>
              ))}
            </ul>
            <Link to="/sustainability" className="mt-8 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-wine">
              Our sustainability position <ArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── H. TESTIMONIALS ──────────────────────────────────── */}
      <section className="wrap py-20 lg:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="In Their Words"
              title={
                <>
                  Worn, returned, <span className="italic text-wine">repeated</span>
                </>
              }
            />
            <DemoNote>Demonstration testimonials — sample content until replaced with verified reviews.</DemoNote>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 70}>
              <figure className="flex h-full flex-col border border-charcoal/10 bg-ivory p-6">
                <span className="font-display text-4xl leading-none text-gold/60">“</span>
                <blockquote className="mt-2 flex-1 text-[0.86rem] leading-relaxed text-charcoal/80">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-charcoal/10 pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wine text-[0.65rem] tracking-wider text-ivory">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-[0.8rem] font-medium text-charcoal">{t.name}</p>
                    <p className="text-[0.66rem] uppercase tracking-[0.12em] text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── INSIGHTS ─────────────────────────────────────────── */}
      <section className="border-t border-charcoal/10 py-16 lg:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Reware Vastra Insights" title="Notes on circular luxury" />
            <Link to="/insights" className="flex items-center gap-2 pb-1 text-[0.68rem] uppercase tracking-[0.18em] text-wine">
              All articles <ArrowRight size={13} />
            </Link>
          </div>
          <div className="mt-9 grid gap-8 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 70}>
                <Link to={`/insights/${a.slug}`} className="group flex gap-4">
                  <img src={a.image} alt={a.title} className="h-24 w-20 shrink-0 object-cover" loading="lazy" />
                  <div>
                    <p className="text-[0.56rem] uppercase tracking-[0.18em] text-gold">{a.category}</p>
                    <h3 className="mt-1.5 font-display text-[1.1rem] leading-snug text-charcoal transition-colors group-hover:text-wine">
                      {a.title}
                    </h3>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                      {a.date} · {a.readTime}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── I. FINAL CTA ─────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-wine-deep py-20 text-ivory lg:py-24">
        <img
          src="/images/atelier.png"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-wine-deep via-wine-deep/85 to-wine-deep/60" />
        <div className="wrap relative text-center">
          <Reveal>
            <p className="eyebrow text-gold-light">Bengaluru · 2026</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[2.4rem] leading-[1.1] sm:text-[3.2rem]">
              Your wardrobe has <span className="italic text-gold-light">more potential.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[0.92rem] leading-relaxed text-ivory/65">
              Wear it. Rent it. Sell it. However you choose to move it, Reware Vastra makes sure a beautiful garment never
              sits still.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/rent" className="btn btn-light">
                Start Renting <ArrowRight size={14} />
              </Link>
              <Link to="/list" className="btn btn-ghost-light">
                Earn From Your Wardrobe
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
