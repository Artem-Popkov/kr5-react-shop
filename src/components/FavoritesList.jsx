import { Link } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import { useProductRequest } from '../hooks/useProductRequest.js'
import { useShop } from '../hooks/shopContext.js'
import { formatProductPrice, getProductPrice } from '../utils/productUtils.js'
import { asset, productUrl } from '../utils/shop.js'
import FavoriteToggle from './FavoriteToggle.jsx'
import ProductRequestStatus from './ProductRequestStatus.jsx'

export default function FavoritesList() {
  const { favorites } = useShop()
  const { data, isLoading, error, retry } = useProductRequest(getProducts)
  const products = (data ?? []).filter(({ id }) => favorites.includes(id))
  return (
    <div id="saved-list" className="saved-grid">
      {isLoading || error ? <ProductRequestStatus isLoading={isLoading} retry={retry} loadingText="Загружаем избранное…" /> : products.length > 0 ? products.map((product) => (
        <article key={product.id}>
          <Link to={productUrl(product)}><img src={asset(product.image)} alt={product.title} loading="lazy" /></Link>
          <h2><Link to={productUrl(product)}>{product.title}</Link></h2>
          <p>{product.variants ? 'от ' : ''}{formatProductPrice(getProductPrice(product))}</p>
          <FavoriteToggle product={product} />
        </article>
      )) : <><p>Нажмите сердечко рядом с ёлкой, чтобы вернуться к ней позже.</p><Link className="button" to="/catalog">Выбрать ёлку</Link></>}
    </div>
  )
}
