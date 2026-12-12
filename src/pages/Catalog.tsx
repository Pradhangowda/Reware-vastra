import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, RotateCcw, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import {
  categories,
  colours,
  designers,
  inr,
  occasions,
  products,
  sizes,
  type Category,
  type ListingMode,
} from '../data/catalog'
import ProductCard from '../components/ProductCard'
import { DemoNote } from '../components/ui'

interface FilterState {
  q: string
  cats: string[]
  maxPrice: number
  sizes: string[]
  colours: string[]
  designers: string[]
  occasions: string[]
  availableOnly: boolean
  sort: string
}

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'condition', label: 'Best condition' },
  { value: 'new', label: 'Newest' },
]

export default function Catalog({ mode }: { mode: 'rent' | 'buy' }) {
  const [params, setParams] = useSearchParams()
  const isRent = mode === 'rent'
  const listingMode: ListingMode = isRent ? 'rent' : 'resale'
  const priceCap = isRent ? 12000 : 60000

  const [filters, setFilters] = useState<FilterState>(() => ({
    q: params.get('q') ?? '',
    cats: params.get('category') ? [params.get('category') as string] : [],
    maxPrice: priceCap,
    sizes: [],
    colours: [],
    designers: [],
    occasions: [],
    availableOnly: false,
    sort: 'featured',
  }))
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const nextQ = params.get('q') ?? ''
    const nextCat = params.get('category') ? [params.get('category') as string] : []
    setFilters((f) => ({ ...f, q: nextQ, cats: nextCat }))
  }, [params])

  const priceOf = (p: (typeof products)[number]) => (isRent ? p.rentalPrice : (p.resalePrice ?? 0))

  const toggle = (key: 'cats' | 'sizes' | 'colours' | 'designers' | 'occasions', value: string) => {
    setFilters((f) => {
      const list = f[key]
      return { ...f, [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] }
    })
  }

  const reset = () => {
    setFilters({
      q: '',
      cats: [],
      maxPrice: priceCap,
      sizes: [],
      colours: [],
      designers: [],
      occasions: [],
      availableOnly: false,
      sort: 'featured',
    })
    setParams({})
  }

  const activeCount =
    filters.cats.length +
    filters.sizes.length +
    filters.colours.length +
    filters.designers.length +
    filters.occasions.length +
    (filters.availableOnly ? 1 : 0) +
    (filters.maxPrice < priceCap ? 1 : 0) +
    (filters.q ? 1 : 0)

  const results = useMemo(() => {
    const list = products.filter((p) => {
      if (!p.modes.includes(listingMode)) return false
      if (filters.cats.length && !filters.cats.includes(p.category)) return false
      if (priceOf(p) > filters.maxPrice) return false
      if (filters.sizes.length && !filters.sizes.some((s) => p.sizes.includes(s))) return false
      if (filters.colours.length && !filters.colours.includes(p.color)) return false
      if (filters.designers.length && !filters.designers.includes(p.designer)) return false
      if (filters.occasions.length && !filters.occasions.includes(p.occasion)) return false
      if (filters.availableOnly && !p.available) return false
      if (filters.q) {
        const haystack = `${p.name} ${p.designer} ${p.category} ${p.occasion} ${p.color}`.toLowerCase()
        if (!haystack.includes(filters.q.toLowerCase())) return false
      }
      return true
    })

    switch (filters.sort) {
      case 'price-asc':
        return list.sort((a, b) => priceOf(a) - priceOf(b))
      case 'price-desc':
        return list.sort((a, b) => priceOf(b) - priceOf(a))
      case 'condition':
        return list.sort((a, b) => b.condition - a.condition)
      case 'new':
        return list.sort((a, b) => b.id.localeCompare(a.id))
      default:
        return list.sort((a, b) => b.popularity - a.popularity)
    }
  }, [filters, listingMode])

  const panel = (
    <div className="space-y-7">
      <div>
        <p className="label">Search</p>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={filters.q}
            onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
            placeholder="Name, designer, occasion…"
            className="field !pl-9"
          />
        </div>
      </div>

      <div>
        <p className="label">Category</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => toggle('cats', c.name)}
              className={`chip !text-[0.62rem] ${filters.cats.includes(c.name) ? 'chip-active' : ''}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className="label !mb-0">Max {isRent ? 'rental' : 'resale'} price</p>
          <span className="text-[0.72rem] text-wine">{inr(filters.maxPrice)}</span>
        </div>
        <input
          type="range"
          min={isRent ? 1500 : 9000}
          max={priceCap}
          step={isRent ? 250 : 1000}
          value={filters.maxPrice}
          onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
          className="mt-3 w-full"
        />
        <div className="mt-1 flex justify-between text-[0.6rem] text-muted">
          <span>{isRent ? '₹1,500' : '₹9,000'}</span>
          <span>{inr(priceCap)}</span>
        </div>
      </div>

      <div>
        <p className="label">Size</p>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => toggle('sizes', s)}
              className={`flex h-8 min-w-9 items-center justify-center border px-2 text-[0.66rem] uppercase tracking-wider transition ${
                filters.sizes.includes(s)
                  ? 'border-wine bg-wine text-ivory'
                  : 'border-charcoal/15 text-charcoal hover:border-gold'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label">Colour</p>
        <div className="flex flex-wrap gap-1.5">
          {colours.map((c) => (
            <button
              key={c}
              onClick={() => toggle('colours', c)}
              className={`chip !text-[0.62rem] ${filters.colours.includes(c) ? 'chip-active' : ''}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label">Designer</p>
        <div className="space-y-2">
          {designers.map((d) => (
            <label key={d} className="flex cursor-pointer items-center gap-2.5 text-[0.8rem] text-charcoal/80">
              <input
                type="checkbox"
                checked={filters.designers.includes(d)}
                onChange={() => toggle('designers', d)}
                className="h-3.5 w-3.5 accent-[#4a1220]"
              />
              {d}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="label">Occasion</p>
        <div className="flex flex-wrap gap-1.5">
          {occasions.map((o) => (
            <button
              key={o}
              onClick={() => toggle('occasions', o)}
              className={`chip !text-[0.62rem] ${filters.occasions.includes(o) ? 'chip-active' : ''}`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label">Availability</p>
        <label className="flex cursor-pointer items-center justify-between rounded-sm border border-charcoal/10 bg-ivory px-3 py-2.5">
          <span className="text-[0.78rem] text-charcoal/80">Available now only</span>
          <button
            type="button"
            role="switch"
            aria-checked={filters.availableOnly}
            onClick={() => setFilters((f) => ({ ...f, availableOnly: !f.availableOnly }))}
            className={`relative h-5 w-9 rounded-full transition-colors ${
              filters.availableOnly ? 'bg-wine' : 'bg-beige'
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-ivory transition-transform ${
                filters.availableOnly ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </button>
        </label>
      </div>

      <button onClick={reset} className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-wine">
        <RotateCcw size={12} /> Reset all filters
      </button>
    </div>
  )

  return (
    <div>
      {/* Page header */}
      <section className="border-b border-charcoal/10 bg-ivory-deep/50">
        <div className="wrap py-12 lg:py-16">
          <nav className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
            <Link to="/" className="transition hover:text-wine">
              Home
            </Link>
            <ChevronRight size={11} />
            <span className="text-wine">{isRent ? 'Rent an Outfit' : 'Buy Pre-loved'}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <h1 className="font-display text-[2.4rem] leading-tight text-charcoal sm:text-[3.2rem]">
                {isRent ? (
                  <>
                    The rental <span className="italic text-wine">collection</span>
                  </>
                ) : (
                  <>
                    Pre-loved, <span className="italic text-wine">verified</span>
                  </>
                )}
              </h1>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                {isRent
                  ? 'Designer bridal and festive wear, condition-graded and ready for your next occasion. Rentals include professional cleaning.'
                  : 'Second-life couture from verified owners. Inspected, cleaned and priced against original retail — with condition and authenticity on record.'}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <p className="font-display text-3xl text-wine">{results.length}</p>
                <p className="text-[0.6rem] uppercase tracking-[0.16em] text-muted">Pieces available</p>
              </div>
              <div className="hidden h-10 w-px bg-charcoal/10 sm:block" />
              <div className="hidden sm:block">
                <p className="font-display text-3xl text-wine">1</p>
                <p className="text-[0.6rem] uppercase tracking-[0.16em] text-muted">City · Bengaluru</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-10 py-10 lg:grid-cols-[250px_1fr] lg:gap-12 lg:py-14">
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <div className="mb-6 flex items-center justify-between border-b border-charcoal/10 pb-3">
              <h2 className="text-[0.68rem] uppercase tracking-[0.2em] text-charcoal">Filters</h2>
              {activeCount > 0 && (
                <span className="rounded-full bg-wine px-2 py-0.5 text-[0.6rem] text-ivory">{activeCount}</span>
              )}
            </div>
            {panel}
          </div>
        </aside>

        {/* Main */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/10 pb-4">
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="btn btn-outline !px-4 !py-2.5 !text-[0.6rem] lg:hidden"
            >
              <SlidersHorizontal size={13} /> Filters {activeCount > 0 && `(${activeCount})`}
            </button>
            <p className="hidden text-[0.72rem] text-muted sm:block">
              Showing <span className="text-charcoal">{results.length}</span> of {products.filter((p) => p.modes.includes(listingMode)).length}{' '}
              sample pieces
            </p>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-[0.62rem] uppercase tracking-[0.14em] text-muted sm:inline">Sort</span>
              <select
                value={filters.sort}
                onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
                className="field !w-auto !py-2 !text-[0.75rem]"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {mobileOpen && (
            <div className="mt-4 border border-charcoal/10 bg-ivory p-5 lg:hidden">
              {panel}
              <button onClick={() => setMobileOpen(false)} className="btn btn-primary mt-6 w-full">
                Show {results.length} results
              </button>
            </div>
          )}

          {activeCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {filters.q && (
                <button
                  onClick={() => setFilters((f) => ({ ...f, q: '' }))}
                  className="flex items-center gap-1.5 border border-charcoal/15 px-2.5 py-1 text-[0.65rem] text-charcoal"
                >
                  “{filters.q}” <X size={11} />
                </button>
              )}
              {[...filters.cats, ...filters.sizes, ...filters.colours, ...filters.designers, ...filters.occasions].map(
                (v) => (
                  <button
                    key={v}
                    onClick={() =>
                      setFilters((f) => ({
                        ...f,
                        cats: f.cats.filter((x) => x !== v),
                        sizes: f.sizes.filter((x) => x !== v),
                        colours: f.colours.filter((x) => x !== v),
                        designers: f.designers.filter((x) => x !== v),
                        occasions: f.occasions.filter((x) => x !== v),
                      }))
                    }
                    className="flex items-center gap-1.5 border border-charcoal/15 px-2.5 py-1 text-[0.65rem] text-charcoal"
                  >
                    {v} <X size={11} />
                  </button>
                ),
              )}
              <button onClick={reset} className="text-[0.65rem] uppercase tracking-[0.12em] text-wine underline-offset-4 hover:underline">
                Clear
              </button>
            </div>
          )}

          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-charcoal/20 px-6 py-24 text-center">
              <span className="font-display text-3xl text-wine">Nothing matches — yet.</span>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                Our sample inventory is limited to twelve pieces. Adjust your filters, or list your own outfit to
                widen the edit.
              </p>
              <div className="mt-6 flex gap-3">
                <button onClick={reset} className="btn btn-outline">
                  Clear filters
                </button>
                <Link to="/list" className="btn btn-primary">
                  List an outfit
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3">
              {results.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-col items-start gap-4 border-t border-charcoal/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <DemoNote>
              Sample inventory for demonstration. Prices, availability and condition values are illustrative.
            </DemoNote>
            <p className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-muted">
              <Sparkles size={12} className="text-gold" /> Condition graded on a 10-point scale
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
