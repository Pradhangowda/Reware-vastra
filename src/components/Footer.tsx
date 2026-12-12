import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { useStore } from '../store/StoreContext'

const explore = [
  { label: 'Rent an Outfit', to: '/rent' },
  { label: 'Buy Pre-loved', to: '/buy' },
  { label: 'List Your Outfit', to: '/list' },
  { label: 'Reware Vastra Insights', to: '/insights' },
  { label: 'Cleaning & Logistics', to: '/cleaning' },
]

const company = [
  { label: 'About Reware Vastra', to: '/about' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Our Technology', to: '/technology' },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Investor Relations', to: '/investors' },
]

const support = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Rental Policy', to: '/policies/rental' },
  { label: 'Return Policy', to: '/policies/returns' },
  { label: 'Privacy Policy', to: '/policies/privacy' },
  { label: 'Terms & Conditions', to: '/policies/terms' },
]

export default function Footer() {
  const { pushToast } = useStore()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setEmail('')
    pushToast({
      title: 'You are on the list',
      description: 'Demo newsletter signup — no emails will be sent.',
      tone: 'gold',
    })
  }

  return (
    <footer className="bg-wine-deep text-ivory">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:gap-10 lg:py-20">
        <div>
          <Link to="/" className="font-display text-[1.65rem] tracking-[0.06em] text-ivory">
            REWARE <span className="text-[0.7em] tracking-[0.22em] text-gold-light">VASTRA</span>
          </Link>
          <p className="mt-3 max-w-xs text-[0.8rem] leading-relaxed text-ivory/60">
            An AI-assisted rental and resale marketplace for Indian luxury ethnic wear. Built in Bengaluru for a
            wardrobe that keeps working.
          </p>
          <p className="mt-5 font-display text-lg italic text-gold-light">
            Wear Luxury. Pay Less. Waste Less.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-ivory/20 p-2.5 text-ivory/70 transition hover:border-gold hover:text-gold"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-ivory/20 p-2.5 text-ivory/70 transition hover:border-gold hover:text-gold"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[0.64rem] uppercase tracking-[0.22em] text-gold">Explore</h4>
          <ul className="mt-5 space-y-3">
            {explore.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-[0.82rem] text-ivory/65 transition hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[0.64rem] uppercase tracking-[0.22em] text-gold">Company</h4>
          <ul className="mt-5 space-y-3">
            {company.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-[0.82rem] text-ivory/65 transition hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <h4 className="mt-8 text-[0.64rem] uppercase tracking-[0.22em] text-gold">Support</h4>
          <ul className="mt-5 space-y-3">
            {support.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-[0.82rem] text-ivory/65 transition hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[0.64rem] uppercase tracking-[0.22em] text-gold">The Vastra Letter</h4>
          <p className="mt-5 text-[0.82rem] leading-relaxed text-ivory/60">
            New arrivals, designer capsules and circular fashion notes. One considered email each month.
          </p>
          <form onSubmit={subscribe} className="mt-5">
            <div className="flex items-center border-b border-ivory/25 pb-2 focus-within:border-gold">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="w-full bg-transparent text-sm text-ivory outline-none placeholder:text-ivory/35"
              />
              <button type="submit" aria-label="Subscribe" className="text-gold transition hover:text-gold-light">
                <ArrowRight size={18} />
              </button>
            </div>
            {error && <p className="mt-2 text-[0.72rem] text-rose-300">{error}</p>}
          </form>
          <div className="mt-8 space-y-3 text-[0.8rem] text-ivory/60">
            <p className="flex items-center gap-2.5">
              <MapPin size={14} className="text-gold" /> 12th Main, Indiranagar, Bengaluru 560038
            </p>
            <p className="flex items-center gap-2.5">
              <Phone size={14} className="text-gold" /> +91 80 4718 2200
            </p>
            <p className="flex items-center gap-2.5">
              <Mail size={14} className="text-gold" /> studio@rewarevastra.in
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.66rem] uppercase tracking-[0.16em] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Reware Vastra Technologies Pvt. Ltd. — Bengaluru, India</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Demonstration platform</span>
            <span className="text-gold/60">Sample inventory &amp; testimonials</span>
            <span>Prices in INR (₹)</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
