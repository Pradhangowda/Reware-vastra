import { Link } from 'react-router-dom'
import { ArrowRight, BadgeIndianRupee, CalendarCheck, Camera, Compass, PackageOpen, RefreshCw, ScanLine, ShieldCheck, Truck, Wind } from 'lucide-react'
import { Accordion, DemoNote, Reveal, SectionHeading } from '../components/ui'
import { cleaningStages } from '../data/content'

const renterSteps = [
  { icon: Compass, title: 'Discover', body: 'Filter by category, designer, size, occasion and date. Every listing shows condition, deposit and what is included.' },
  { icon: CalendarCheck, title: 'Book', body: 'Choose size and dates, add to your bag and confirm. We check availability with the owner before dispatch.' },
  { icon: PackageOpen, title: 'Experience', body: 'The piece arrives professionally cleaned and pressed, with a garment passport and return instructions.' },
  { icon: RefreshCw, title: 'Return', body: 'Book a pickup from your dashboard. Inspection, cleaning and storage happen on our side.' },
]

const ownerSteps = [
  { icon: Camera, title: 'Photograph', body: 'Upload clear photographs and enter the garment details. Run the demo condition assessment if you want a baseline.' },
  { icon: ScanLine, title: 'Verify', body: 'Share invoices or atelier documents. Intake inspection confirms condition before anything goes live.' },
  { icon: BadgeIndianRupee, title: 'Price & publish', body: 'Set rental and resale prices. Choose whether the piece is for rent, resale or both.' },
  { icon: ShieldCheck, title: 'Earn', body: 'Rental and resale revenue is paid out after each cycle passes inspection. History stays on the passport.' },
]

const policies = [
  {
    q: 'What is included in a rental?',
    a: 'Professional dry cleaning before and after the cycle, doorstep delivery and return pickup within Bengaluru, and a garment passport record. Alterations beyond minor fitting adjustments are quoted separately.',
  },
  {
    q: 'How is the security deposit handled?',
    a: 'The deposit is authorised at checkout and released after return inspection. If damage is identified, the repair cost is assessed and shared with both parties before any deduction.',
  },
  {
    q: 'What if my plans change?',
    a: 'Cancel up to 72 hours before delivery for a full refund of the rental fee. Within 72 hours, the rental fee is retained but the deposit is released. Date changes are subject to availability.',
  },
  {
    q: 'Who cleans the garment?',
    a: 'Reware Vastra Care coordinates cleaning with vetted partners. You never need to clean a rented piece before returning it — schedule the pickup and we handle the rest.',
  },
]

export default function HowItWorks() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ivory-deep/60 py-16 lg:py-24">
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">How it works</p>
            <h1 className="mt-4 font-display text-[2.6rem] leading-[1.06] text-charcoal sm:text-[3.4rem]">
              One platform. Two ways to <span className="italic text-wine">use a wardrobe.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-muted">
              Reware Vastra keeps couture in motion. Renters get access without the price of ownership. Owners get income from
              pieces that would otherwise sit folded in storage.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/rent" className="btn btn-primary">
                I want to rent <ArrowRight size={13} />
              </Link>
              <Link to="/list" className="btn btn-outline">
                I want to list
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src="/images/lehenga-crimson.png" alt="Rented bridal lehenga" className="mt-8 aspect-[3/4] w-full object-cover" />
            <img src="/images/sherwani-wine.png" alt="Sherwani rental" className="aspect-[3/4] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Renter journey */}
      <section className="wrap py-20 lg:py-24">
        <SectionHeading
          eyebrow="For renters"
          title={
            <>
              From discovery to <span className="italic text-wine">return.</span>
            </>
          }
          intro="A four-step rental experience, built around real wedding calendars."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {renterSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <div className="border-t border-charcoal/15 pt-5">
                <div className="flex items-center justify-between">
                  <s.icon size={22} strokeWidth={1.3} className="text-wine" />
                  <span className="font-display text-2xl text-gold/60">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-xl text-charcoal">{s.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Owner journey */}
      <section className="bg-wine py-20 text-ivory lg:py-24">
        <div className="wrap">
          <SectionHeading
            tone="light"
            eyebrow="For owners"
            title={
              <>
                Turn an archive into <span className="italic text-gold-light">income.</span>
              </>
            }
            intro="Listing takes minutes. Verification, logistics and cleaning are handled after that."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ownerSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <div className="border-t border-ivory/15 pt-5">
                  <div className="flex items-center justify-between">
                    <s.icon size={22} strokeWidth={1.3} className="text-gold" />
                    <span className="font-display text-2xl text-ivory/20">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl">{s.title}</h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-ivory/60">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12">
            <Link to="/list" className="btn btn-light">
              Start a listing <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* Care cycle */}
      <section className="wrap py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Behind every rental"
              title={
                <>
                  The care cycle that keeps pieces <span className="italic text-wine">rentable.</span>
                </>
              }
              intro="Between two renters, a garment passes through five documented stages. Each one is recorded on its passport."
            />
            <Link to="/cleaning" className="btn btn-outline mt-7">
              <Truck size={13} /> Cleaning &amp; logistics
            </Link>
          </div>
          <div className="border border-charcoal/10 bg-ivory-deep/40 p-6 sm:p-8">
            <ol className="space-y-5">
              {cleaningStages.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-sm text-wine">
                    {i + 1}
                  </span>
                  <div className="border-b border-charcoal/10 pb-4 last:border-0">
                    <p className="text-[0.72rem] uppercase tracking-[0.14em] text-charcoal">{s}</p>
                    <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
                      {[
                        'Doorstep collection at a slot you choose, across Bengaluru.',
                        'Condition photographed and compared against the passport baseline.',
                        'Professional dry cleaning suited to silk, velvet and embellishment.',
                        'Every seam, bead and hem reviewed before the piece is cleared.',
                        'Returned to the owner, or dispatched to the next renter.',
                      ][i]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="border-y border-charcoal/10 bg-ivory-deep/40 py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Good to know" title="Rental policies, plainly stated." />
            <DemoNote className="mt-5">
              Policy summaries for demonstration. Full terms live in the policy pages linked in the footer.
            </DemoNote>
            <Link to="/policies/rental" className="mt-5 inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-wine">
              Full rental policy <ArrowRight size={12} />
            </Link>
          </div>
          <Accordion items={policies} />
        </div>
      </section>

      <section className="wrap flex flex-col items-start justify-between gap-6 py-16 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl text-charcoal sm:text-3xl">Still deciding?</h2>
          <p className="mt-2 text-[0.85rem] text-muted">
            Compare renting and buying for a specific piece, or talk to the studio team.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/contact" className="btn btn-outline">
            Contact us
          </Link>
          <Link to="/rent" className="btn btn-primary">
            Browse collection
          </Link>
        </div>
      </section>
    </div>
  )
}
