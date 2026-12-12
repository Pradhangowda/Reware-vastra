import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { CartDrawer, Toasts } from './components/CartDrawer'
import RouteMeta from './components/RouteMeta'
import { StoreProvider } from './store/StoreContext'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/ProductPage'
import ListOutfit from './pages/ListOutfit'
import HowItWorks from './pages/HowItWorks'
import Technology from './pages/Technology'
import ConditionAssessment from './pages/ConditionAssessment'
import Sustainability from './pages/Sustainability'
import About from './pages/About'
import Investors from './pages/Investors'
import Insights from './pages/Insights'
import Article from './pages/Article'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Cleaning from './pages/Cleaning'
import Checkout from './pages/Checkout'
import Policy from './pages/Policy'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <RouteMeta />
        <div className="flex min-h-screen flex-col bg-ivory">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/rent" element={<Catalog mode="rent" />} />
              <Route path="/buy" element={<Catalog mode="buy" />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/list" element={<ListOutfit />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/technology/condition" element={<ConditionAssessment />} />
              <Route path="/sustainability" element={<Sustainability />} />
              <Route path="/about" element={<About />} />
              <Route path="/investors" element={<Investors />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:slug" element={<Article />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cleaning" element={<Cleaning />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/policies/:slug" element={<Policy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <Toasts />
        </div>
      </StoreProvider>
    </BrowserRouter>
  )
}
