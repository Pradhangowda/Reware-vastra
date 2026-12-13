import { IMG } from './catalog'

export interface Article {
  slug: string
  title: string
  category: string
  excerpt: string
  readTime: string
  date: string
  image: string
  body: string[]
}

export const articles: Article[] = [
  {
    slug: 'circular-fashion-economy-india',
    title: 'The quiet economics of a circular wardrobe',
    category: 'Circular Economy',
    excerpt:
      'A single bridal lehenga is worn for a handful of hours. What happens in the decades after is where circular fashion earns its place.',
    readTime: '6 min read',
    date: 'Nov 2026',
    image: IMG.sustainability,
    body: [
      'An Indian wedding wardrobe is one of the most concentrated forms of value in personal consumption. A bridal lehenga can represent several months of a household income, is worn for the better part of a single evening, and then spends years folded in a muslin bag.',
      'Circular fashion does not ask anyone to love their clothes less. It asks a simpler question: what is the highest and best use of a garment that already exists? For heirloom-grade ethnic wear, that use is rarely permanent ownership by one person.',
      'Rental converts a fixed asset into a recurring experience. Resale converts a dormant asset into liquidity for its owner. Both extend the productive life of a garment that took weeks of karigar labour to create — and both are made possible by trust infrastructure: condition reporting, authentication records and a shared standard for what "excellent condition" actually means.',
      'The economics only work when the trust cost is lower than the value recovered. That is the real product problem in circular luxury — not the photography, not the checkout.',
    ],
  },
  {
    slug: 'sustainable-wedding-fashion',
    title: 'How to plan a wedding wardrobe you will not regret',
    category: 'Sustainable Weddings',
    excerpt:
      'A practical framework for building a multi-function wedding wardrobe around rental, tailoring and a small number of anchor pieces.',
    readTime: '7 min read',
    date: 'Oct 2026',
    image: IMG.lehengaIvory,
    body: [
      'Most wedding wardrobes are planned backwards: outfits are bought for functions, then fittings happen, then the schedule changes. The result is a handful of garments that photograph beautifully and are never worn again.',
      'A better sequence is to map functions first — number, time of day, venue, expected guest density — and only then assign garments. Functions that last under four hours are strong rental candidates. Functions where you will be photographed for the family album often justify an anchor purchase.',
      'The second lever is tailoring. A rented garment that fits perfectly reads as more expensive than an owned garment that does not. Budget for alterations the way you budget for jewellery.',
      'The third is care. A single professional clean before six months in storage prevents most of the damage that makes an outfit unsellable. Preservation is cheaper than replacement, every time.',
    ],
  },
  {
    slug: 'fashion-rental-unit-economics',
    title: 'Unit economics of a rental marketplace, honestly explained',
    category: 'Business',
    excerpt:
      'Rental marketplaces look asset-light until you add cleaning, logistics, damage and utilisation. A working framework.',
    readTime: '8 min read',
    date: 'Oct 2026',
    image: IMG.atelier,
    body: [
      'A peer-to-peer rental marketplace earns a commission on each transaction. The apparent margin is attractive. The real margin depends on utilisation, turnaround cycles and who absorbs damage risk.',
      'The core variables are straightforward: average rental value, commission percentage, cycles per garment per year, cleaning and logistics cost per cycle, and expected damage provision. A garment rented eight times a year at a 25% commission rarely covers its share of platform operations unless the basket is large enough.',
      'That is why the operating model matters more than the listing model. Consolidated cleaning, doorstep logistics and condition verification each remove cost and, more importantly, remove excuses to say no.',
      'In this framework, resale acts as the exit valve: a garment that stops performing in rental is sold, recovering residual value. Rental plus resale is not two businesses. It is one lifecycle.',
    ],
  },
  {
    slug: 'ai-authentication-fashion',
    title: 'What AI can and cannot verify about a garment',
    category: 'Technology',
    excerpt:
      'Photograph-based assessment is genuinely useful for condition. Authenticity is a harder, evidence-led problem.',
    readTime: '5 min read',
    date: 'Sep 2026',
    image: IMG.technology,
    body: [
      'Automated garment assessment is best understood as triage. From a well-lit photograph, a model can flag visible staining, colour inconsistency, embroidery distortion and surface abrasion. That is genuinely useful: it catches the obvious problems before a garment enters circulation.',
      'Authenticity is different. Establishing that a piece came from a specific atelier requires evidence — provenance documents, invoice history, construction details, hardware and label verification. A photograph alone is not proof, and any platform claiming otherwise is overstating its capability.',
      'The responsible architecture is layered: automated assessment for condition screening, document review for provenance, physical inspection at intake, and a persistent record that travels with the garment.',
      'Reware Vastra is being built around that layered model. Where a verified integration is not yet live, the interface says so explicitly rather than implying verification that did not happen.',
    ],
  },
  {
    slug: 'designer-collaborations',
    title: 'Why designers are the natural supply side of rental',
    category: 'Partnerships',
    excerpt:
      'A designer atelier already owns inventory, knows its cost base, and has an incentive to reach customers who will never buy at full price.',
    readTime: '4 min read',
    date: 'Sep 2026',
    image: IMG.atelier,
    body: [
      'Designer collaborations are often framed as marketing. They are more usefully understood as supply strategy. An atelier sits on archive inventory that has already been amortised, and it has a customer base that admires the work but cannot justify the price for a single evening.',
      'Rental lets the atelier monetise that archive without discounting its retail identity. Resale lets it participate in the secondary market it would otherwise be excluded from.',
      'For the platform, atelier inventory arrives with the strongest possible provenance: documentation controlled by the maker. That is the easiest path to a trustworthy catalogue.',
      'The right collaboration structure is deliberate — archive capsule, rental-only pricing, and a clear boundary between rental inventory and current-season retail.',
    ],
  },
  {
    slug: 'future-of-luxury-resale',
    title: 'The future of luxury resale is boring infrastructure',
    category: 'Resale',
    excerpt:
      'The exciting part of resale is already done. What remains is unglamorous: grading, cleaning, trust and returns.',
    readTime: '5 min read',
    date: 'Aug 2026',
    image: IMG.lehengaVelvet,
    body: [
      'The first wave of luxury resale solved discovery. Photograph the item, list it, ship it. The second wave has to solve the things that make repeat purchase possible: a consistent condition grade, a predictable cleaning standard, and a return experience that does not punish the buyer.',
      'For Indian ethnic wear the problem is sharper than for Western ready-to-wear. Embellishment is fragile, sizing is bespoke, and alterations are expected rather than exceptional. Generic resale playbooks do not transfer cleanly.',
      'A digital garment record helps. When condition, cleaning and ownership history are attached to a specific garment ID, a buyer is not trusting a listing description. They are reading a record.',
      'None of that is exciting. All of it is what turns a marketplace into a habit.',
    ],
  },
]

