import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { inr, products } from '../data/catalog'
import { articles } from '../data/content'

const BRAND = 'Reware Vastra'

interface PageMeta {
  title: string
  description: string
}

const staticPages: Record<string, PageMeta> = {
  '/': {
    title: 'Reware Vastra — Wear Luxury. Pay Less. Waste Less.',
    description:
      "India's AI-assisted rental and resale marketplace for luxury ethnic wear. Rent bridal lehengas, sarees and sherwanis in Bengaluru, or buy pre-loved pieces with verified condition records.",
  },
  '/rent': {
    title: `Rent Designer Ethnic Wear — Lehengas, Sarees & Sherwanis | ${BRAND}`,
    description:
      'Rent bridal lehengas, designer sarees, sherwanis and indo-western pieces in Bengaluru. Cleaning, delivery and a digital garment passport included in every rental.',
  },
  '/buy': {
    title: `Buy Pre-loved Designer Ethnic Wear | ${BRAND}`,
    description:
      'Shop inspected pre-loved luxury ethnic wear — lehengas, sarees, sherwanis and festive pieces with recorded condition scores and verified provenance.',
  },
  '/list': {
    title: `List Your Outfit and Earn | ${BRAND}`,
    description:
      'List an under-used lehenga, saree or sherwani. Set your own rental and resale price, and let Reware Vastra handle verification, logistics and cleaning.',
  },
  '/how-it-works': {
    title: `How Renting and Reselling Works | ${BRAND}`,
    description:
      'Four steps from wardrobe to occasion: discover, book, wear and return. See how Reware Vastra handles verification, delivery and cleaning.',
  },
  '/technology': {
    title: `NFC Digital Passports and Verification | ${BRAND}`,
    description:
      'Every approved garment carries a digital passport recording identity, authentication, condition, rental and cleaning history. Demonstration interface.',
  },
  '/technology/condition': {
    title: `AI Garment Condition Assessment | ${BRAND}`,
    description:
      'How Reware Vastra structures a condition report: fabric, colour fading, stains, embroidery integrity, damage and an overall score. Demo report.',
  },
  '/sustainability': {
    title: `Circular Luxury Fashion in India | ${BRAND}`,
    description:
      'Extending the life of Indian couture. Our approach to circularity, care and the measurement framework we intend to report against.',
  },
  '/about': {
    title: `About — Built in Bengaluru | ${BRAND}`,
    description:
      'Reware Vastra is a Bengaluru marketplace making luxury ethnic wear rentable, resellable and verifiable. Our story, team and founding note.',
  },
  '/investors': {
    title: `Investors and Partners | ${BRAND}`,
    description:
      'The problem, the model and the revenue streams behind Reware Vastra — a technology-enabled marketplace for circular luxury ethnic fashion. Bengaluru first.',
  },
  '/insights': {
    title: `Reware Vastra Insights — Notes on Circular Luxury`,
    description:
      'Editorial on the circular economy, sustainable Indian wedding fashion, marketplace economics and AI in authentication.',
  },
  '/contact': {
    title: `Contact the Studio | ${BRAND}`,
    description:
      'Questions about a rental, a listing or a partnership? Talk to the Reware Vastra team in Indiranagar, Bengaluru.',
  },
  '/cleaning': {
    title: `Cleaning, Pickup and Delivery | ${BRAND}`,
    description:
      'Schedule doorstep pickup for cleaning or return and follow the garment through inspection, professional cleaning, quality check and delivery.',
  },
  '/login': {
    title: `Sign In or Create an Account | ${BRAND}`,
    description: 'Access your rentals, purchases, listings and digital garment passports. Demonstration account.',
  },
  '/dashboard': {
    title: `Your Dashboard | ${BRAND}`,
    description: 'Rentals, purchases, listings, wishlist, payments, cleaning status and returns in one place.',
  },
  '/checkout': {
    title: `Bag and Checkout | ${BRAND}`,
    description: 'Review your rental and pre-loved selections. Demonstration checkout — no payment is processed.',
  },
}

const policyTitles: Record<string, string> = {
  rental: 'Rental Policy',
  returns: 'Return Policy',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
}

function metaFor(pathname: string): PageMeta {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const [section, slug] = trimmed.split('/').filter(Boolean)

  if (section === 'product' && slug) {
    const product = products.find((p) => p.id === slug)
    if (product) {
      return {
        title: `${product.name} by ${product.designer} — Rent ${inr(product.rentalPrice)} | ${BRAND}`,
        description: product.description,
      }
    }
  }

  if (section === 'insights' && slug) {
    const article = articles.find((a) => a.slug === slug)
    if (article) {
      return { title: `${article.title} | ${BRAND} Insights`, description: article.excerpt }
    }
  }

  if (section === 'policies' && slug && policyTitles[slug]) {
    return {
      title: `${policyTitles[slug]} | ${BRAND}`,
      description: `${policyTitles[slug]} for the Reware Vastra rental and resale marketplace. Demonstration document.`,
    }
  }

  return (
    staticPages[trimmed] ?? {
      title: `Page not found | ${BRAND}`,
      description: 'This page is not in the archive. Browse the rental collection or head back to the homepage.',
    }
  )
}

/**
 * Keeps document.title and the meta description in step with the current route,
 * so shared and bookmarked URLs carry the right page name.
 */
export default function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = metaFor(pathname)
    document.title = title
    const tag = document.querySelector('meta[name="description"]')
    if (tag) tag.setAttribute('content', description)
  }, [pathname])

  return null
}
