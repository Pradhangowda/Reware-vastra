import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react'
import { inr } from '../data/catalog'
import { useStore } from '../store/StoreContext'

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, getProduct } = useStore()
  const navigate = useNavigate()
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0)

  useEffect(() => {
    if (!cartOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [cartOpen, setCartOpen])

  return (
    <div className={`fixed inset-0 z-[80] ${cartOpen ? '' : 'pointer-events-none'}`} aria-hidden={!cartOpen}>
      <div
        className={`absolute inset-0 bg-wine-deep/50 backdrop-blur-sm transition-opacity duration-300 ${
          cartOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={() => setCartOpen(false)}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-out ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="Shopping bag"
      >
        <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={17} className="text-gold" />
            <h3 className="font-display text-xl text-charcoal">Your Bag</h3>
            <span className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">({cart.length})</span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-muted transition hover:bg-charcoal/5 hover:text-wine"
          >
            <X size={19} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-gold">
              <ShoppingBag size={24} strokeWidth={1.4} />
            </div>
            <p className="font-display text-xl text-charcoal">Your bag is quiet for now.</p>
            <p className="text-sm leading-relaxed text-muted">
              Reserve a piece for an upcoming occasion, or take a pre-loved outfit home permanently.
            </p>
            <div className="mt-2 flex gap-2">
              <Link to="/rent" onClick={() => setCartOpen(false)} className="btn btn-primary !px-5 !py-2.5 !text-[0.6rem]">
                Rent
              </Link>
              <Link to="/buy" onClick={() => setCartOpen(false)} className="btn btn-outline !px-5 !py-2.5 !text-[0.6rem]">
                Buy
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <ul className="space-y-5">
                {cart.map((item) => {
                  const product = getProduct(item.productId)
                  if (!product) return null
                  return (
                    <li key={item.key} className="flex gap-4">
                      <Link to={`/product/${product.id}`} onClick={() => setCartOpen(false)} className="shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-28 w-[5.25rem] object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[0.58rem] uppercase tracking-[0.16em] text-muted">{product.designer}</p>
                            <p className="font-display text-[1.02rem] leading-snug text-charcoal">{product.name}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Remove item"
                            className="p-1 text-muted transition hover:text-wine"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="mt-1 text-[0.68rem] text-muted">
                          {item.mode === 'rent' ? 'Rental' : 'Purchase'} · Size {item.size}
                        </p>
                        {item.mode === 'rent' && item.startDate && (
                          <p className="text-[0.68rem] text-muted">
                            {new Date(item.startDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} –{' '}
                            {new Date(item.endDate).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                        )}
                        <p className="mt-auto pt-2 text-sm font-medium text-wine">{inr(item.price)}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-6 border-t border-charcoal/10 pt-4 text-[0.7rem] leading-relaxed text-muted">
                Demo bag — items are stored in this browser only. No payment will be taken and no reservation is
                confirmed with an owner.
              </p>
            </div>
            <div className="border-t border-charcoal/10 bg-ivory-deep/50 px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="uppercase tracking-[0.14em] text-muted">Subtotal</span>
                <span className="font-display text-2xl text-wine">{inr(subtotal)}</span>
              </div>
              <p className="mt-1 text-[0.68rem] text-muted">Security deposits calculated at checkout.</p>
              <button
                onClick={() => {
                  setCartOpen(false)
                  navigate('/checkout')
                }}
                className="btn btn-primary mt-4 w-full"
              >
                Proceed to Demo Checkout <ArrowRight size={14} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export function Toasts() {
  const { toasts, dismissToast } = useStore()
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`anim-toast pointer-events-auto flex items-start gap-3 border px-4 py-3 shadow-lg backdrop-blur ${
            t.tone === 'error'
              ? 'border-rose-300/40 bg-rose-950/90 text-rose-50'
              : t.tone === 'gold'
                ? 'border-gold/40 bg-wine text-ivory'
                : 'border-charcoal/10 bg-ivory text-charcoal'
          }`}
        >
          <div className="flex-1">
            <p className="text-[0.78rem] font-medium tracking-wide">{t.title}</p>
            {t.description && (
              <p className={`mt-0.5 text-[0.72rem] ${t.tone === 'gold' ? 'text-ivory/70' : 'text-muted'}`}>
                {t.description}
              </p>
            )}
          </div>
          <button onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="opacity-60 hover:opacity-100">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
