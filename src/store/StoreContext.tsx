import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { products, type ListingMode, type Product } from '../data/catalog'

export type CartMode = 'rent' | 'buy'

export interface CartItem {
  key: string
  productId: string
  mode: CartMode
  size: string
  startDate: string
  endDate: string
  price: number
  qty: number
}

export interface UserListing {
  id: string
  name: string
  designer: string
  category: string
  modes: ListingMode[]
  rentalPrice: number
  resalePrice: number
  originalPrice: number
  size: string
  condition: number
  image: string
  photoCount: number
  status: 'Pending review'
  createdAt: string
}

export interface Booking {
  id: string
  items: CartItem[]
  total: number
  createdAt: string
  status: string
}

export interface Toast {
  id: number
  title: string
  description?: string
  tone: 'default' | 'gold' | 'error'
}

interface StoreValue {
  wishlist: string[]
  toggleWishlist: (id: string) => void
  isWishlisted: (id: string) => boolean
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'key' | 'qty'>) => void
  removeFromCart: (key: string) => void
  clearCart: () => void
  cartCount: number
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  toasts: Toast[]
  pushToast: (t: Omit<Toast, 'id'>) => void
  dismissToast: (id: number) => void
  user: { name: string; email: string; city: string } | null
  login: (name: string, email: string) => void
  logout: () => void
  listings: UserListing[]
  addListing: (l: Omit<UserListing, 'id' | 'createdAt' | 'status'>) => UserListing
  bookings: Booking[]
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking
  getProduct: (id: string) => Product | undefined
}

const StoreContext = createContext<StoreValue | null>(null)

function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage may be unavailable — demo state stays in memory */
    }
  }, [key, value])
  return [value, setValue] as const
}

const seedListings: UserListing[] = [
  {
    id: 'LST-1042',
    name: 'Rani Bagh Lehenga',
    designer: 'House of Sindoori',
    category: 'Bridal Lehengas',
    modes: ['rent', 'resale'],
    rentalPrice: 9500,
    resalePrice: 52000,
    originalPrice: 145000,
    size: 'M',
    condition: 9.3,
    image: '/images/lehenga-crimson.png',
    photoCount: 6,
    status: 'Pending review',
    createdAt: '18 Feb 2026',
  },
  {
    id: 'LST-1088',
    name: 'Meher Ivory Lehenga',
    designer: 'Aachho Atelier',
    category: 'Bridal Lehengas',
    modes: ['rent'],
    rentalPrice: 8500,
    resalePrice: 0,
    originalPrice: 128000,
    size: 'S',
    condition: 9.6,
    image: '/images/lehenga-ivory.png',
    photoCount: 5,
    status: 'Pending review',
    createdAt: '02 Mar 2026',
  },
]

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = usePersisted<string[]>('rw_wishlist', [])
  const [cart, setCart] = usePersisted<CartItem[]>('rw_cart', [])
  const [listings, setListings] = usePersisted<UserListing[]>('rw_listings', seedListings)
  const [bookings, setBookings] = usePersisted<Booking[]>('rw_bookings', [])
  const [user, setUser] = usePersisted<{ name: string; email: string; city: string } | null>('rw_user', null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(1)

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (t: Omit<Toast, 'id'>) => {
      const id = toastId.current++
      setToasts((prev) => [...prev, { ...t, id }])
      window.setTimeout(() => dismissToast(id), 4200)
    },
    [dismissToast],
  )

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist])

  const toggleWishlist = useCallback(
    (id: string) => {
      const product = products.find((p) => p.id === id)
      setWishlist((prev) => {
        if (prev.includes(id)) {
          pushToast({ title: 'Removed from wishlist', description: product?.name, tone: 'default' })
          return prev.filter((w) => w !== id)
        }
        pushToast({ title: 'Saved to wishlist', description: product?.name, tone: 'gold' })
        return [...prev, id]
      })
    },
    [pushToast, setWishlist],
  )

  const addToCart = useCallback(
    (item: Omit<CartItem, 'key' | 'qty'>) => {
      const key = `${item.productId}-${item.mode}-${item.size}-${item.startDate}`
      setCart((prev) => {
        const existing = prev.find((p) => p.key === key)
        if (existing) return prev
        return [...prev, { ...item, key, qty: 1 }]
      })
      const product = products.find((p) => p.id === item.productId)
      pushToast({
        title: item.mode === 'rent' ? 'Reserved in your bag' : 'Added to your bag',
        description: product?.name,
        tone: 'gold',
      })
      setCartOpen(true)
    },
    [pushToast, setCart],
  )

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((p) => p.key !== key))
    },
    [setCart],
  )

  const clearCart = useCallback(() => setCart([]), [setCart])

  const addListing = useCallback(
    (l: Omit<UserListing, 'id' | 'createdAt' | 'status'>) => {
      const listing: UserListing = {
        ...l,
        id: `LST-${Math.floor(1200 + Math.random() * 800)}`,
        createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        status: 'Pending review',
      }
      setListings((prev) => [listing, ...prev])
      return listing
    },
    [setListings],
  )

  const addBooking = useCallback(
    (b: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
      const booking: Booking = {
        ...b,
        id: `RV-${Math.floor(10000 + Math.random() * 89999)}`,
        createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        status: 'Demo request recorded',
      }
      setBookings((prev) => [booking, ...prev])
      return booking
    },
    [setBookings],
  )

  const login = useCallback(
    (name: string, email: string) => {
      setUser({ name, email, city: 'Bengaluru' })
      pushToast({ title: `Welcome, ${name.split(' ')[0]}`, description: 'Demo session stored in this browser.', tone: 'gold' })
    },
    [pushToast, setUser],
  )

  const logout = useCallback(() => {
    setUser(null)
    pushToast({ title: 'Signed out', description: 'Your demo session has been cleared.', tone: 'default' })
  }, [pushToast, setUser])

  const value = useMemo<StoreValue>(
    () => ({
      wishlist,
      toggleWishlist,
      isWishlisted,
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      cartCount: cart.length,
      cartOpen,
      setCartOpen,
      toasts,
      pushToast,
      dismissToast,
      user,
      login,
      logout,
      listings,
      addListing,
      bookings,
      addBooking,
      getProduct: (id: string) => products.find((p) => p.id === id),
    }),
    [
      wishlist,
      toggleWishlist,
      isWishlisted,
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      cartOpen,
      toasts,
      pushToast,
      dismissToast,
      user,
      login,
      logout,
      listings,
      addListing,
      bookings,
      addBooking,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
