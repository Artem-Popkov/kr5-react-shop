import { categoryLabels } from '../data/products.js'
import { getProductPrice } from '../utils/productUtils.js'

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export default function ProductCard({ product, onAdd }) {
  const { title, description, category, material, image, smallImage, variants, isAvailable } = product
  const availableHeights = variants?.filter((variant) => variant.available).map((variant) => variant.height) ?? []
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
          <strong>{availableHeights.length > 1 ? 'от ' : ''}{rubles.format(getProductPrice(product))}</strong>
          <span>{isAvailable ? 'В наличии' : 'Нет в наличии'}</span>
        </div>
        <button
          className="product-card__add"
          type="button"
          disabled={!isAvailable}
          aria-label={`Добавить «${title}»`}
          onClick={onAdd}
        >
          Добавить
        </button>
      </div>
    </article>
  )
}
