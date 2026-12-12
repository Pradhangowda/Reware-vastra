import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  Loader2,
  RotateCcw,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react'
import { DemoNote } from '../components/ui'

interface Row {
  key: string
  score: number
  note: string
}

const resultRows: Row[] = [
  { key: 'Fabric condition', score: 9.1, note: 'Silk weave structure appears intact. No thinning or abrasion visible in the sample frames.' },
  { key: 'Colour fading', score: 8.8, note: 'Slight tonal lightening along the outer panel, consistent with two light exposures.' },
  { key: 'Stains & marks', score: 8.2, note: 'Two low-contrast marks detected near the hem — likely treatable with professional cleaning.' },
  { key: 'Embroidery condition', score: 9.4, note: 'Zardozi thread work looks secure. No loose sequins or bead loss in the visible area.' },
  { key: 'Visible damage', score: 9.6, note: 'No tears, pulls, seam openings or hardware damage detected.' },
]

const flags = [
  { severity: 'Low', text: 'Faint mark near lower hem, approx. 4 cm — recommend cleaning before listing.' },
  { severity: 'Low', text: 'Minor colour variation on the outer panel — disclose in listing description.' },
  { severity: 'None', text: 'No structural damage, no missing embellishment observed.' },
]

const gaugeRows = [
  { key: 'Fabric', score: 9.1 },
  { key: 'Colour', score: 8.8 },
  { key: 'Stains', score: 8.2 },
  { key: 'Embroidery', score: 9.4 },
  { key: 'Damage', score: 9.6 },
]

