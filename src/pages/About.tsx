import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from 'lucide-react'
import { Reveal, SectionHeading } from '../components/ui'

const values = [
  {
    title: 'Trust is the product',
    body: 'A marketplace for expensive clothing only works if condition and provenance are documented. We treat the record as seriously as the garment.',
  },
  {
    title: 'Craft deserves a longer life',
    body: 'Zardozi, kanjivaram borders and hand-finished hems are the work of weeks. Circulation respects that labour better than storage does.',
  },
  {
    title: 'Honest interfaces',
    body: 'If a capability is simulated, the interface says so. Speculative numbers do not appear on this site, and they will not appear later.',
  },
]

const roadmap = [
  {
    period: 'Now',
    title: 'Bengaluru pilot',
    body: 'Rental and resale for bridal and festive wear, with intake verification, doorstep logistics and a curated owner network.',
  },
  {
    period: 'Phase 2',
    title: 'Designer archive capsules',
    body: 'Rental-only capsules with atelier partners, launched with documentation controlled by the maker.',
  },
  {
    period: 'Phase 3',
    title: 'NFC passports at scale',
    body: 'Physical tags issued at intake, with a scanning app and a public passport lookup for renters and buyers.',
  },
  {
    period: 'Phase 4',
    title: 'Second city',
    body: 'Expansion to one additional metro once cleaning turnaround and utilisation are proven in Bengaluru.',
  },
]

export default function About() {
  return (
    <div>
      <section className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <p className="eyebrow">About Reware Vastra</p>
          <h1 className="mt-4 font-display text-[2.6rem] leading-[1.05] text-charcoal sm:text-[3.5rem]">
            Built in Bengaluru, for a wardrobe that <span className="italic text-wine">keeps working.</span>
          </h1>
          <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-muted">
            Reware Vastra began with a familiar observation: the most expensive clothes in India are also the least worn. A
            wedding wardrobe might hold several lakhs of rupees in couture, worn for a handful of evenings across a
            decade.
          </p>
          <p className="mt-4 max-w-lg text-[0.94rem] leading-relaxed text-muted">
            We are building the infrastructure to change that — verification, logistics, cleaning and a persistent
            record for every garment — so that luxury can circulate instead of accumulate.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/how-it-works" className="btn btn-primary">
              How it works <ArrowRight size={13} />
            </Link>
            <Link to="/investors" className="btn btn-outline">
              Investor overview
            </Link>
          </div>
        </div>
        <div className="relative">
          <img src="/images/atelier.png" alt="Karigar hand-embroidering zardozi in a Bengaluru atelier" className="aspect-[4/3] w-full object-cover" />
          <div className="absolute -bottom-6 right-4 max-w-[16rem] border border-gold/30 bg-ivory p-4">
            <p className="text-[0.56rem] uppercase tracking-[0.16em] text-muted">Our focus</p>
            <p className="mt-1 font-display text-lg leading-snug text-charcoal">
              Couture that takes weeks to make should not be worn once.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-ivory-deep/40 py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Why we exist"
            title={
              <>
                An industry of extraordinary garments, <span className="italic text-wine">under-used.</span>
              </>
            }
            intro="India's wedding market produces some of the most intricate clothing in the world. The supply of beautiful garments is not the problem. Access, trust and logistics are."
          />
          <div className="space-y-6 text-[0.9rem] leading-relaxed text-charcoal/80">
            <p>
              Buying couture for a single occasion is expensive, and selling it is difficult. Owners lack a trusted
              channel, buyers lack proof of condition, and renters lack a professional service that handles cleaning
              and delivery.
            </p>
            <p>
              Reware Vastra is designed around those three gaps. Verification makes the garment trustworthy. Logistics makes
              it convenient. Cleaning and storage make it repeatable. The digital passport ties all of it to a single
              record that travels with the piece.
            </p>
            <div className="flex items-center gap-3 border-t border-charcoal/10 pt-5">
              <MapPin size={16} className="text-gold" />
              <p className="text-[0.78rem] text-muted">
                Launch market: <span className="text-charcoal">Bengaluru</span> · Studio in Indiranagar
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-24">
        <SectionHeading eyebrow="What we hold to" title="Three principles, applied literally." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70}>
              <div className="h-full border border-charcoal/10 bg-ivory p-7">
                <span className="font-display text-3xl text-gold/60">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl leading-snug text-charcoal">{v.title}</h3>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-muted">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-wine py-20 text-ivory lg:py-24">
        <div className="wrap">
          <SectionHeading
            tone="light"
            eyebrow="Roadmap"
            title="Deliberate, staged growth."
            intro="What follows is a plan, not a record of achievement. Each phase is gated on the operational metrics of the previous one."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r, i) => (
              <Reveal key={r.period} delay={i * 70}>
                <div className="border-t border-ivory/20 pt-5">
                  <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">{r.period}</p>
                  <h3 className="mt-2 font-display text-xl">{r.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ivory/60">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <SectionHeading
            eyebrow="The studio"
            title={
              <>
                A physical point of <span className="italic text-wine">verification.</span>
              </>
            }
            intro="Every garment passes through our Indiranagar studio for intake inspection, cleaning coordination and dispatch. It is also where owners can bring pieces for a fit consultation."
          />
          <div className="mt-6 space-y-2 text-[0.85rem] text-muted">
            <p>12th Main, Indiranagar, Bengaluru 560038</p>
            <p>Monday – Saturday · 10:00 – 19:00</p>
            <p>studio@rewarevastra.in · +91 80 4718 2200</p>
          </div>
          <Link to="/contact" className="btn btn-outline mt-6">
            Plan a visit
          </Link>
        </div>
        <div className="border border-charcoal/10 bg-ivory-deep/40 p-7">
          <Sparkles size={18} className="text-gold" />
          <p className="mt-4 font-display text-[1.6rem] leading-snug text-charcoal">
            “We are not trying to sell more clothes. We are trying to make the clothes that exist work harder.”
          </p>
          <p className="mt-4 text-[0.62rem] uppercase tracking-[0.16em] text-muted">Reware Vastra founding note</p>
          <div className="mt-6 flex items-center justify-between border-t border-charcoal/10 pt-4">
            <p className="text-[0.72rem] text-muted">Read our position on circular fashion</p>
            <Link to="/insights" className="flex items-center gap-1 text-[0.62rem] uppercase tracking-[0.12em] text-wine">
              Insights <ArrowUpRight size={11} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