export const testimonials = [
  {
    quote:
      'I rented a Zohra lehenga for my sister\u2019s reception and spent less than a tenth of what buying it would have cost. The condition report was accurate to the stitch.',
    name: 'Ananya R.',
    role: 'Rented in Bengaluru',
    initials: 'AR',
  },
  {
    quote:
      'The listing flow took twelve minutes. The condition assessment flagged a minor hem stain I had genuinely not noticed, and the piece still went live after cleaning.',
    name: 'Rohan M.',
    role: 'Listed a sherwani',
    initials: 'RM',
  },
  {
    quote:
      'As a wedding guest with four functions in one week, this was the first time I did not buy something I would only wear once. The doorstep pickup was the detail that sold me.',
    name: 'Naina D.',
    role: 'Rented three outfits',
    initials: 'ND',
  },
  {
    quote:
      'The digital passport is the part I did not expect to care about. Being able to see the garment history before booking changed how confident I felt.',
    name: 'Kabir S.',
    role: 'Rented + purchased',
    initials: 'KS',
  },
]

export interface PassportRecord {
  id: string
  name: string
  designer: string
  image: string
  originalPrice: number
  authStatus: string
  method: string
  registered: string
  owner: string
  conditionReports: { date: string; score: number; note: string }[]
  rentals: { date: string; event: string; city: string }[]
  cleaning: { date: string; type: string; partner: string }[]
  earnings: number
  cycles: number
}

