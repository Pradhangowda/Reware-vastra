export type Category =
  | 'Bridal Lehengas'
  | 'Designer Sarees'
  | "Men's Sherwanis"
  | 'Wedding Guest Outfits'
  | 'Indo-Western Wear'
  | 'Festive Collections'

export type ListingMode = 'rent' | 'resale'

export interface Product {
  id: string
  name: string
  designer: string
  category: Category
  occasion: string
  color: string
  sizes: string[]
  originalPrice: number
  rentalPrice: number
  resalePrice?: number
  image: string
  condition: number
  available: boolean
  modes: ListingMode[]
  nfc: boolean
  passportId: string
  fabric: string
  work: string
  description: string
  popularity: number
  rating: number
  reviews: number
  rentalDuration: string
  deposit: number
  city: string
  listedBy: string
}

export const IMG = {
  hero: '/images/hero.png',
  lehengaCrimson: '/images/lehenga-crimson.png',
  lehengaIvory: '/images/lehenga-ivory.png',
  lehengaVelvet: '/images/lehenga-velvet.png',
  sareeEmerald: '/images/saree-emerald.png',
  sareeSequin: '/images/saree-sequin.png',
  sherwaniIvory: '/images/sherwani-ivory.png',
  sherwaniWine: '/images/sherwani-wine.png',
  sherwaniEmerald: '/images/sherwani-emerald.png',
  indoBlack: '/images/indo-black.png',
  indoChampagne: '/images/indo-champagne.png',
  indoPlum: '/images/indo-plum.jpeg',
  anarkali: '/images/anarkali.png',
  kurtaSet: '/images/kurta-set.png',
  guest: '/images/guest.png',
  sustainability: '/images/sustainability.png',
  technology: '/images/technology.png',
  atelier: '/images/atelier.png',
}

export const categories: {
  name: Category
  image: string
  blurb: string
  count: number
}[] = [
  {
    name: 'Bridal Lehengas',
    image: IMG.lehengaCrimson,
    blurb: 'Heirloom embroidery, sized for one extraordinary day.',
    count: 3,
  },
  {
    name: 'Designer Sarees',
    image: IMG.sareeEmerald,
    blurb: 'Handwoven silks and liquid sequins.',
    count: 2,
  },
  {
    name: "Men's Sherwanis",
    image: IMG.sherwaniIvory,
    blurb: 'Raw silk, brocade and a faultless shoulder line.',
    count: 3,
  },
  {
    name: 'Wedding Guest Outfits',
    image: IMG.guest,
    blurb: 'Considered silhouettes for every function.',
    count: 1,
  },
  {
    name: 'Indo-Western Wear',
    image: IMG.indoBlack,
    blurb: 'Capes, tuxedos and modern drapes.',
    count: 3,
  },
  {
    name: 'Festive Collections',
    image: IMG.anarkali,
    blurb: 'Quietly joyful pieces for the season.',
    count: 3,
  },
]

