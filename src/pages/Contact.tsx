import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BadgeCheck, Clock, Instagram, Linkedin, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { faqs } from '../data/content'
import { useStore } from '../store/StoreContext'
import { Accordion, DemoNote, Field } from '../components/ui'

const subjects = ['Rental enquiry', 'Listing my outfit', 'Order support', 'Returns', 'Press', 'Partnerships']

export default function Contact() {
  const { pushToast } = useStore()
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (form.name.trim().length < 2) err.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (!/^[+]?[\d\s-]{10,14}$/.test(form.phone)) err.phone = 'Enter a valid phone number.'
    if (!form.subject) err.subject = 'Choose a subject.'
    if (form.message.trim().length < 15) err.message = 'Please add at least 15 characters.'
    setErrors(err)
    if (Object.keys(err).length > 0) return
    setSent(true)
    pushToast({ title: 'Message recorded', description: 'Demo form — nothing has been sent.', tone: 'gold' })
  }

  return (
    <div>
      <section className="border-b border-charcoal/10 bg-ivory-deep/50">
        <div className="wrap py-12 lg:py-16">
          <p className="eyebrow">Contact</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.5rem] leading-[1.06] text-charcoal sm:text-[3.3rem]">
                Talk to the <span className="italic text-wine">studio.</span>
              </h1>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                Questions about a rental, a listing or a partnership? The team is in Bengaluru, Monday to Saturday.
              </p>
            </div>
            <p className="flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-muted">
              <Clock size={13} className="text-gold" /> Replies within one business day
            </p>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-16">
        <div className="border border-charcoal/10 bg-ivory p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-wine">
                <BadgeCheck size={26} strokeWidth={1.3} />
              </span>
              <h2 className="mt-5 font-display text-2xl text-charcoal">Thank you, {form.name.split(' ')[0]}.</h2>
              <p className="mx-auto mt-3 max-w-sm text-[0.86rem] leading-relaxed text-muted">
                Your message has been recorded in this browser. This is a demonstration form — no email has been sent
                and no ticket has been created.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setForm({ name: '', email: '', phone: '', subject: '', message: '' })
                }}
                className="btn btn-outline mt-6"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              <h2 className="font-display text-2xl text-charcoal sm:col-span-2">Send a message</h2>
              <Field label="Name" required error={errors.name}>
                <input value={form.name} onChange={(e) => set('name', e.target.value)} className={`field ${errors.name ? 'field-error' : ''}`} placeholder="Your name" />
              </Field>
              <Field label="Email" required error={errors.email}>
                <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={`field ${errors.email ? 'field-error' : ''}`} placeholder="you@example.com" />
              </Field>
              <Field label="Phone" required error={errors.phone}>
                <input value={form.phone} onChange={(e) => set('phone', e.target.value)} className={`field ${errors.phone ? 'field-error' : ''}`} placeholder="+91 98450 00000" />
              </Field>
              <Field label="Subject" required error={errors.subject}>
                <select value={form.subject} onChange={(e) => set('subject', e.target.value)} className={`field ${errors.subject ? 'field-error' : ''}`}>
                  <option value="">Select a subject</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Message" required error={errors.message}>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    className={`field ${errors.message ? 'field-error' : ''}`}
                    placeholder="How can we help?"
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn btn-primary w-full">
                  Send message
                </button>
                <DemoNote className="mt-3">
                  Demonstration form. Submission is stored locally and nothing is transmitted to Rewear Vastra.
                </DemoNote>
              </div>
            </form>
          )}
        </div>

        <div className="space-y-4">
          <div className="border border-charcoal/10 bg-ivory p-6">
            <p className="eyebrow">Studio</p>
            <div className="mt-4 space-y-4 text-[0.86rem]">
              <p className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  12th Main, Indiranagar
                  <br />
                  Bengaluru 560038, Karnataka
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail size={15} className="shrink-0 text-gold" />
                <a href="mailto:studio@rewearvastra.in" className="transition hover:text-wine">
                  studio@rewearvastra.in
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-gold" />
                <a href="tel:+918047182200" className="transition hover:text-wine">
                  +91 80 4718 2200
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock size={15} className="shrink-0 text-gold" />
                Mon – Sat · 10:00 – 19:00 IST
              </p>
            </div>
            <div className="mt-5 flex gap-2 border-t border-charcoal/10 pt-4">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition hover:border-wine hover:bg-wine hover:text-ivory"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition hover:border-wine hover:bg-wine hover:text-ivory"
              >
                <Linkedin size={15} />
              </a>
            </div>
          </div>

          <div className="border border-gold/40 bg-gold/10 p-6">
            <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-wine">
              <Sparkles size={13} /> Quick links
            </p>
            <div className="mt-4 grid gap-2">
              {[
                ['Rental policy', '/policies/rental'],
                ['Return policy', '/policies/returns'],
                ['Cleaning & logistics', '/cleaning'],
                ['List your outfit', '/list'],
              ].map(([label, to]) => (
                <Link key={to} to={to} className="flex items-center justify-between border-b border-wine/10 py-2 text-[0.82rem] text-wine last:border-0">
                  {label} <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-wine p-6 text-ivory">
            <p className="eyebrow text-gold-light">Support hours</p>
            <p className="mt-3 font-display text-xl">Event-week support</p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-ivory/60">
              During wedding season we extend WhatsApp support to 21:00 for active rentals. Details are shared in your
              rental confirmation.
            </p>
          </div>
        </div>
      </div>

      <section className="border-t border-charcoal/10 bg-ivory-deep/40 py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-charcoal">
              Frequently asked <span className="italic text-wine">questions.</span>
            </h2>
            <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">
              If your question is about a specific garment, include the product name or passport ID in your message.
            </p>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>
    </div>
  )
}
