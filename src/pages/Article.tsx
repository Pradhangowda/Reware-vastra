import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { articles } from '../data/content'

export default function Article() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return (
      <div className="wrap max-w-xl py-28 text-center">
        <p className="eyebrow">Insights</p>
        <h1 className="mt-3 font-display text-4xl text-charcoal">Article not found.</h1>
        <p className="mt-3 text-sm text-muted">This piece may have been moved or renamed.</p>
        <Link to="/insights" className="btn btn-primary mt-7">
          All articles
        </Link>
      </div>
    )
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <div>
      <div className="wrap pt-8">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.14em] text-muted transition hover:text-wine"
        >
          <ArrowLeft size={12} /> Rewear Vastra Insights
        </Link>
      </div>

      <article className="wrap max-w-3xl py-10 lg:py-14">
        <p className="text-[0.62rem] uppercase tracking-[0.2em] text-gold">{article.category}</p>
        <h1 className="mt-4 font-display text-[2.4rem] leading-[1.08] text-charcoal sm:text-[3.2rem]">
          {article.title}
        </h1>
        <p className="mt-4 text-[1rem] leading-relaxed text-muted">{article.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-charcoal/10 py-4 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
          <span>Rewear Vastra Editorial</span>
          <span className="h-3 w-px bg-charcoal/20" />
          <span>{article.date}</span>
          <span className="h-3 w-px bg-charcoal/20" />
          <span className="flex items-center gap-1.5">
            <Clock size={11} /> {article.readTime}
          </span>
        </div>

        <img src={article.image} alt={article.title} className="mt-8 aspect-[16/9] w-full object-cover" />

        <div className="mt-10 space-y-6 text-[0.98rem] leading-[1.85] text-charcoal/85">
          {article.body.map((p, i) => (
            <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-5xl first-letter:leading-[0.9] first-letter:text-wine' : ''}>
              {p}
            </p>
          ))}
        </div>

        <div className="mt-10 border-l-2 border-gold pl-5">
          <p className="font-display text-xl italic leading-relaxed text-wine">
            Circularity is not a marketing position. It is an operating model — and it only works when the record is as
            trustworthy as the garment.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 pt-6">
          <p className="text-[0.72rem] text-muted">
            Written by the Rewear Vastra editorial team · Bengaluru. Figures referenced in Rewear Vastra editorial are illustrative
            and not research findings.
          </p>
          <Link to="/rent" className="btn btn-outline !py-2.5">
            Browse the collection
          </Link>
        </div>
      </article>

      <section className="border-t border-charcoal/10 bg-ivory-deep/40 py-16">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl text-charcoal sm:text-3xl">Keep reading</h2>
            <Link to="/insights" className="flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.14em] text-wine">
              All articles <ArrowRight size={12} />
            </Link>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((a) => (
              <Link key={a.slug} to={`/insights/${a.slug}`} className="group">
                <img src={a.image} alt={a.title} loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
                <p className="mt-3 text-[0.56rem] uppercase tracking-[0.18em] text-gold">{a.category}</p>
                <h3 className="mt-1 font-display text-lg leading-snug text-charcoal transition-colors group-hover:text-wine">
                  {a.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