export const passports: PassportRecord[] = [
  {
    id: 'RV-LHG-1042',
    name: 'Rani Bagh Lehenga',
    designer: 'House of Sindoori',
    image: IMG.lehengaCrimson,
    originalPrice: 145000,
    authStatus: 'Verified — documentation on file',
    method: 'Invoice + physical intake inspection',
    registered: '18 Feb 2026',
    owner: 'Ananya R. — Bengaluru',
    conditionReports: [
      { date: '18 Feb 2026', score: 9.6, note: 'Intake inspection. No defects recorded.' },
      { date: '04 Aug 2026', score: 9.3, note: 'Post-rental check. Minor bead loosening at hem, repaired.' },
      { date: '27 Nov 2026', score: 9.3, note: 'Post-cleaning. No change.' },
    ],
    rentals: [
      { date: 'Jun 2026', event: 'Reception — Taj West End', city: 'Bengaluru' },
      { date: 'Sep 2026', event: 'Sangeet — Leela Palace', city: 'Bengaluru' },
      { date: 'Nov 2026', event: 'Wedding — Alila Diwa, Goa', city: 'Goa' },
    ],
    cleaning: [
      { date: '21 Jun 2026', type: 'Dry clean — delicates', partner: 'Reware Vastra Care, Indiranagar' },
      { date: '24 Sep 2026', type: 'Dry clean + bead repair', partner: 'Reware Vastra Care, Indiranagar' },
      { date: '29 Nov 2026', type: 'Dry clean — delicates', partner: 'Reware Vastra Care, Indiranagar' },
    ],
    earnings: 28500,
    cycles: 3,
  },
  {
    id: 'RV-SHW-3018',
    name: 'Aarav Ivory Sherwani',
    designer: 'Sartoria Noor',
    image: IMG.sherwaniIvory,
    originalPrice: 78000,
    authStatus: 'Verified — atelier confirmation',
    method: 'Atelier confirmation + label and hardware check',
    registered: '02 Mar 2026',
    owner: 'Rohan M. — Bengaluru',
    conditionReports: [
      { date: '02 Mar 2026', score: 9.7, note: 'Intake. Unworn condition confirmed.' },
      { date: '15 Jul 2026', score: 9.5, note: 'Post-rental. Buttons tightened.' },
    ],
    rentals: [
      { date: 'May 2026', event: 'Groom\u2019s sherwani — ITC Gardenia', city: 'Bengaluru' },
      { date: 'Jul 2026', event: 'Reception — Taj Yeshwantpur', city: 'Bengaluru' },
    ],
    cleaning: [
      { date: '18 May 2026', type: 'Dry clean — silk', partner: 'Reware Vastra Care, Indiranagar' },
      { date: '19 Jul 2026', type: 'Press + button repair', partner: 'Reware Vastra Care, Indiranagar' },
    ],
    earnings: 13500,
    cycles: 2,
  },
  {
    id: 'RV-IND-4083',
    name: 'Rehan Plum Tuxedo',
    designer: 'Maison Kian',
    image: IMG.indoPlum,
    originalPrice: 68000,
    authStatus: 'Verified — atelier confirmation',
    method: 'Atelier confirmation + label and hardware check',
    registered: '09 Apr 2026',
    owner: 'Naveen T. — Bengaluru',
    conditionReports: [
      { date: '09 Apr 2026', score: 9.6, note: 'Intake. Unworn condition confirmed.' },
      { date: '22 Sep 2026', score: 9.4, note: 'Post-rental. Press and lapel check, no defects recorded.' },
    ],
    rentals: [
      { date: 'Jun 2026', event: 'Reception — Taj West End', city: 'Bengaluru' },
      { date: 'Sep 2026', event: 'Sangeet — ITC Gardenia', city: 'Bengaluru' },
    ],
    cleaning: [
      { date: '14 Jun 2026', type: 'Dry clean — wool-silk', partner: 'Reware Vastra Care, Indiranagar' },
      { date: '25 Sep 2026', type: 'Dry clean + press', partner: 'Reware Vastra Care, Indiranagar' },
    ],
    earnings: 8400,
    cycles: 2,
  },
]

