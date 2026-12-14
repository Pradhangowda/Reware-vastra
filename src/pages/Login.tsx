import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, User } from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { DemoNote, Field, Modal } from '../components/ui'

type Tab = 'login' | 'register'

export default function Login() {
  const { login } = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const redirect = params.get('redirect') ?? '/dashboard'

  const [tab, setTab] = useState<Tab>('login')
  const [show, setShow] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
    terms: false,
  })

  const set = (k: keyof typeof form, v: string | boolean) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (tab === 'register' && form.name.trim().length < 2) err.name = 'Enter your full name.'
    if (!emailOk(form.email)) err.email = 'Enter a valid email address.'
    if (form.password.length < 6) err.password = 'Password must be at least 6 characters.'
    if (tab === 'register') {
      if (!/^[+]?[\d\s-]{10,14}$/.test(form.phone)) err.phone = 'Enter a valid phone number.'
      if (form.confirm !== form.password) err.confirm = 'Passwords do not match.'
      if (!form.terms) err.terms = 'Please accept the terms to continue.'
    }
    setErrors(err)
    if (Object.keys(err).length > 0) return

    const name =
      tab === 'register'
        ? form.name.trim()
        : form.email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase())
    login(name, form.email)
    navigate(redirect)
  }

  const useDemo = () => {
    setForm({ ...form, email: 'ananya.rao@example.com', password: 'rewearvastra2026' })
    setErrors({})
  }

  return (
    <div className="grid min-h-[calc(100vh-110px)] lg:grid-cols-[1.05fr_1fr]">
      {/* Editorial panel */}
      <div className="relative hidden overflow-hidden bg-wine-deep lg:block">
        <img src="/images/hero.png" alt="" aria-hidden className="h-full w-full object-cover object-[60%_30%] opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-deep via-wine-deep/45 to-wine-deep/20" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="eyebrow text-gold-light">Bengaluru · Members</p>
          <p className="mt-4 max-w-md font-display text-[2.4rem] leading-[1.15] text-ivory">
            “The best wardrobe is the one that keeps <span className="italic text-gold-light">moving.</span>”
          </p>
          <div className="mt-8 flex flex-wrap gap-8 border-t border-ivory/15 pt-6 text-[0.62rem] uppercase tracking-[0.16em] text-ivory/50">
            <span className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-gold" /> Verified garments
            </span>
            <span className="flex items-center gap-2">
              <Lock size={14} className="text-gold" /> Secure checkout
            </span>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-ivory px-5 py-14 sm:px-10">
        <div className="w-full max-w-md">
          <Link to="/" className="font-display text-[1.5rem] tracking-[0.06em] text-wine">
            REWEAR <span className="text-[0.72em] tracking-[0.22em] text-gold">VASTRA</span>
          </Link>
          <h1 className="mt-6 font-display text-[2.1rem] leading-tight text-charcoal">
            {tab === 'login' ? (
              <>
                Welcome <span className="italic text-wine">back.</span>
              </>
            ) : (
              <>
                Join the <span className="italic text-wine">archive.</span>
              </>
            )}
          </h1>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
            {tab === 'login'
              ? 'Access your rentals, listings, wishlist and cleaning schedule.'
              : 'Create an account to rent, buy and list luxury ethnic wear.'}
          </p>

          <div className="mt-7 flex border-b border-charcoal/10">
            {(['login', 'register'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t)
                  setErrors({})
                }}
                className={`relative pb-3 pr-7 text-[0.68rem] uppercase tracking-[0.16em] transition-colors ${
                  tab === t ? 'text-wine' : 'text-muted hover:text-charcoal'
                }`}
              >
                {t === 'login' ? 'Login' : 'Sign up'}
                {tab === t && <span className="absolute inset-x-0 -bottom-px h-px bg-wine" />}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {tab === 'register' && (
              <Field label="Full name" required error={errors.name}>
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="Ananya Rao"
                    className={`field !pl-9 ${errors.name ? 'field-error' : ''}`}
                  />
                </div>
              </Field>
            )}

            <Field label="Email address" required error={errors.email}>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="you@example.com"
                  className={`field !pl-9 ${errors.email ? 'field-error' : ''}`}
                />
              </div>
            </Field>

            {tab === 'register' && (
              <Field label="Phone number" required error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder="+91 98450 00000"
                  className={`field ${errors.phone ? 'field-error' : ''}`}
                />
              </Field>
            )}

            <Field label="Password" required error={errors.password}>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type={show ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => set('password', e.target.value)}
                  placeholder={tab === 'login' ? 'Your password' : 'At least 6 characters'}
                  className={`field !pl-9 !pr-10 ${errors.password ? 'field-error' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition hover:text-wine"
                >
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </Field>

            {tab === 'register' && (
              <Field label="Confirm password" required error={errors.confirm}>
                <input
                  type={show ? 'text' : 'password'}
                  value={form.confirm}
                  onChange={(e) => set('confirm', e.target.value)}
                  className={`field ${errors.confirm ? 'field-error' : ''}`}
                />
              </Field>
            )}

            {tab === 'login' ? (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-[0.76rem] text-muted">
                  <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-[#4a1220]" /> Remember me
                </label>
                <button type="button" className="text-[0.72rem] text-wine underline-offset-4 hover:underline">
                  Forgot password?
                </button>
              </div>
            ) : (
              <div>
                <label className="flex items-start gap-2.5 text-[0.74rem] leading-relaxed text-muted">
                  <input
                    type="checkbox"
                    checked={form.terms}
                    onChange={(e) => set('terms', e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 accent-[#4a1220]"
                  />
                  <span>
                    I accept the{' '}
                    <button type="button" onClick={() => setTermsOpen(true)} className="text-wine underline underline-offset-2">
                      terms of service
                    </button>{' '}
                    and privacy policy.
                  </span>
                </label>
                {errors.terms && <p className="error-text">{errors.terms}</p>}
              </div>
            )}

            <button type="submit" className="btn btn-primary w-full">
              {tab === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={13} />
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-5">
            <p className="text-[0.68rem] text-muted">Just exploring?</p>
            <button onClick={useDemo} className="text-[0.66rem] uppercase tracking-[0.14em] text-wine">
              Fill demo credentials
            </button>
          </div>

          <DemoNote className="mt-5">
            Demo authentication — accounts are stored in this browser only. No password is transmitted, hashed or
            validated against a server.
          </DemoNote>
        </div>
      </div>

      <Modal open={termsOpen} onClose={() => setTermsOpen(false)} title="Terms of use — demo">
        <p className="text-[0.85rem] leading-relaxed text-muted">
          This is a demonstration platform. Accounts, listings, rentals and payments are simulated and stored locally
          in your browser. Rewear Vastra (as built here) does not process payments, authenticate garments or perform NFC
          scans.
        </p>
        <button onClick={() => setTermsOpen(false)} className="btn btn-primary mt-6 w-full">
          Understood
        </button>
      </Modal>
    </div>
  )
}
