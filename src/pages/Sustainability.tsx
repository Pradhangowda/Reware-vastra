import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Recycle, Shirt, Sparkles, Users } from 'lucide-react'
import { DemoNote, Reveal, SectionHeading } from '../components/ui'

const principles = [
  {
    icon: Recycle,
    title: 'Reuse before replacement',
    body: 'The most sustainable garment is the one that already exists. Rental and resale keep couture in circulation instead of in storage.',
  },
  {
    icon: Shirt,
    title: 'Longer garment life',
    body: 'Professional cleaning, structured storage and condition tracking extend the useful life of embellished pieces that degrade when neglected.',
  },
  {
    icon: Users,
    title: 'Access over ownership',
    body: 'Rental lowers the entry price of luxury — which means more people can participate without buying something they will wear once.',
  },
  {
    icon: Leaf,
    title: 'Less single-use consumption',
    body: 'Every rental replaces a potential one-off purchase. Over a wedding season, that difference compounds across a customer base.',
  },
]

const loop = [
  { step: 'Own', body: 'An owner lists an under-used couture piece with documentation.' },
  { step: 'Wear', body: 'A renter wears it for the occasion, then returns it through Rewear Vastra Care.' },
  { step: 'Restore', body: 'Inspected, professionally cleaned and re-recorded on its passport.' },
  { step: 'Rehome', body: 'It returns to the edit — or is sold to a new owner when demand shifts.' },
]

const measures = [
  'Rental cycles completed per garment, by category',
  'Owner earnings generated from dormant inventory',
  'Purchases displaced: rentals that replaced a one-off buy (self-reported)',
  'Cleaning partner throughput and turnaround',
  'Resale conversion rate at end of a garment’s rental life',
]

export default function Sustainability() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ivory-deep/60">
        <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="eyebrow">Sustainability</p>
            <h1 className="mt-4 font-display text-[2.6rem] leading-[1.05] text-charcoal sm:text-[3.5rem]">
              Give every outfit <span className="italic text-wine">another occasion.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-muted">
              Indian luxury fashion is extraordinary and under-used. A bridal lehenga that takes weeks of karigar
              labour can be worn for a single evening and then sit untouched for a decade. Rewear Vastra exists to change the
              second half of that story.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/rent" className="btn btn-primary">
                Rent and keep it moving
              </Link>
              <Link to="/list" className="btn btn-outline">
                List an unused piece
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/sustainability.png"
              alt="Couture lehengas archived in muslin"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute -bottom-6 left-6 max-w-[17rem] bg-wine p-5 text-ivory">
              <p className="font-display text-xl leading-snug text-gold-light">“Worn once” is not a lifecycle.</p>
              <p className="mt-2 text-[0.66rem] uppercase tracking-[0.12em] text-ivory/50">Rewear Vastra position, 2026</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <SectionHeading
          align="center"
          eyebrow="Our position"
          title={
            <>
              Circularity, without the <span className="italic text-wine">overclaiming.</span>
            </>
          }
          intro="We are a young platform in one city. These are the principles we design against — and the claims we deliberately avoid making."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <div className="h-full border border-charcoal/10 bg-ivory p-6">
                <p.icon size={22} strokeWidth={1.3} className="text-wine" />
                <h3 className="mt-4 font-display text-xl leading-snug text-charcoal">{p.title}</h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-wine py-20 text-ivory lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading tone="light" eyebrow="The loop" title="Four movements, repeated." />
            <p className="max-w-sm text-[0.8rem] leading-relaxed text-ivory/50">
              Every stage is recorded against the garment passport, so the next person knows exactly what the piece
              has been through.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loop.map((l, i) => (
              <Reveal key={l.step} delay={i * 80}>
                <div className="relative border-t border-ivory/20 pt-5">
                  <span className="font-display text-4xl text-ivory/15">0{i + 1}</span>
                  <h3 className="mt-1 font-display text-2xl">{l.step}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ivory/60">{l.body}</p>
                  {i < loop.length - 1 && (
                    <ArrowRight size={16} className="absolute -right-3 top-5 hidden text-gold/60 lg:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="What we measure"
              title={
                <>
                  A measurement framework, <span className="italic text-wine">not a claim.</span>
                </>
              }
              intro="We are pre-launch, so we publish the framework rather than invented statistics. These are the metrics Rewear Vastra intends to report once live operations begin."
            />
            <ul className="mt-6 space-y-3">
              {measures.map((m) => (
                <li key={m} className="flex items-start gap-3 text-[0.85rem] leading-relaxed text-charcoal/80">
                  <Sparkles size={13} className="mt-1 shrink-0 text-gold" />
                  {m}
                </li>
              ))}
            </ul>
            <DemoNote className="mt-6">
              No market-size, carbon-saving or waste-diversion figure is asserted anywhere on this site. Any future
              figures will be tied to a named methodology and audited evidence.
            </DemoNote>
          </div>

          <div className="border border-charcoal/10 bg-ivory-deep/40 p-6 sm:p-8">
            <p className="eyebrow">Honesty, explicitly</p>
            <h3 className="mt-3 font-display text-2xl text-charcoal">What we do not claim</h3>
            <ul className="mt-5 space-y-4">
              {[
                'That renting is automatically carbon-neutral — logistics and cleaning consume energy, and we account for that.',
                'That automated photographs prove authenticity — documentation and physical inspection do that.',
                'That every garment is worn dozens of times — utilisation varies, and we report it honestly.',
                'That sustainability is solved by consumption alone — circularity reduces impact, it does not eliminate it.',
              ].map((t) => (
                <li key={t} className="border-l border-gold/50 pl-4 text-[0.84rem] leading-relaxed text-muted">
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/investors" className="mt-7 inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-wine">
              Read the investor framework <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-charcoal/10 bg-ivory-deep/50 py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl text-charcoal sm:text-3xl">Have an outfit that deserves another occasion?</h2>
            <p className="mt-2 max-w-lg text-[0.85rem] text-muted">
              List it in about ten minutes. We handle verification, photography guidance, logistics and cleaning.
            </p>
          </div>
          <Link to="/list" className="btn btn-primary">
            List your outfit <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </div>
  )
}
