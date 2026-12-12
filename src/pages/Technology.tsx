import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Cpu,
  Nfc,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Tag,
  Wind,
  Wallet,
} from 'lucide-react'
import { passports } from '../data/content'
import { inr } from '../data/catalog'
import { DemoNote, Reveal, SectionHeading } from '../components/ui'

const pillars = [
  {
    icon: ShieldCheck,
    title: 'AI Authentication',
    body: 'AI-assisted garment inspection and authenticity verification, with supporting records stored against the garment ID. Documentation, label and hardware checks sit alongside photographic review.',
    points: ['Invoice and provenance review', 'Label, hardware and construction checks', 'Verification record attached to passport'],
  },
  {
    icon: Nfc,
    title: 'NFC Digital Passport',
    body: 'Each approved garment receives a unique identification number and an NFC tag. Scanning opens its registered identity, ownership and full rental history.',
    points: ['Unique garment ID', 'Owner and registration date', 'Rental, cleaning and condition timeline'],
  },
  {
    icon: Cpu,
    title: 'AI Condition Score',
    body: 'Uploaded photographs are used to flag staining, colour fade, embroidery distortion and visible damage before a garment re-enters circulation.',
    points: ['Fabric and colour assessment', 'Stain and damage flags', 'Suggested score out of 10'],
  },
]

