import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { useColorScheme } from '@mui/material/styles'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import DeliveryContent from './content/DeliveryContent.jsx'
import { ShopContext } from './hooks/shopContext.js'
import { readStorage, writeStorage } from './utils/browserStorage.js'

const CatalogPage = lazy(() => import('./pages/CatalogPage.jsx'))
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'))
const CartPage = lazy(() => import('./pages/CartPage.jsx'))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage.jsx'))
const OrderPage = lazy(() => import('./pages/OrderPage.jsx'))
const AccountPage = lazy(() => import('./pages/AccountPage.jsx'))
const GuidePage = lazy(() => import('./pages/GuidePage.jsx'))
const ContactsPage = lazy(() => import('./pages/ContactsPage.jsx'))
const cartKey = 'porazaelkoy-cart'
const favoriteKey = 'porazaelkoy-favorites'

function readList(key) {
  const items = readStorage(key)
  return Array.isArray(items) ? items : []
}

function RoutePosition() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    const section = hash && document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  const [cart, setCart] = useState(() => readList(cartKey).filter((line) => line && typeof line.id === 'string'
    && (line.height === null || Number.isFinite(line.height)) && Number.isSafeInteger(line.qty) && line.qty > 0))
  const [favorites, setFavorites] = useState(() => readList(favoriteKey).filter((id) => typeof id === 'string'))
  const [notice, setNotice] = useState('')
  const { pathname } = useLocation()
  const { mode, systemMode } = useColorScheme()
  const dark = (mode === 'system' ? systemMode : mode) === 'dark'
  const count = cart.reduce((total, line) => total + line.qty, 0)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  useLayoutEffect(() => {
    document.body.classList.toggle('home-preview', pathname === '/')
  }, [pathname])
  useEffect(() => writeStorage(cartKey, cart), [cart])
  useEffect(() => writeStorage(favoriteKey, favorites), [favorites])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  function addProduct(product, height, qty) {
    setCart((items) => {
      const existing = items.some((line) => line.id === product.id && line.height === height)
      return existing
        ? items.map((line) => line.id === product.id && line.height === height ? { ...line, qty: line.qty + qty } : line)
        : [...items, { id: product.id, height, qty }]
    })
    setNotice(`${product.title} в корзине`)
  }

  function changeQuantity(item, qty) {
    const matches = (line) => line.id === item.id && line.height === item.height
    setCart((items) => qty > 0
      ? items.map((line) => matches(line) ? { ...line, qty } : line)
      : items.filter((line) => !matches(line)))
  }

  function toggleFavorite(id) {
    setFavorites((items) => items.includes(id) ? items.filter((value) => value !== id) : [...items, id])
  }

  return (
    <ShopContext.Provider value={{ cart, count, favorites, addProduct, changeQuantity, clearCart: () => setCart([]), toggleFavorite }}>
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main')?.focus()
      }}>К основному содержимому</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<p className="shell section" role="status">Открываем страницу…</p>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:productId" element={<ProductPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/delivery" element={<DeliveryContent />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <RoutePosition />
        </Suspense>
      </main>
      <Footer />
      <div className="bag-status" role="status" hidden={!notice}>{notice}</div>
    </ShopContext.Provider>
  )
}
