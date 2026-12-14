import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X, ArrowRight } from 'lucide-react'
import { useStore } from '../store/StoreContext'

const primaryNav = [
  { label: 'Rent an Outfit', to: '/rent' },
  { label: 'Buy Pre-loved', to: '/buy' },
  { label: 'List Your Outfit', to: '/list' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Our Technology', to: '/technology' },
  { label: 'Sustainability', to: '/sustainability' },
]

const secondaryNav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Investors', to: '/investors' },
  { label: 'Contact', to: '/contact' },
]

const mobileNav = [...secondaryNav.slice(0, 1), ...primaryNav, ...secondaryNav.slice(1)]

export default function Navbar() {
  const { cartCount, wishlist, setCartOpen, user } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    navigate(`/rent?q=${encodeURIComponent(query.trim())}`)
    setSearchOpen(false)
    setQuery('')
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-wine text-ivory lg:block">
        <div className="wrap flex h-9 items-center justify-between text-[0.63rem] uppercase tracking-[0.18em]">
          <p className="text-ivory/70">
            Now live in Bengaluru <span className="mx-2 text-gold">·</span> Complimentary doorstep delivery on your
            first rental
          </p>
          <div className="flex items-center gap-6">
            {secondaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `transition-colors hover:text-gold-light ${isActive ? 'text-gold-light' : 'text-ivory/70'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to={user ? '/dashboard' : '/login'}
              className="flex items-center gap-1.5 text-gold-light transition hover:text-gold"
            >
              {user ? `Hi, ${user.name.split(' ')[0]}` : 'Login / Sign Up'}
              <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b border-charcoal/10 bg-ivory/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_10px_30px_-20px_rgba(38,33,31,0.5)]' : ''
        }`}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-3 sm:gap-6 lg:h-[78px]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="-ml-2 rounded-full p-2 text-charcoal transition hover:bg-charcoal/5 xl:hidden"
            >
              <Menu size={22} />
            </button>
            <Link to="/" className="group flex flex-col leading-none">
              <span className="whitespace-nowrap font-display text-[1.05rem] leading-none tracking-[0.05em] text-wine transition-colors group-hover:text-wine-light sm:text-[1.32rem] lg:text-[1.45rem]">
                REWEAR <span className="text-[0.68em] tracking-[0.18em] text-gold">VASTRA</span>
              </span>
              <span className="mt-1 hidden whitespace-nowrap text-[0.5rem] uppercase tracking-[0.1em] text-muted sm:block">
                Wear Luxury. Pay Less. Waste Less.
              </span>
            </Link>
          </div>

          <nav className="hidden items-center gap-6 xl:flex 2xl:gap-4">
            {primaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-1 text-[0.66rem] uppercase tracking-[0.16em] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:text-wine hover:after:w-full 2xl:text-[0.62rem] 2xl:tracking-[0.12em] ${
                    isActive ? 'text-wine after:w-full' : 'text-charcoal/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="-mr-1 flex items-center gap-1 sm:mr-0 sm:gap-2">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search outfits"
              className="rounded-full p-2 text-charcoal transition hover:bg-charcoal/5 hover:text-wine sm:p-2.5"
            >
              {searchOpen ? <X size={19} /> : <Search size={19} />}
            </button>
            <Link
              to="/dashboard?tab=wishlist"
              aria-label="Wishlist"
              className="relative hidden rounded-full p-2 text-charcoal transition hover:bg-charcoal/5 hover:text-wine min-[380px]:inline-flex sm:p-2.5"
            >
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-wine px-1 text-[0.55rem] font-medium text-ivory">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to={user ? '/dashboard' : '/login'}
              aria-label="Account"
              className="relative rounded-full p-2 text-charcoal transition hover:bg-charcoal/5 hover:text-wine sm:p-2.5"
            >
              <User size={19} />
              {user && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-gold" />}
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Shopping bag"
              className="relative rounded-full p-2 text-charcoal transition hover:bg-charcoal/5 hover:text-wine sm:p-2.5"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.55rem] font-medium text-wine-deep">
                  {cartCount}
                </span>
              )}
            </button>
            <Link to="/rent" className="btn btn-primary ml-1 hidden !px-5 !py-2.5 !text-[0.6rem] 2xl:inline-flex">
              Explore Collection
            </Link>
          </div>
        </div>

        {/* Search panel */}
        <div
          className={`overflow-hidden border-t border-charcoal/10 bg-ivory-deep/70 transition-all duration-300 ${
            searchOpen ? 'max-h-32' : 'max-h-0 border-t-0'
          }`}
        >
          <form onSubmit={submitSearch} className="wrap flex items-center gap-3 py-4">
            <Search size={18} className="text-gold" />
            <input
              autoFocus={searchOpen}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lehengas, sherwanis, designers, occasions…"
              className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"
            />
            <button type="submit" className="btn btn-primary !px-4 !py-2 !text-[0.6rem]">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[70] xl:hidden ${menuOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-wine-deep/50 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
            <span className="font-display text-xl tracking-[0.06em] text-wine">
              REWEAR <span className="text-[0.72em] tracking-[0.22em] text-gold">VASTRA</span>
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="rounded-full p-1.5 text-muted transition hover:bg-charcoal/5 hover:text-wine"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-6">
            {mobileNav.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-charcoal/5 py-3.5 font-display text-[1.3rem] transition-colors ${
                    isActive ? 'text-wine' : 'text-charcoal hover:text-wine'
                  }`
                }
                style={{ transitionDelay: `${i * 15}ms` }}
              >
                {item.label}
                <ArrowRight size={14} className="text-gold" />
              </NavLink>
            ))}
            <Link to="/cleaning" className="flex items-center justify-between border-b border-charcoal/5 py-3.5 font-display text-[1.3rem] text-charcoal">
              Cleaning &amp; Logistics
              <ArrowRight size={14} className="text-gold" />
            </Link>
          </nav>
          <div className="space-y-3 border-t border-charcoal/10 px-6 py-6">
            <Link to={user ? '/dashboard' : '/login'} className="btn btn-primary w-full">
              {user ? 'My Account' : 'Login / Sign Up'}
            </Link>
            <Link to="/rent" className="btn btn-outline w-full">
              Explore Collection
            </Link>
            <p className="pt-2 text-center text-[0.62rem] uppercase tracking-[0.2em] text-muted">
              Bengaluru · INR ₹
            </p>
          </div>
        </aside>
      </div>
    </header>
  )
}
