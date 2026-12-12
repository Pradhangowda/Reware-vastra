import { Link } from 'react-router-dom'
import { Heart, Sparkles } from 'lucide-react'
import { conditionLabel, inr, type Product } from '../data/catalog'
import { useStore } from '../store/StoreContext'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { toggleWishlist, isWishlisted } = useStore()
  const saved = isWishlisted(product.id)
  const rentable = product.modes.includes('rent')
  const buyable = product.modes.includes('resale')
  const badge = rentable && buyable ? 'Rent or Buy' : rentable ? 'For Rent' : 'For Sale'

  return (
    <article
      className="group relative flex flex-col"
      style={{ animation: `rw-fade-up 0.6s cubic-bezier(.2,.6,.2,1) ${Math.min(index, 8) * 60}ms both` }}
    >
      <div className="relative overflow-hidden bg-ivory-deep">
        <Link to={`/product/${product.id}`} aria-label={product.name} className="block">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <img
              src={product.image}
              alt={`${product.name} by ${product.designer}`}
              loading="lazy"
              className={`img-zoom h-full w-full object-cover ${product.available ? '' : 'opacity-70'}`}
            />
          </div>
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="bg-ivory/92 px-2.5 py-1 text-[0.57rem] uppercase tracking-[0.16em] text-wine backdrop-blur">
            {badge}
          </span>
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-ivory/92 text-wine shadow-sm backdrop-blur transition hover:bg-wine hover:text-ivory"
          >
            <Heart size={14} className={saved ? 'fill-current' : ''} />
          </button>
        </div>

        {!product.available && (
          <div className="pointer-events-none absolute bottom-3 left-3 bg-wine-deep/85 px-2.5 py-1 text-[0.57rem] uppercase tracking-[0.16em] text-ivory">
            Reserved · Waitlist
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ivory/96 px-3 py-3 backdrop-blur transition-transform duration-500 group-hover:translate-y-0">
          <div className="flex gap-2">
            {rentable && (
              <Link to={`/product/${product.id}?mode=rent`} className="btn btn-primary flex-1 !px-2 !py-2 !text-[0.55rem]">
                Rent Now
              </Link>
            )}
            {buyable && (
              <Link to={`/product/${product.id}?mode=buy`} className="btn btn-outline flex-1 !px-2 !py-2 !text-[0.55rem]">
                Buy Now
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted">{product.designer}</p>
        <h3 className="mt-1 font-display text-[1.15rem] leading-snug text-charcoal">
          <Link to={`/product/${product.id}`} className="transition-colors hover:text-wine">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.68rem] text-muted">
          <span className="flex items-center gap-1 text-wine">
            <Sparkles size={11} className="text-gold" />
            {product.condition.toFixed(1)} · {conditionLabel(product.condition)}
          </span>
          <span className="text-beige">|</span>
          <span>{product.sizes.slice(0, 3).join(', ')}</span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          {rentable && (
            <span className="text-[0.88rem] font-medium text-wine">
              {inr(product.rentalPrice)}
              <span className="ml-1 text-[0.6rem] font-normal uppercase tracking-[0.1em] text-muted">rent</span>
            </span>
          )}
          {buyable && (
            <span className="text-[0.88rem] text-charcoal">
              {inr(product.resalePrice ?? 0)}
              <span className="ml-1 text-[0.6rem] uppercase tracking-[0.1em] text-muted">buy</span>
            </span>
          )}
          <span className="text-[0.7rem] text-muted/80 line-through">{inr(product.originalPrice)}</span>
        </div>
      </div>
    </article>
  )
}