export const faqs = [
  {
    q: 'How does Reware Vastra verify a garment before it is listed?',
    a: 'Every listing passes through a documentation check and, where possible, a physical intake inspection at our Bengaluru facility. Condition is graded on a 10-point scale. Garments that pass receive a digital passport ID. Our photo-based assessment is indicative only and is labelled as such in the interface.',
  },
  {
    q: 'What happens if a rented outfit is damaged?',
    a: 'Normal wear is covered. For significant damage, the security deposit is applied against the verified repair cost, with photographs and a written assessment shared with both parties. The deposit is fully refundable when a garment is returned in the recorded condition.',
  },
  {
    q: 'Is cleaning included in the rental price?',
    a: 'Yes. Every rental includes professional dry cleaning at the end of the cycle, coordinated by Reware Vastra Care. You do not need to clean a garment before returning it — simply schedule the pickup from your dashboard.',
  },
  {
    q: 'Can I try an outfit before an event?',
    a: 'Fit consultations are available at our Indiranagar studio for bridal and made-to-measure pieces. For standard rentals, size charts and measurement guidance are provided on every product page.',
  },
  {
    q: 'How do owners get paid?',
    a: 'Owners receive their share within 48 hours of the garment passing its return inspection. Earnings, cycles and condition history are visible in the owner dashboard and on each garment\u2019s digital passport.',
  },
  {
    q: 'Does Reware Vastra actually scan NFC tags today?',
    a: 'The NFC passport page in this build is a simulation. Real NFC scanning requires the physical tag, a compatible device and a connected backend. The interface is designed so that the live integration can be added without redesigning the experience.',
  },
]

export const demoRentals = [
  {
    id: 'RENT-2411',
    productId: 'rw-003',
    name: 'Zohra Velvet Lehenga',
    image: IMG.lehengaVelvet,
    dates: '12 – 15 Dec 2026',
    status: 'Arriving tomorrow',
    stage: 2,
    total: 11000,
  },
  {
    id: 'RENT-2388',
    productId: 'rw-004',
    name: 'Nayantara Kanjivaram',
    image: IMG.sareeEmerald,
    dates: '02 – 05 Nov 2026',
    status: 'Returned',
    stage: 4,
    total: 3200,
  },
]

export const demoPayments = [
  { id: 'PAY-8841', date: '08 Dec 2026', label: 'Zohra Velvet Lehenga — rental', amount: -11000, mode: 'Demo' },
  { id: 'PAY-8702', date: '21 Nov 2026', label: 'Owner payout — Rani Bagh Lehenga', amount: 7125, mode: 'Demo' },
  { id: 'PAY-8633', date: '03 Nov 2026', label: 'Nayantara Kanjivaram — rental', amount: -3200, mode: 'Demo' },
  { id: 'PAY-8501', date: '14 Oct 2026', label: 'Resale — Sitara Sequin Saree', amount: 15000, mode: 'Demo' },
]

export const demoCleaning = [
  {
    id: 'CLEAN-5521',
    item: 'Zohra Velvet Lehenga',
    stage: 3,
    pickup: '13 Dec 2026, 10:00 – 12:00',
    address: 'Indiranagar, Bengaluru',
    note: 'Scheduled return pickup after event.',
  },
  {
    id: 'CLEAN-5498',
    item: 'Rani Bagh Lehenga',
    stage: 5,
    pickup: '29 Nov 2026, 14:00 – 16:00',
    address: 'Indiranagar, Bengaluru',
    note: 'Completed — delivered to owner on 01 Dec.',
  },
]

export const cleaningStages = ['Pickup', 'Inspection', 'Professional Cleaning', 'Quality Check', 'Delivery']

export const cities = ['Bengaluru']