export default function Technology() {
  const location = useLocation()
  const [active, setActive] = useState(0)
  const [scan, setScan] = useState<'idle' | 'scanning' | 'done'>('idle')

  useEffect(() => {
    const hash = location.hash.replace('#', '')
    const idx = passports.findIndex((p) => p.id === hash)
    if (idx >= 0) {
      setActive(idx)
      setScan('done')
      window.setTimeout(() => {
        document.getElementById('passport-demo')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 120)
    }
  }, [location.hash])

  const passport = passports[active]

  const startScan = () => {
    setScan('scanning')
    window.setTimeout(() => setScan('done'), 2000)
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-wine-deep py-20 text-ivory lg:py-28">
        <img src="/images/technology.png" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-wine-deep via-wine-deep/90 to-wine-deep/45" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-gold-light">Our Technology</p>
            <h1 className="mt-4 font-display text-[2.6rem] leading-[1.06] sm:text-[3.4rem] lg:text-[3.9rem]">
              Every outfit has a story.
              <br />
              <span className="italic text-gold-light">Now you can verify it.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[0.94rem] leading-relaxed text-ivory/70">
              Reware Vastra pairs every approved garment with a digital passport — a persistent record of identity, condition,
              care and custody. It is the difference between renting from a stranger and renting from a documented
              archive.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={startScan} className="btn btn-light">
                <ScanLine size={14} /> Simulate an NFC scan
              </button>
              <Link to="/technology/condition" className="btn btn-ghost-light">
                Run a condition assessment
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-[0.64rem] uppercase tracking-[0.16em] text-ivory/50">
              <span className="flex items-center gap-2">
                <BadgeCheck size={14} className="text-gold" /> Documentation on file
              </span>
              <span className="flex items-center gap-2">
                <Tag size={14} className="text-gold" /> Unique garment ID
              </span>
              <span className="flex items-center gap-2">
                <Wind size={14} className="text-gold" /> Care history
              </span>
            </div>
          </div>

          {/* Phones visual */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative rotate-[-3deg] border border-ivory/20 bg-ivory/[0.06] p-4 backdrop-blur">
              <div className="flex items-center justify-between border-b border-ivory/10 pb-3">
                <span className="text-[0.58rem] uppercase tracking-[0.2em] text-gold-light">Garment Passport</span>
                <Nfc size={14} className="text-gold" />
              </div>
              <img src={passport.image} alt={passport.name} className="mt-3 aspect-[4/5] w-full object-cover" />
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-[0.55rem] uppercase tracking-[0.16em] text-ivory/40">{passport.designer}</p>
                  <p className="font-display text-lg">{passport.name}</p>
                </div>
                <span className="border border-gold/40 px-2 py-1 text-[0.52rem] uppercase tracking-[0.14em] text-gold-light">
                  Verified
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-ivory/10 pt-3 text-center">
                {[
                  ['ID', passport.id.split('-').slice(-1)[0]],
                  ['Cycles', String(passport.cycles)],
                  ['Score', passport.conditionReports[0].score.toFixed(1)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[0.5rem] uppercase tracking-[0.14em] text-ivory/35">{k}</p>
                    <p className="font-display text-sm text-ivory">{v}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden w-40 border border-gold/30 bg-wine p-3 sm:block">
              <p className="text-[0.5rem] uppercase tracking-[0.16em] text-gold-light">Rental earnings</p>
              <p className="font-display text-xl text-ivory">{inr(passport.earnings)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="wrap py-20 lg:py-24">
        <div className="grid gap-4 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="h-full border border-charcoal/10 bg-ivory p-7">
                <p.icon size={24} strokeWidth={1.3} className="text-wine" />
                <h2 className="mt-5 text-[0.72rem] uppercase tracking-[0.2em] text-charcoal">{p.title}</h2>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">{p.body}</p>
                <ul className="mt-5 space-y-2 border-t border-charcoal/10 pt-4">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-[0.76rem] text-charcoal/75">
                      <span className="h-1 w-1 rounded-full bg-gold" /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Passport demo */}
      <section id="passport-demo" className="border-y border-charcoal/10 bg-ivory-deep/50 py-20 lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Digital Passport"
              title={
                <>
                  Scan the tag. Read the <span className="italic text-wine">record.</span>
                </>
              }
              intro="Choose a sample garment and simulate a scan. The passport below uses fixed demonstration data."
            />
            <div className="flex gap-2">
              {passports.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActive(i)
                    setScan('done')
                  }}
                  className={`chip ${active === i ? 'chip-active' : ''}`}
                >
                  {p.id}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Scan panel */}
            <div className="relative overflow-hidden border border-charcoal/10 bg-ivory">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={passport.image} alt={passport.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-wine-deep/10" />
                {scan === 'scanning' && (
                  <>
                    <div className="absolute inset-0 bg-wine-deep/45 backdrop-blur-[1px]" />
                    <div className="scan-line absolute inset-x-0 h-[2px] bg-gold/90 shadow-[0_0_24px_6px_rgba(194,160,91,0.5)]" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-ivory">
                      <Nfc size={30} className="animate-pulse text-gold" />
                      <p className="text-[0.62rem] uppercase tracking-[0.24em]">Reading tag…</p>
                    </div>
                  </>
                )}
                {scan === 'idle' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-wine-deep/45">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 text-gold pulse-gold">
                      <Nfc size={26} />
                    </span>
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-ivory/80">NFC tag ready</p>
                  </div>
                )}
              </div>
              <div className="p-5">
                <p className="text-[0.6rem] uppercase tracking-[0.16em] text-muted">{passport.id}</p>
                <p className="mt-1 font-display text-xl text-charcoal">{passport.name}</p>
                <p className="text-[0.72rem] text-muted">{passport.designer}</p>
                <button onClick={startScan} className="btn btn-primary mt-4 w-full" disabled={scan === 'scanning'}>
                  <ScanLine size={14} /> {scan === 'scanning' ? 'Scanning…' : scan === 'done' ? 'Re-scan tag' : 'Simulate NFC scan'}
                </button>
                <DemoNote className="mt-3">
                  Simulation only. No NFC hardware is read and no network request is made. Live scanning requires the
                  physical tag and a connected backend.
                </DemoNote>
              </div>
            </div>

            {/* Passport record */}
            <div className="border border-charcoal/10 bg-ivory">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={18} className="text-gold" />
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-muted">Reware Vastra Garment Passport</p>
                    <p className="font-display text-lg text-charcoal">{passport.id}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 border border-gold/50 bg-gold/10 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.12em] text-wine">
                  <BadgeCheck size={12} /> {passport.authStatus}
                </span>
              </div>

              <div className="grid gap-x-6 gap-y-4 px-6 py-5 sm:grid-cols-2">
                {[
                  ['Garment', passport.name],
                  ['Designer / brand', passport.designer],
                  ['Original retail', inr(passport.originalPrice)],
                  ['Verification method', passport.method],
                  ['First registered', passport.registered],
                  ['Registered owner', passport.owner],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[0.58rem] uppercase tracking-[0.16em] text-muted">{k}</p>
                    <p className="mt-0.5 text-[0.84rem] leading-snug text-charcoal">{v}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 divide-x divide-charcoal/10 border-y border-charcoal/10">
                {[
                  { icon: CalendarDays, label: 'Rental cycles', value: String(passport.cycles) },
                  { icon: Wind, label: 'Cleaning records', value: String(passport.cleaning.length) },
                  { icon: Wallet, label: 'Earnings generated', value: inr(passport.earnings) },
                ].map((s) => (
                  <div key={s.label} className="px-5 py-4">
                    <s.icon size={14} className="text-gold" />
                    <p className="mt-2 font-display text-lg text-wine">{s.value}</p>
                    <p className="text-[0.55rem] uppercase tracking-[0.14em] text-muted">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 px-6 py-5 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal">
                    <Sparkles size={12} className="text-gold" /> Condition history
                  </p>
                  <ul className="mt-3 space-y-3 border-l border-charcoal/10 pl-4">
                    {passport.conditionReports.map((r) => (
                      <li key={r.date} className="relative">
                        <span className="absolute -left-[21px] top-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
                        <p className="text-[0.62rem] uppercase tracking-[0.1em] text-muted">{r.date}</p>
                        <p className="text-[0.78rem] text-charcoal">
                          {r.score.toFixed(1)} / 10 — <span className="text-muted">{r.note}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal">
                    <Nfc size={12} className="text-gold" /> Rental history
                  </p>
                  <ul className="mt-3 space-y-3 border-l border-charcoal/10 pl-4">
                    {passport.rentals.map((r) => (
                      <li key={r.date + r.event} className="relative">
                        <span className="absolute -left-[21px] top-1.5 h-1.5 w-1.5 rounded-full bg-wine/60" />
                        <p className="text-[0.62rem] uppercase tracking-[0.1em] text-muted">{r.date}</p>
                        <p className="text-[0.78rem] leading-snug text-charcoal">{r.event}</p>
                        <p className="text-[0.68rem] text-muted">{r.city}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-charcoal/10 px-6 py-5">
                <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal">
                  <Wind size={12} className="text-gold" /> Cleaning history
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {passport.cleaning.map((c) => (
                    <div key={c.date + c.type} className="border border-charcoal/10 bg-ivory-deep/40 p-3">
                      <p className="text-[0.6rem] uppercase tracking-[0.1em] text-muted">{c.date}</p>
                      <p className="mt-0.5 text-[0.75rem] leading-snug text-charcoal">{c.type}</p>
                      <p className="text-[0.65rem] text-muted">{c.partner}</p>
                    </div>
                  ))}
                </div>
              </div>

              <DemoNote className="border-t border-charcoal/10 px-6 py-4">
                Demonstration passport. Identities, transactions and scores are illustrative sample data. Reware Vastra does
                not perform live NFC scanning or brand authentication in this build.
              </DemoNote>
            </div>
          </div>
        </div>
      </section>

      {/* How verification works */}
      <section className="wrap py-20 lg:py-24">
        <SectionHeading
          align="center"
          eyebrow="The Verification Chain"
          title={
            <>
              Four checks before a garment is <span className="italic text-wine">trusted.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['01', 'Documentation', 'Invoice, certificate or atelier confirmation reviewed and stored against the garment.'],
            ['02', 'Physical intake', 'Fabric, embroidery, hardware and construction inspected at our Bengaluru facility.'],
            ['03', 'Photo assessment', 'Automated flags for staining, fading and visible damage — indicative, not final.'],
            ['04', 'Passport issue', 'A unique garment ID and NFC tag are issued; condition baseline is recorded.'],
          ].map(([n, t, b], i) => (
            <Reveal key={n} delay={i * 70}>
              <div className="border-t border-charcoal/15 pt-5">
                <p className="font-display text-3xl text-gold/70">{n}</p>
                <h3 className="mt-2 text-[0.7rem] uppercase tracking-[0.18em] text-charcoal">{t}</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-charcoal/10 bg-ivory-deep/50 py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl text-charcoal sm:text-3xl">
              Curious what a condition report looks like?
            </h2>
            <p className="mt-2 max-w-lg text-[0.85rem] text-muted">
              Upload a photograph in the interactive inspection dashboard, or list an outfit to start the owner flow.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/technology/condition" className="btn btn-primary">
              Inspection dashboard <ArrowRight size={13} />
            </Link>
            <Link to="/list" className="btn btn-outline">
              List an outfit
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
