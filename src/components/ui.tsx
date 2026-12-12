import React, { useEffect, useRef, useState } from 'react'
import { ChevronDown, Info, X } from 'lucide-react'

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  className = '',
}: {
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p className={`eyebrow mb-4 ${tone === 'light' ? 'text-gold-light' : ''}`}>{eyebrow}</p>
      )}
      <h2
        className={`font-display text-[2.1rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3.05rem] ${
          tone === 'light' ? 'text-ivory' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-[0.95rem] leading-relaxed ${
            tone === 'light' ? 'text-ivory/70' : 'text-muted'
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  )
}

export function DemoNote({
  children,
  tone = 'light',
  className = '',
}: {
  children: React.ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <p
      className={`flex items-start gap-2 text-[0.72rem] leading-relaxed ${
        tone === 'dark' ? 'text-ivory/60' : 'text-muted'
      } ${className}`}
    >
      <Info size={13} className="mt-0.5 shrink-0 text-gold" />
      <span>{children}</span>
    </p>
  )
}

export function ConditionBar({ score, label }: { score: number; label?: string }) {
  const pct = Math.max(0, Math.min(100, (score / 10) * 100))
  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between">
        <span className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">
          {label ?? 'Condition'}
        </span>
        <span className="font-display text-base text-wine">
          {score.toFixed(1)}
          <span className="text-[0.65rem] text-muted"> / 10</span>
        </span>
      </div>
      <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-beige/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold/70 to-gold transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function Field({
  label,
  error,
  hint,
  required,
  children,
}: {
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="label">
        {label}
        {required && <span className="text-wine"> *</span>}
      </span>
      {children}
      {hint && !error && <span className="mt-1 block text-[0.72rem] text-muted">{hint}</span>}
      {error && <span className="error-text block">{error}</span>}
    </label>
  )
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  wide?: boolean
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-wine-deep/55 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-ivory shadow-2xl sm:rounded-sm ${
          wide ? 'sm:max-w-4xl' : 'sm:max-w-lg'
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-charcoal/10 px-6 py-5">
          <h3 className="font-display text-xl text-charcoal">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-muted transition hover:bg-charcoal/5 hover:text-wine"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-6">{children}</div>
      </div>
    </div>
  )
}

export function Accordion({
  items,
  className = '',
}: {
  items: { q: string; a: string }[]
  className?: string
}) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className={`divide-y divide-charcoal/10 border-y border-charcoal/10 ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg text-charcoal">{item.q}</span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl text-ivory sm:text-4xl">{value}</p>
      <p className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-ivory/55">{label}</p>
    </div>
  )
}
