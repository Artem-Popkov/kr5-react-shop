import './App.css'
import CatalogPage from './pages/CatalogPage.jsx'
import OrderPage from './pages/OrderPage.jsx'

export default function App() {
  return (
    <CatalogPage>
      <OrderPage />
    </CatalogPage>
  )
}
