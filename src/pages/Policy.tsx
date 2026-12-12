import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { DemoNote } from '../components/ui'

interface PolicyDoc {
  title: string
  updated: string
  intro: string
  sections: { heading: string; body: string }[]
}

const policies: Record<string, PolicyDoc> = {
  rental: {
    title: 'Rental Policy',
    updated: 'December 2026',
    intro:
      'These terms describe how Reware Vastra rentals work in the Bengaluru pilot. This build is a demonstration, so nothing on this page forms a binding contract.',
    sections: [
      {
        heading: 'Rental cycle',
        body:
          'Standard rentals run for a three-day cycle: delivery on the evening before your event, and return pickup on the morning after the final day. Longer cycles are available on request for multi-day functions, subject to the owner\u2019s availability.',
      },
      {
        heading: 'Pricing and deposit',
        body:
          'The rental fee is displayed per cycle and includes professional cleaning. A refundable security deposit is authorised at checkout and released after return inspection. The deposit amount is shown on every product page before you book.',
      },
      {
        heading: 'Availability',
        body:
          'Availability shown on the site reflects the owner\u2019s calendar. A rental is only confirmed once the owner accepts the dates and the garment passes pre-dispatch inspection. If a garment becomes unavailable, you are offered an alternative or a full refund of the rental fee.',
      },
      {
        heading: 'Cancellations',
        body:
          'Cancel more than 72 hours before delivery for a full refund of the rental fee. Within 72 hours, the rental fee is retained, the deposit is released, and one date change is offered subject to availability.',
      },
      {
        heading: 'Care and damage',
        body:
          'Normal wear is expected and covered. Significant damage is assessed against photographs and the recorded condition baseline. Repair costs are shared with both parties before any deduction from the deposit. Loss of a garment is charged at the recorded resale value.',
      },
      {
        heading: 'Returns',
        body:
          'You do not need to clean a garment before returning it. Schedule a pickup from your dashboard and hand the piece over in the packaging provided. Late returns are charged at 20% of the rental fee per day.',
      },
    ],
  },
  returns: {
    title: 'Return Policy',
    updated: 'December 2026',
    intro:
      'How returns, refunds and deposit releases are handled for rentals and pre-loved purchases on Reware Vastra.',
    sections: [
      {
        heading: 'Rental returns',
        body:
          'Return pickup is included in every rental. Choose a slot from your dashboard; our team photographs the garment at collection and again at inspection. The deposit is released within 48 hours of a successful inspection.',
      },
      {
        heading: 'Pre-loved purchases',
        body:
          'Purchased pieces may be returned within 48 hours of delivery if unworn and in the recorded condition, with the passport tag intact. Return shipping is free within Bengaluru. Altered garments cannot be returned.',
      },
      {
        heading: 'Condition disputes',
        body:
          'If a returned piece does not match its recorded baseline, we share the inspection photographs and a written assessment. Both parties have five days to respond before a decision is finalised.',
      },
      {
        heading: 'Refund timelines',
        body:
          'Approved refunds are processed to the original payment method. In this demonstration build no payments or refunds are processed at all; the dashboard ledger is illustrative sample data.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 2026',
    intro:
      'Reware Vastra collects the minimum information needed to operate a rental and resale marketplace. This demonstration build stores data only in your browser.',
    sections: [
      {
        heading: 'What this demo stores',
        body:
          'Your demo account name and email, wishlist, bag, submitted listings and demo bookings are saved in your browser\u2019s local storage. Nothing is transmitted to a server, and clearing site data removes it permanently.',
      },
      {
        heading: 'Uploaded files',
        body:
          'Photographs and documents selected in the listing or inspection flows are previewed locally using temporary browser URLs. They are never uploaded. Only file counts and names may be retained in the demo record.',
      },
      {
        heading: 'What a live platform would collect',
        body:
          'Account details, delivery addresses, booking history, garment documentation, payment references and support correspondence — retained only as long as needed for operations, legal and tax obligations.',
      },
      {
        heading: 'Your controls',
        body:
          'In a live platform you would be able to download, correct or delete your account data. In this build, clearing browser storage for this site accomplishes the same thing.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'December 2026',
    intro:
      'Reware Vastra is presented here as a demonstration build of a luxury ethnic wear rental and resale marketplace. These terms clarify what is and is not real.',
    sections: [
      {
        heading: 'Demonstration status',
        body:
          'All products, prices, owners, transactions, testimonials, condition scores and passport records on this site are illustrative sample data. No real inventory exists, no payments are processed and no garment is reserved.',
      },
      {
        heading: 'Simulated capabilities',
        body:
          'NFC scanning, AI authentication, AI condition assessment and payment processing are simulated interfaces. They do not perform real verification, hardware reads or financial transactions. The interface labels these clearly.',
      },
      {
        heading: 'No market claims',
        body:
          'No market-size, growth or revenue statistics are asserted. Any commercial discussions will be supported by sourced, dated research shared directly with the counterparty.',
      },
      {
        heading: 'Intellectual property',
        body:
          'The Reware Vastra name, visual system and editorial content in this build are presented for demonstration purposes. Sample imagery is generated for this project and does not depict real product inventory.',
      },
      {
        heading: 'Contact',
        body:
          'Questions about these terms can be sent to studio@rewarevastra.in. Responses are handled by the founding team during the Bengaluru pilot.',
      },
    ],
  },
}

const order = ['rental', 'returns', 'privacy', 'terms']

export default function Policy() {
  const { slug } = useParams()
  const doc = policies[slug ?? 'rental']

  if (!doc) {
    return (
      <div className="wrap max-w-xl py-28 text-center">
        <p className="eyebrow">Policies</p>
        <h1 className="mt-3 font-display text-4xl text-charcoal">Policy not found.</h1>
        <Link to="/policies/rental" className="btn btn-primary mt-7">
          Rental policy
        </Link>
      </div>
    )
  }

  return (
    <div className="wrap grid gap-12 py-14 lg:grid-cols-[220px_1fr] lg:py-20">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">Policies</p>
        <nav className="mt-4 space-y-1">
          {order.map((s) => (
            <Link
              key={s}
              to={`/policies/${s}`}
              className={`block border-l py-2 pl-3 text-[0.78rem] transition ${
                s === slug ? 'border-wine text-wine' : 'border-charcoal/10 text-muted hover:border-gold hover:text-charcoal'
              }`}
            >
              {policies[s].title}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.14em] text-wine">
          <ArrowLeft size={11} /> Contact support
        </Link>
      </aside>

      <article className="max-w-3xl">
        <p className="eyebrow">Updated {doc.updated}</p>
        <h1 className="mt-3 font-display text-[2.4rem] leading-tight text-charcoal sm:text-[3rem]">{doc.title}</h1>
        <p className="mt-4 text-[0.94rem] leading-relaxed text-muted">{doc.intro}</p>
        <DemoNote className="mt-5">
          Demonstration document. These terms describe an intended operating model and are not legal advice.
        </DemoNote>

        <div className="mt-10 space-y-8">
          {doc.sections.map((s, i) => (
            <section key={s.heading} className="border-t border-charcoal/10 pt-6">
              <p className="text-[0.6rem] uppercase tracking-[0.18em] text-gold">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 font-display text-xl text-charcoal">{s.heading}</h2>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-charcoal/80">{s.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 pt-6">
          <p className="text-[0.74rem] text-muted">Questions? The studio replies within one business day.</p>
          <Link to="/contact" className="btn btn-outline !py-2.5">
            Contact us <ArrowRight size={12} />
          </Link>
        </div>
      </article>
    </div>
  )
}
