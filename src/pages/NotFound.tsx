import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] max-w-xl flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-[2.6rem] leading-tight text-charcoal sm:text-[3.2rem]">
        This piece is not in <span className="italic text-wine">the archive.</span>
      </h1>
      <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-muted">
        The page you are looking for may have moved. The collection, however, is exactly where you left it.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/rent" className="btn btn-primary">
          Explore collection <ArrowRight size={13} />
        </Link>
        <Link to="/" className="btn btn-outline">
          Back home
        </Link>
      </div>
    </div>
  )
}
