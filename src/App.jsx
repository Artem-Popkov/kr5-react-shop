import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import CartPage from './pages/CartPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { readStorage, writeStorage } from './utils/browserStorage.js'

const countKey = 'porazaelkoy-added-count'

export default function App() {
  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = readStorage(countKey)
    return Number.isSafeInteger(savedCount) && savedCount >= 0 ? savedCount : 0
  })
  const mainRef = useRef(null)
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    writeStorage(countKey, addedCount)
  }, [addedCount])

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  function addProduct() {
    setAddedCount((count) => count + 1)
  }

  function skipToContent(event) {
    event.preventDefault()
    mainRef.current?.focus()
  }

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={skipToContent}>К содержимому</a>
      <Header addedCount={addedCount} />
      <main className="shell route-main" id="main-content" tabIndex={-1} ref={mainRef}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage onAdd={addProduct} />} />
          <Route path="/catalog/:productId" element={<ProductPage onAdd={addProduct} />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/cart" element={<CartPage addedCount={addedCount} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