export const products: Product[] = [
  {
    id: 'rw-001',
    name: 'Rani Bagh Lehenga',
    designer: 'House of Sindoori',
    category: 'Bridal Lehengas',
    occasion: 'Bridal',
    color: 'Crimson',
    sizes: ['XS', 'S', 'M', 'L'],
    originalPrice: 145000,
    rentalPrice: 9500,
    resalePrice: 52000,
    image: IMG.lehengaCrimson,
    condition: 9.3,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-LHG-1042',
    fabric: 'Raw silk with silk organza dupatta',
    work: 'Zardozi, dabka and sequin hand embroidery',
    description:
      'A deep crimson bridal lehenga built on raw silk and worked with antique-gold zardozi across the hem and bodice. The scalloped dupatta carries a hand-finished border, and the ensemble includes a structured blouse with concealed side closure.',
    popularity: 98,
    rating: 4.9,
    reviews: 27,
    rentalDuration: '3-day event rental',
    deposit: 10000,
    city: 'Bengaluru',
    listedBy: 'Ananya R.',
  },
  {
    id: 'rw-002',
    name: 'Meher Ivory Lehenga',
    designer: 'Aachho Atelier',
    category: 'Bridal Lehengas',
    occasion: 'Bridal',
    color: 'Ivory',
    sizes: ['S', 'M', 'L'],
    originalPrice: 128000,
    rentalPrice: 8500,
    resalePrice: 46000,
    image: IMG.lehengaIvory,
    condition: 9.6,
    available: true,
    modes: ['rent'],
    nfc: true,
    passportId: 'RV-LHG-1088',
    fabric: 'Chanderi silk with organza dupatta',
    work: 'Pearl and polki-inspired beadwork',
    description:
      'An ivory and champagne lehenga for the modern bride — softly gathered Chanderi silk, a hand-beaded bodice and a sheer organza dupatta. Restored and re-embroidered by the Rewear Vastra atelier after its first season.',
    popularity: 92,
    rating: 4.8,
    reviews: 19,
    rentalDuration: '3-day event rental',
    deposit: 9000,
    city: 'Bengaluru',
    listedBy: 'Meera K.',
  },
  {
    id: 'rw-003',
    name: 'Zohra Velvet Lehenga',
    designer: 'Zohra Couture',
    category: 'Bridal Lehengas',
    occasion: 'Bridal',
    color: 'Wine',
    sizes: ['S', 'M'],
    originalPrice: 165000,
    rentalPrice: 11000,
    resalePrice: 58000,
    image: IMG.lehengaVelvet,
    condition: 9.1,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-LHG-1130',
    fabric: 'Silk velvet with tissue lining',
    work: 'Antique gold thread work and velvet border',
    description:
      'Silk velvet in a deep wine tone, with antique-gold embroidery concentrated on the hem and a matching velvet-border dupatta. A winter-wedding signature piece, available for rental or purchase from a verified owner.',
    popularity: 88,
    rating: 4.7,
    reviews: 14,
    rentalDuration: '3-day event rental',
    deposit: 12000,
    city: 'Bengaluru',
    listedBy: 'Priya S.',
  },
  {
    id: 'rw-004',
    name: 'Nayantara Kanjivaram',
    designer: 'Rangoli Silks',
    category: 'Designer Sarees',
    occasion: 'Wedding Guest',
    color: 'Emerald',
    sizes: ['Free Size'],
    originalPrice: 62000,
    rentalPrice: 3200,
    resalePrice: 24000,
    image: IMG.sareeEmerald,
    condition: 9.4,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-SAR-2044',
    fabric: 'Pure Kanjivaram silk',
    work: 'Handwoven gold zari temple border',
    description:
      'A pure Kanjivaram silk saree in emerald with a wide gold zari border and traditional temple motifs. Includes a contrast jewelled blouse. Weight and fall are characteristic of uncompromised handloom silk.',
    popularity: 85,
    rating: 4.9,
    reviews: 33,
    rentalDuration: '3-day event rental',
    deposit: 5000,
    city: 'Bengaluru',
    listedBy: 'Rangoli Silks',
  },
  {
    id: 'rw-005',
    name: 'Sitara Sequin Saree',
    designer: 'Studio Sitara',
    category: 'Designer Sarees',
    occasion: 'Cocktail',
    color: 'Champagne',
    sizes: ['Free Size'],
    originalPrice: 38000,
    rentalPrice: 2400,
    resalePrice: 15000,
    image: IMG.sareeSequin,
    condition: 9.0,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-SAR-2071',
    fabric: 'Sequinned net with satin lining',
    work: 'Fully hand-sequinned, pre-stitched pallu',
    description:
      'A pre-draped champagne saree, fully sequinned with a sculpted pallu that holds its shape. Designed for cocktail evenings and sangeet nights — the drape is pre-stitched for a ten-minute wear.',
    popularity: 90,
    rating: 4.6,
    reviews: 22,
    rentalDuration: '3-day event rental',
    deposit: 4000,
    city: 'Bengaluru',
    listedBy: 'Naina D.',
  },
  {
    id: 'rw-006',
    name: 'Aarav Ivory Sherwani',
    designer: 'Sartoria Noor',
    category: "Men's Sherwanis",
    occasion: 'Bridal',
    color: 'Ivory',
    sizes: ['38', '40', '42', '44'],
    originalPrice: 78000,
    rentalPrice: 4500,
    resalePrice: 30000,
    image: IMG.sherwaniIvory,
    condition: 9.5,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-SHW-3018',
    fabric: 'Raw silk with silk lining',
    work: 'Tone-on-tone tonal embroidery',
    description:
      'An ivory raw-silk sherwani with a hand-embroidered collar and tonal placket, cut with a clean shoulder and a slight waist suppression. Pairs with an ivory churidar and matching mojaris.',
    popularity: 94,
    rating: 4.9,
    reviews: 31,
    rentalDuration: '3-day event rental',
    deposit: 6000,
    city: 'Bengaluru',
    listedBy: 'Rohan M.',
  },
  {
    id: 'rw-013',
    name: 'Rehan Plum Tuxedo',
    designer: 'Maison Kian',
    category: 'Indo-Western Wear',
    occasion: 'Reception',
    color: 'Plum',
    sizes: ['38', '40', '42', '44'],
    originalPrice: 68000,
    rentalPrice: 4200,
    resalePrice: 26000,
    image: IMG.indoPlum,
    condition: 9.4,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-IND-4083',
    fabric: 'Wool-silk with silk-faced shawl lapel',
    work: 'Hand-finished shawl collar, tonal satin trim',
    description:
      'A deep plum three-piece tuxedo cut with a silk-faced shawl lapel, a matching waistcoat and a single satin-covered button. Straight-leg trouser with a clean break, and a lightly structured shoulder that holds its line without feeling rigid.',
    popularity: 96,
    rating: 4.9,
    reviews: 21,
    rentalDuration: '3-day event rental',
    deposit: 6000,
    city: 'Bengaluru',
    listedBy: 'Naveen T.',
  },
  {
    id: 'rw-007',
    name: 'Vikram Wine Sherwani',
    designer: 'Sartoria Noor',
    category: "Men's Sherwanis",
    occasion: 'Reception',
    color: 'Wine',
    sizes: ['40', '42', '44'],
    originalPrice: 86000,
    rentalPrice: 5200,
    resalePrice: 34000,
    image: IMG.sherwaniWine,
    condition: 9.2,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-SHW-3062',
    fabric: 'Silk velvet with satin lining',
    work: 'Antique gold buttons, textured stole',
    description:
      'A wine velvet sherwani with a bandhgala collar, antique-gold buttons and a hand-finished stole. Cut for a groom who prefers depth of colour over surface shine.',
    popularity: 87,
    rating: 4.8,
    reviews: 17,
    rentalDuration: '3-day event rental',
    deposit: 7000,
    city: 'Bengaluru',
    listedBy: 'Kabir S.',
  },
  {
    id: 'rw-008',
    name: 'Rawat Emerald Sherwani',
    designer: 'Rawat & Sons',
    category: "Men's Sherwanis",
    occasion: 'Festive',
    color: 'Emerald',
    sizes: ['38', '40', '42'],
    originalPrice: 72000,
    rentalPrice: 4200,
    resalePrice: 28000,
    image: IMG.sherwaniEmerald,
    condition: 9.0,
    available: false,
    modes: ['rent'],
    nfc: true,
    passportId: 'RV-SHW-3090',
    fabric: 'Silk brocade',
    work: 'Gold brocade weave, hand-finished collar',
    description:
      'Emerald silk brocade with an all-over gold weave, cut as a classic bandhgala sherwani. Currently reserved for an upcoming Bengaluru wedding; join the waitlist for the next available date.',
    popularity: 79,
    rating: 4.7,
    reviews: 11,
    rentalDuration: '3-day event rental',
    deposit: 6500,
    city: 'Bengaluru',
    listedBy: 'Rawat & Sons',
  },
  {
    id: 'rw-009',
    name: 'Kian Tuxedo Cape',
    designer: 'Maison Kian',
    category: 'Indo-Western Wear',
    occasion: 'Cocktail',
    color: 'Black',
    sizes: ['S', 'M', 'L'],
    originalPrice: 54000,
    rentalPrice: 3600,
    resalePrice: 21000,
    image: IMG.indoBlack,
    condition: 9.3,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-IND-4011',
    fabric: 'Wool-silk blend with satin lapel',
    work: 'Tonal embroidery, draped cape',
    description:
      'A black indo-western tuxedo with an asymmetric draped cape and tonal lapel embroidery. Sharp enough for a reception, soft enough to move in all night.',
    popularity: 83,
    rating: 4.8,
    reviews: 16,
    rentalDuration: '3-day event rental',
    deposit: 5000,
    city: 'Bengaluru',
    listedBy: 'Arjun P.',
  },
  {
    id: 'rw-010',
    name: 'Elara Cape Set',
    designer: 'Maison Kian',
    category: 'Indo-Western Wear',
    occasion: 'Cocktail',
    color: 'Champagne',
    sizes: ['XS', 'S', 'M'],
    originalPrice: 48000,
    rentalPrice: 3000,
    resalePrice: 18500,
    image: IMG.indoChampagne,
    condition: 9.4,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-IND-4048',
    fabric: 'Satin crepe with beaded bustier',
    work: 'Hand-beaded bodice, fluid drape',
    description:
      'A champagne cape set with a hand-beaded bustier and fluid satin trousers. Modern, forgiving and built to be photographed — a quiet alternative to the cocktail gown.',
    popularity: 86,
    rating: 4.7,
    reviews: 12,
    rentalDuration: '3-day event rental',
    deposit: 4500,
    city: 'Bengaluru',
    listedBy: 'Tara V.',
  },
  {
    id: 'rw-011',
    name: 'Gulnaar Anarkali',
    designer: 'Gulnaar',
    category: 'Festive Collections',
    occasion: 'Festive',
    color: 'Rose Gold',
    sizes: ['S', 'M', 'L', 'XL'],
    originalPrice: 34000,
    rentalPrice: 2200,
    resalePrice: 12500,
    image: IMG.anarkali,
    condition: 9.2,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-FST-5013',
    fabric: 'Silk-blend with organza dupatta',
    work: 'Gota patti embroidery',
    description:
      'A floor-length rose-gold anarkali with fine gota patti detailing and a sheer organza dupatta. Weightless for long functions and easy to re-style across seasons.',
    popularity: 81,
    rating: 4.6,
    reviews: 24,
    rentalDuration: '3-day event rental',
    deposit: 3500,
    city: 'Bengaluru',
    listedBy: 'Divya N.',
  },
  {
    id: 'rw-012',
    name: 'Noor Festive Kurta Set',
    designer: 'House of Noor',
    category: 'Festive Collections',
    occasion: 'Festive',
    color: 'Dusty Rose',
    sizes: ['S', 'M', 'L', 'XL'],
    originalPrice: 26000,
    rentalPrice: 1800,
    resalePrice: 9500,
    image: IMG.kurtaSet,
    condition: 9.5,
    available: true,
    modes: ['rent', 'resale'],
    nfc: true,
    passportId: 'RV-FST-5057',
    fabric: 'Silk with organza dupatta',
    work: 'Tonal thread embroidery',
    description:
      'A dusty-rose silk kurta set with tonal placket embroidery and an organza dupatta. The easiest entry point into occasion dressing — refined, breathable, endlessly repeatable.',
    popularity: 76,
    rating: 4.5,
    reviews: 9,
    rentalDuration: '3-day event rental',
    deposit: 2500,
    city: 'Bengaluru',
    listedBy: 'Ishaan G.',
  },
]

export const designers = [...new Set(products.map((p) => p.designer))].sort()
export const occasions = [...new Set(products.map((p) => p.occasion))].sort()
export const colours = [...new Set(products.map((p) => p.color))].sort()
export const sizes = ['XS', 'S', 'M', 'L', 'XL', '38', '40', '42', '44', 'Free Size']

export function inr(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id)
}

export const categoryImages: Record<string, string> = Object.fromEntries(
  categories.map((c) => [c.name, c.image]),
)

export function conditionLabel(score: number) {
  if (score >= 9.3) return 'Like new'
  if (score >= 9) return 'Excellent'
  if (score >= 8.5) return 'Very good'
  if (score >= 8) return 'Good'
  return 'Fair'
}
