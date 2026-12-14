import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChartNoAxesColumn,
  Handshake,
  Layers,
  LineChart,
  Sparkles,
  Target,
  Wallet,
} from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { DemoNote, Field, Reveal, SectionHeading } from '../components/ui'

const revenue = [
  { icon: Wallet, title: 'Rental commissions', body: 'A percentage of each rental transaction, charged to the owner side of the marketplace.' },
  { icon: Layers, title: 'Resale commissions', body: 'A percentage of each completed pre-loved sale, including verification and condition reporting.' },
  { icon: BadgeCheck, title: 'Premium memberships', body: 'Early access to new arrivals, priority dates and waived deposits for frequent renters.' },
  { icon: Sparkles, title: 'Cleaning service margins', body: 'Managed cleaning and care packages coordinated through Rewear Vastra Care partners.' },
  { icon: Handshake, title: 'Designer collaborations', body: 'Archive rental capsules with ateliers, structured as revenue-share partnerships.' },
]

const modelSteps = [
  ['Owner', 'Lists a garment with documentation and pricing preferences.'],
  ['Verification', 'Intake inspection, condition baseline and passport issuance.'],
  ['Demand', 'Renter books dates; delivery and cleaning coordinated by Rewear Vastra.'],
  ['Revenue', 'Owner payout after inspection; platform commission retained.'],
  ['Exit', 'Garment sells at end of rental life, recovering residual value.'],
]

const marketVariables = [
  'Households in Bengaluru planning a wedding or major festive event annually',
  'Average number of functions per wedding requiring distinct outfits',
  'Average couture spend per function, by category',
  'Existing rental penetration and willingness-to-rent, segmented by age and income',
  'Supply-side availability of under-used garments per household',
  'Turnaround cycles achievable with available cleaning and logistics capacity',
]

const partnershipTypes = ['Designer / atelier', 'Investor', 'Retail or logistics partner', 'Press']

