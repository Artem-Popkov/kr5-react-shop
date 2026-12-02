import { Link, useParams } from 'react-router-dom'
import { categoryLabels, products } from '../data/products.js'
import { formatProductPrice, getProductPrice } from '../utils/productUtils.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function ProductPage({ onAdd }) {
  const { productId } = useParams()
  const product = products.find((item) => item.id === productId)
  if (!product) return <NotFoundPage productMissing />

  const availableVariants = product.variants?.filter((variant) => variant.available) ?? []
  const category = product.material ? `${product.material} хвоя` : categoryLabels[product.category]

  return (
    <section className="product-page">
      <Link className="text-link" to="/catalog">← Назад в каталог</Link>
      <article className="product-details">
        {product.image && (
          <div className="product-card__photo">
            <img src={`${import.meta.env.BASE_URL}${product.image}`} alt={product.title} />
          </div>
        )}
        <div className="product-details__content">
          <p className="product-details__category">{category}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p className="product-details__price">
            {availableVariants.length > 1 ? 'от ' : ''}{formatProductPrice(getProductPrice(product))}
          </p>
          <p>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
          {availableVariants.length > 0 && (
            <section aria-labelledby="product-variants-title">
              <h2 id="product-variants-title">Доступные размеры</h2>
              <ul className="product-variants">
                {availableVariants.map((variant) => (
                  <li key={variant.height}>
                    <span><strong>{variant.height} см</strong> · ширина {variant.diameter} см</span>
                    <span>{formatProductPrice(getProductPrice({ price: variant.price, discountPercent: product.discountPercent }))}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="page-actions">
            <button type="button" className="action-link" onClick={onAdd} disabled={!product.isAvailable}>Добавить</button>
            <Link className="text-link" to="/order">Оставить заявку</Link>
          </div>
        </div>
      </article>
    </section>
  )
}
