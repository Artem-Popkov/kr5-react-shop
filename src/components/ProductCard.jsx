import { categoryLabels } from '../data/products.js'

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export default function ProductCard({ product }) {
  const { title, description, price, category, material, image, smallImage, variants, isAvailable, discountPercent = 0 } = product
  const availableHeights = variants?.filter((variant) => variant.available).map((variant) => variant.height) ?? []
  const discount = Math.round(price * discountPercent) / 100
  const finalPrice = Math.round((price - discount) * 100) / 100
  const categoryLabel = material ? `${material} хвоя` : categoryLabels[category]
  const base = import.meta.env.BASE_URL

  return (
    <article className="product-card">
      {image && (
        <div className="product-card__photo">
          <img
            src={`${base}${image}`}
            srcSet={smallImage ? `${base}${smallImage} 240w, ${base}${image} 480w` : undefined}
            sizes={smallImage ? '(min-width: 1360px) 311px, (min-width: 1040px) 25vw, (min-width: 820px) 33vw, (min-width: 540px) 50vw, 100vw' : undefined}
            alt={title}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
      <div className="product-card__body">
        <p className="product-card__category">{categoryLabel}</p>
        <h3>{title}</h3>
        {availableHeights.length > 0 && <p className="product-card__sizes">{availableHeights.join(' / ')} см</p>}
        <p className="product-card__description">{description}</p>
        <div className="product-card__bottom">
          <strong>{availableHeights.length > 1 ? 'от ' : ''}{rubles.format(finalPrice)}</strong>
          <span>{isAvailable ? 'В наличии' : 'Нет в наличии'}</span>
        </div>
      </div>
    </article>
  )
}