export default function ConditionAssessment() {
  const [photos, setPhotos] = useState<string[]>([])
  const [state, setState] = useState<'sample' | 'scanning' | 'done'>('sample')
  const inputRef = useRef<HTMLInputElement>(null)
  const overall = 9.0

  const addFiles = (files: FileList | null) => {
    if (!files) return
    const next = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 4 - photos.length)
      .map((f) => URL.createObjectURL(f))
    setPhotos((p) => [...p, ...next].slice(0, 4))
    setState('sample')
  }

  const analyse = () => {
    if (photos.length === 0) {
      inputRef.current?.click()
      return
    }
    setState('scanning')
    window.setTimeout(() => setState('done'), 2200)
  }

  return (
    <div>
      <section className="border-b border-charcoal/10 bg-wine-deep py-16 text-ivory lg:py-20">
        <div className="wrap">
          <p className="eyebrow text-gold-light">Inspection Dashboard</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.5rem] leading-[1.08] sm:text-[3.3rem]">
                AI garment <span className="italic text-gold-light">condition assessment.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-ivory/70">
                Upload photographs to see how Reware Vastra structures an inspection report — fabric condition, colour fading,
                stains, embroidery integrity, visible damage and an overall condition score.
              </p>
            </div>
            <Link to="/technology" className="btn btn-ghost-light">
              Back to technology
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-8 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:py-16">
        {/* Upload */}
        <div>
          <div className="border border-charcoal/10 bg-ivory p-6">
            <h2 className="flex items-center gap-2 font-display text-xl text-charcoal">
              <UploadCloud size={17} className="text-gold" /> Upload garment photographs
            </h2>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">
              One full view and up to three close-ups. Bright, even light gives the most useful result.
            </p>

            <div
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                addFiles(e.dataTransfer.files)
              }}
              className="mt-4 flex cursor-pointer flex-col items-center justify-center border border-dashed border-charcoal/25 bg-ivory-deep/30 px-5 py-10 text-center transition hover:border-gold hover:bg-gold/5"
            >
              <ImagePlus size={24} strokeWidth={1.3} className="text-gold" />
              <p className="mt-3 text-[0.82rem] text-charcoal">Drop images or browse</p>
              <p className="mt-1 text-[0.68rem] text-muted">Up to 4 images · JPG or PNG · demo only</p>
              <input
                ref={inputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => addFiles(e.target.files)}
              />
            </div>

            {photos.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {photos.map((src) => (
                  <div key={src} className="group relative aspect-square overflow-hidden bg-ivory-deep">
                    <img src={src} alt="Uploaded garment" className="h-full w-full object-cover" />
                    <button
                      onClick={() => setPhotos((p) => p.filter((x) => x !== src))}
                      className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ivory/90 text-wine opacity-0 transition group-hover:opacity-100"
                      aria-label="Remove image"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 flex gap-2">
              <button onClick={analyse} disabled={state === 'scanning'} className="btn btn-primary flex-1">
                {state === 'scanning' ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Analysing…
                  </>
                ) : (
                  <>
                    <Sparkles size={14} /> Run demo assessment
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setPhotos([])
                  setState('sample')
                }}
                className="btn btn-outline !px-4"
                aria-label="Reset"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <DemoNote className="mt-4">
              This dashboard is a demonstration interface with fixed sample values. No AI service is connected and no
              image is transmitted. Automated assessment is indicative; final verification requires manual inspection.
            </DemoNote>
          </div>

          <div className="mt-5 border border-charcoal/10 bg-ivory-deep/40 p-6">
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-charcoal">How the score is used</p>
            <ul className="mt-3 space-y-2.5 text-[0.8rem] leading-relaxed text-muted">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                Scores below 8.0 trigger a manual inspection before a garment can be listed or rented.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                Flagged stains are resolved through Reware Vastra Care before the garment re-enters circulation.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                Every report is attached to the garment passport so renters see the same record you do.
              </li>
            </ul>
          </div>
        </div>

        {/* Dashboard */}
        <div className="border border-charcoal/10 bg-ivory">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/10 px-6 py-4">
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-muted">Assessment report</p>
              <p className="font-display text-lg text-charcoal">
                {state === 'sample' ? 'Sample garment — demonstration' : state === 'done' ? 'Uploaded garment — demo report' : 'Processing…'}
              </p>
            </div>
            <span className="flex items-center gap-1.5 border border-gold/50 bg-gold/10 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.12em] text-wine">
              <AlertTriangle size={11} /> Demo output
            </span>
          </div>

          {state === 'scanning' ? (
            <div className="flex flex-col items-center justify-center gap-4 px-6 py-24">
              <Loader2 size={28} className="animate-spin text-gold" />
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">Inspecting frames</p>
              <div className="w-56 space-y-2">
                {['Fabric weave', 'Colour analysis', 'Stain detection', 'Embellishment check'].map((t, i) => (
                  <div key={t} className="flex items-center gap-2 text-[0.72rem] text-muted">
                    <span className="h-1 w-1 rounded-full bg-gold" style={{ animation: `rw-pulse 1.4s ${i * 0.2}s infinite` }} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="anim-up">
              <div className="flex flex-wrap items-center gap-6 border-b border-charcoal/10 px-6 py-6">
                <div className="relative h-28 w-28">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="#e5d9c6" strokeWidth="6" />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="#c2a05b"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${(overall / 10) * 327} 327`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-3xl text-wine">{overall.toFixed(1)}</span>
                    <span className="text-[0.55rem] uppercase tracking-[0.14em] text-muted">of 10</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted">Suggested condition</p>
                  <p className="font-display text-2xl text-charcoal">Excellent — ready to list</p>
                  <p className="mt-1 max-w-sm text-[0.78rem] leading-relaxed text-muted">
                    Suitable for rental with a disclosed hem mark. Cleaning recommended before first dispatch.
                  </p>
                </div>
              </div>

              <div className="px-6 py-5">
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-charcoal">Category scores</p>
                <div className="mt-4 space-y-4">
                  {resultRows.map((r) => (
                    <div key={r.key}>
                      <div className="flex items-baseline justify-between">
                        <p className="text-[0.8rem] text-charcoal">{r.key}</p>
                        <p className="font-display text-sm text-wine">{r.score.toFixed(1)}</p>
                      </div>
                      <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-beige/80">
                        <div
                          className="h-full rounded-full bg-gold transition-all duration-1000"
                          style={{ width: `${r.score * 10}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[0.7rem] leading-relaxed text-muted">{r.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-charcoal/10 px-6 py-5">
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-charcoal">Flagged observations</p>
                <ul className="mt-3 space-y-2">
                  {flags.map((f) => (
                    <li key={f.text} className="flex items-start gap-2.5">
                      {f.severity === 'None' ? (
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold" />
                      ) : (
                        <AlertTriangle size={15} className="mt-0.5 shrink-0 text-[#b0812f]" />
                      )}
                      <p className="text-[0.78rem] leading-relaxed text-charcoal/80">
                        <span className="mr-1.5 text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                          {f.severity}
                        </span>
                        {f.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-5 divide-x divide-charcoal/10 border-t border-charcoal/10">
                {gaugeRows.map((g) => (
                  <div key={g.key} className="px-2 py-3 text-center">
                    <p className="font-display text-base text-wine">{g.score.toFixed(1)}</p>
                    <p className="text-[0.5rem] uppercase tracking-[0.1em] text-muted">{g.key}</p>
                  </div>
                ))}
              </div>

              <DemoNote className="border-t border-charcoal/10 px-6 py-4">
                Demo report with fixed values. In production, this report would be generated by an inspection model and
                reviewed by the Reware Vastra team before affecting a listing.
              </DemoNote>
            </div>
          )}
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 py-8">
        <p className="text-[0.75rem] text-muted">Ready to publish this piece?</p>
        <Link to="/list" className="btn btn-primary !py-2.5">
          Start a listing <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  )
}