export default function Investors() {
  const { pushToast } = useStore()
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({ name: '', org: '', email: '', phone: '', type: '', message: '' })

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (form.name.trim().length < 2) err.name = 'Enter your name.'
    if (!form.org.trim()) err.org = 'Enter your organisation.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (!/^[+]?[\d\s-]{10,14}$/.test(form.phone)) err.phone = 'Enter a valid phone number.'
    if (!form.type) err.type = 'Select a partnership type.'
    if (form.message.trim().length < 20) err.message = 'Add a little more detail (20+ characters).'
    setErrors(err)
    if (Object.keys(err).length > 0) return

    setSent(true)
    pushToast({ title: 'Enquiry recorded', description: 'Demo form — no message has been sent.', tone: 'gold' })
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-wine-deep py-20 text-ivory lg:py-28">
        <img src="/images/atelier.png" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-wine-deep via-wine-deep/90 to-wine-deep/50" />
        <div className="wrap relative">
          <p className="eyebrow text-gold-light">Investor Relations</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.7rem] leading-[1.05] sm:text-[3.6rem] lg:text-[4rem]">
            Building the future of <span className="italic text-gold-light">circular luxury fashion.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[0.96rem] leading-relaxed text-ivory/70">
            Rewear Vastra is a technology-enabled marketplace for Indian luxury ethnic wear — making couture rentable,
            resellable and verifiable. Launch market: Bengaluru.
          </p>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-ivory/15 pt-8 sm:grid-cols-4">
            {[
              ['Model', 'P2P rental + resale'],
              ['Launch city', 'Bengaluru'],
              ['Category', 'Luxury ethnic wear'],
              ['Stage', 'Pre-seed, pilot'],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-[0.56rem] uppercase tracking-[0.18em] text-ivory/40">{k}</p>
                <p className="mt-1.5 text-[0.86rem] text-ivory">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#partner" className="btn btn-light">
              Partner with us <ArrowRight size={13} />
            </a>
            <Link to="/policies/terms" className="btn btn-ghost-light">
              Read the disclosure note
            </Link>
          </div>
        </div>
      </section>

      {/* Problem / solution */}
      <section className="wrap py-20 lg:py-24">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full border border-charcoal/10 bg-ivory p-7">
              <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                <Target size={14} className="text-wine" /> Problem
              </p>
              <h2 className="mt-4 font-display text-2xl leading-snug text-charcoal sm:text-3xl">
                Expensive designer wedding and festive clothing is frequently under-utilised after a small number of
                occasions.
              </h2>
              <ul className="mt-5 space-y-2.5 text-[0.85rem] leading-relaxed text-muted">
                <li>Owners hold high-value inventory with no trusted channel to recover value.</li>
                <li>Buyers cannot verify condition or provenance in informal resale.</li>
                <li>Renters lack a professional service covering delivery, fit and cleaning.</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full border border-wine/30 bg-wine p-7 text-ivory">
              <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em] text-gold-light">
                <Layers size={14} /> Solution
              </p>
              <h2 className="mt-4 font-display text-2xl leading-snug sm:text-3xl">
                A technology-enabled platform that makes luxury ethnic fashion rentable, resellable and verifiable.
              </h2>
              <ul className="mt-5 space-y-2.5 text-[0.85rem] leading-relaxed text-ivory/65">
                <li>Documented intake verification and a persistent garment passport.</li>
                <li>Managed logistics, cleaning and return inspection in one loop.</li>
                <li>One inventory pool serving both rental and resale demand.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Business model */}
      <section className="border-y border-charcoal/10 bg-ivory-deep/40 py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading
            eyebrow="Business model"
            title="Five revenue streams, one inventory base."
            intro="Each stream monetises a different moment in the garment lifecycle. Figures below describe structure, not forecasts."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {revenue.map((r, i) => (
              <Reveal key={r.title} delay={i * 60}>
                <div className="h-full border border-charcoal/10 bg-ivory p-6">
                  <r.icon size={20} strokeWidth={1.3} className="text-wine" />
                  <h3 className="mt-4 text-[0.7rem] uppercase tracking-[0.16em] text-charcoal">{r.title}</h3>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">{r.body}</p>
                </div>
              </Reveal>
            ))}
            <div className="flex h-full flex-col justify-center border border-gold/40 bg-gold/10 p-6">
              <LineChart size={20} className="text-wine" />
              <p className="mt-4 font-display text-lg leading-snug text-wine">
                Commission rates are set per category and disclosed to owners before listing.
              </p>
              <p className="mt-2 text-[0.74rem] text-muted">
                Demo catalogue uses a 10% sample platform fee for illustration only.
              </p>
            </div>
          </div>

          <div className="mt-12 border border-charcoal/10 bg-ivory p-6 sm:p-8">
            <p className="eyebrow">Unit flow</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-5">
              {modelSteps.map(([t, b], i) => (
                <div key={t} className="relative">
                  <p className="font-display text-xl text-wine">0{i + 1}</p>
                  <p className="mt-1 text-[0.62rem] uppercase tracking-[0.14em] text-charcoal">{t}</p>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-muted">{b}</p>
                  {i < 4 && i === 4 - 1 && null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Market framework */}
      <section className="wrap py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Market opportunity"
              title={
                <>
                  A sizing framework, <span className="italic text-wine">not invented statistics.</span>
                </>
              }
              intro="We do not publish market-size numbers we cannot substantiate. Instead, here is the framework we use to size the Indian wedding and premium ethnic wear rental market, and the variables we are actively validating."
            />
            <div className="mt-7 border border-gold/40 bg-gold/10 p-5">
              <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-wine">
                <ChartNoAxesColumn size={13} /> From the top down
              </p>
              <div className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-charcoal/80">
                <p>
                  <span className="text-charcoal">TAM</span> — Indian wedding and premium ethnic wear spend, filtered
                  to categories with rental suitability (bridal, festive, occasion).
                </p>
                <p>
                  <span className="text-charcoal">SAM</span> — Metro households with accessible supply and cleaning
                  infrastructure, starting with Bengaluru.
                </p>
                <p>
                  <span className="text-charcoal">SOM</span> — Share of suitable transactions captureable in the first
                  24 months given logistics capacity and owner acquisition rates.
                </p>
              </div>
            </div>
            <DemoNote className="mt-5">
              No market size, growth rate or revenue projection is asserted on this page. Any figure shared with
              partners will include its source, methodology and date.
            </DemoNote>
          </div>
          <div>
            <p className="eyebrow">Variables under validation</p>
            <ul className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {marketVariables.map((v, i) => (
                <li key={v} className="flex items-start gap-4 py-3.5">
                  <span className="font-display text-sm text-gold">0{i + 1}</span>
                  <p className="text-[0.85rem] leading-relaxed text-charcoal/80">{v}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="border border-charcoal/10 bg-ivory p-5">
                <p className="text-[0.58rem] uppercase tracking-[0.16em] text-muted">Expansion strategy</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-charcoal/80">
                  Depth before breadth: one city, one category cluster, proven utilisation — then a second metro.
                </p>
              </div>
              <div className="border border-charcoal/10 bg-ivory p-5">
                <p className="text-[0.58rem] uppercase tracking-[0.16em] text-muted">Technology moat</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-charcoal/80">
                  The passport record compounds: every cycle adds history that competitors cannot reconstruct.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-wine py-20 text-ivory lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              tone="light"
              eyebrow="Differentiation"
              title="Trust infrastructure, not just a catalogue."
            />
            <div className="flex gap-3">
              <Link to="/technology" className="btn btn-ghost-light">
                Technology
              </Link>
              <Link to="/sustainability" className="btn btn-ghost-light">
                Sustainability
              </Link>
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BadgeCheck,
                title: 'Verification',
                body: 'Documentation, intake inspection and photo flags combined before a garment is listable.',
              },
              {
                icon: Building2,
                title: 'Logistics',
                body: 'Doorstep delivery and return pickup coordinated with the cleaning cycle.',
              },
              {
                icon: Layers,
                title: 'Dual liquidity',
                body: 'Rental income now, resale value later — the same inventory serves both.',
              },
              {
                icon: ChartNoAxesColumn,
                title: 'Compounding data',
                body: 'Condition and care history attached to a garment ID, improving pricing over time.',
              },
            ].map((d, i) => (
              <Reveal key={d.title} delay={i * 70}>
                <div className="h-full border border-ivory/15 p-6">
                  <d.icon size={20} strokeWidth={1.3} className="text-gold" />
                  <h3 className="mt-4 text-[0.68rem] uppercase tracking-[0.16em]">{d.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ivory/60">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partner form */}
      <section id="partner" className="wrap py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Partner with us"
              title={
                <>
                  Designers, retailers, investors — <span className="italic text-wine">start a conversation.</span>
                </>
              }
              intro="Tell us what you are working on and how you would like to engage with Rewear Vastra in Bengaluru."
            />
            <div className="mt-7 space-y-3 text-[0.83rem] text-muted">
              <p className="flex items-center gap-2.5">
                <Handshake size={14} className="text-gold" /> Designer archive capsules
              </p>
              <p className="flex items-center gap-2.5">
                <Building2 size={14} className="text-gold" /> Retail &amp; cleaning partnerships
              </p>
              <p className="flex items-center gap-2.5">
                <LineChart size={14} className="text-gold" /> Pre-seed and strategic investment
              </p>
            </div>
            <DemoNote className="mt-6">
              Demonstration form. Submissions are stored in your browser and nothing is sent to Rewear Vastra.
            </DemoNote>
          </div>

          <div className="border border-charcoal/10 bg-ivory p-6 sm:p-8">
            {sent ? (
              <div className="py-10 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-wine">
                  <BadgeCheck size={24} strokeWidth={1.4} />
                </span>
                <h3 className="mt-5 font-display text-2xl text-charcoal">Enquiry recorded</h3>
                <p className="mx-auto mt-3 max-w-sm text-[0.84rem] leading-relaxed text-muted">
                  Thanks, {form.name.split(' ')[0]}. In a live environment our team would reply within two business
                  days. This demo does not transmit the form.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', org: '', email: '', phone: '', type: '', message: '' })
                  }}
                  className="btn btn-outline mt-6"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" required error={errors.name}>
                  <input value={form.name} onChange={(e) => set('name', e.target.value)} className={`field ${errors.name ? 'field-error' : ''}`} />
                </Field>
                <Field label="Organisation" required error={errors.org}>
                  <input value={form.org} onChange={(e) => set('org', e.target.value)} className={`field ${errors.org ? 'field-error' : ''}`} />
                </Field>
                <Field label="Email" required error={errors.email}>
                  <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={`field ${errors.email ? 'field-error' : ''}`} />
                </Field>
                <Field label="Phone" required error={errors.phone}>
                  <input value={form.phone} onChange={(e) => set('phone', e.target.value)} className={`field ${errors.phone ? 'field-error' : ''}`} placeholder="+91" />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Partnership type" required error={errors.type}>
                    <select value={form.type} onChange={(e) => set('type', e.target.value)} className={`field ${errors.type ? 'field-error' : ''}`}>
                      <option value="">Select</option>
                      {partnershipTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Message" required error={errors.message}>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                      className={`field ${errors.message ? 'field-error' : ''}`}
                      placeholder="What would you like to explore with Rewear Vastra?"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn btn-primary w-full">
                    Submit enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
