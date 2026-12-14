import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { articles } from '../data/content'
import { Reveal } from '../components/ui'

const cats = ['All', ...new Set(articles.map((a) => a.category))]

export default function Insights() {
  const [cat, setCat] = useState('All')
  const shown = useMemo(() => (cat === 'All' ? articles : articles.filter((a) => a.category === cat)), [cat])
  const featured = shown[0]
  const rest = shown.slice(1)

  return (
    <div>
      <section className="border-b border-charcoal/10 bg-ivory-deep/50">
        <div className="wrap py-12 lg:py-16">
          <p className="eyebrow">Rewear Vastra Insights</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.5rem] leading-[1.06] text-charcoal sm:text-[3.3rem]">
                Notes on circular <span className="italic text-wine">luxury.</span>
              </h1>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                Editorial on the circular economy, sustainable Indian wedding fashion, marketplace economics and AI in
                authentication — written by the Rewear Vastra team.
              </p>
            </div>
            <p className="text-[0.62rem] uppercase tracking-[0.16em] text-muted">Updated · December 2026</p>
          </div>
          <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`chip shrink-0 ${cat === c ? 'chip-active' : ''}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {featured && (
        <section className="wrap pt-12 lg:pt-16">
          <Reveal>
            <Link to={`/insights/${featured.slug}`} className="group grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="img-zoom aspect-[4/3] w-full object-cover"
                />
              </div>
              <div>
                <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">{featured.category} · Featured</p>
                <h2 className="mt-4 font-display text-[2.1rem] leading-[1.12] text-charcoal transition-colors group-hover:text-wine sm:text-[2.6rem]">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-lg text-[0.9rem] leading-relaxed text-muted">{featured.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                  <span>{featured.date}</span>
                  <span className="h-3 w-px bg-charcoal/20" />
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} /> {featured.readTime}
                  </span>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.16em] text-wine">
                  Read the piece <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      <section className="wrap py-14 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 60}>
              <Link to={`/insights/${a.slug}`} className="group block">
                <div className="overflow-hidden">
                  <img src={a.image} alt={a.title} loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
                </div>
                <p className="mt-4 text-[0.58rem] uppercase tracking-[0.18em] text-gold">{a.category}</p>
                <h3 className="mt-1.5 font-display text-[1.35rem] leading-snug text-charcoal transition-colors group-hover:text-wine">
                  {a.title}
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{a.excerpt}</p>
                <p className="mt-3 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                  {a.date} <span className="h-2.5 w-px bg-charcoal/20" /> {a.readTime}
                  <ArrowUpRight size={12} className="ml-auto text-wine transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-charcoal/10 bg-wine py-14 text-ivory">
        <div className="wrap flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-gold-light">Follow the build</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl">Rewear Vastra on LinkedIn</h2>
            <p className="mt-2 max-w-lg text-[0.84rem] text-ivory/60">
              Founder notes, verification design decisions and Bengaluru pilot updates.
            </p>
          </div>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-light"
          >
            Follow Rewear Vastra <ArrowUpRight size={13} />
          </a>
        </div>
      </section>
    </div>
  )
}
