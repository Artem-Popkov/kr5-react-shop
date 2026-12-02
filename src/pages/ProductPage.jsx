import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getProductById, getProducts } from '../api/productsApi.js'
import FavoriteToggle from '../components/FavoriteToggle.jsx'
import GiftBadge from '../components/GiftBadge.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductRequestStatus from '../components/ProductRequestStatus.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import { categoryLabels } from '../data/categories.js'
import { useProductRequest } from '../hooks/useProductRequest.js'
import { useShop } from '../hooks/shopContext.js'
import { formatProductPrice, getProductPrice } from '../utils/productUtils.js'
import { asset, availableVariants } from '../utils/shop.js'
import NotFoundPage from './NotFoundPage.jsx'

function Photo({ product }) {
  const [selected, setSelected] = useState(0)
  const current = product.photos?.[selected]
  return (
    <div className="product-visual">
      {current?.base ? <div className="base-photo" role="img" aria-label={`Подставка · ${product.title}`} style={{ backgroundImage: `url(${asset(current.image)})` }} />
      : <img src={asset(current?.image || product.image)} srcSet={!selected && product.smallImage ? `${asset(product.smallImage)} 240w, ${asset(product.image)} 480w` : undefined}
        alt={selected ? `${product.title} — ${current.label}` : product.imageAlt || product.title}
        sizes="(min-width: 1100px) 40vw, (min-width: 640px) 45vw, 90vw" width="480" height="640" fetchPriority="high" />}
      {product.photos && <div className="detail-photos" role="group" aria-label="Фотографии модели">
        {product.photos.map(({ image, label, base }, index) => (
          <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {base ? <span className="base-thumb" style={{ backgroundImage: `url(${asset(image)})` }} aria-hidden="true" />
              : <img width="45" height="45" loading="lazy" src={asset(index === 0 && product.smallImage ? product.smallImage : image)} alt="" />}
            <span>{label}</span>
          </button>
        ))}
      </div>}
      <GiftBadge product={product} />
    </div>
  )
}

function RelatedProducts({ relatedIds }) {
  const { data } = useProductRequest(getProducts)
  const products = (relatedIds ?? []).map((id) => data?.find((item) => item.id === id)).filter(Boolean)
  if (!products.length) return null
  return (
    <section className="shell section">
      <div className="section-heading"><h2>Ещё немного леса.</h2><Link className="text-link" to="/catalog">Весь каталог <span className="sprig-icon" aria-hidden="true" /></Link></div>
      <div className="products-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </section>
  )
}

function ProductDetails({ product, search, hash }) {
  const { addProduct } = useShop()
  const params = new URLSearchParams(search)
  const variants = availableVariants(product)
  const [height, setHeight] = useState(Number(params.get('height')))
  const sizePicker = useRef(null)
  const [qty, setQty] = useState(() => {
    const value = Number(params.get('qty'))
    return Number.isInteger(value) && value >= 1 && value <= 99 ? value : 1
  })
  const variant = variants.find((entry) => entry.height === height) ?? variants[0]
  const selectedHeight = variant?.height ?? null
  const price = getProductPrice({ price: variant?.price ?? product.price, discountPercent: product.discountPercent })
  const each = formatProductPrice(price)
  const total = formatProductPrice(qty * price)
  useLayoutEffect(() => {
    if (hash === '#choose-height') sizePicker.current?.scrollIntoView({ behavior: 'instant' })
  }, [hash])
  const controls = <div className="bag-controls">
    <QuantityStepper value={qty} onChange={setQty} label={product.title} />
    {variant && <span aria-live="polite">{product.id === 'slim' ? `Итого ${total}` : qty > 1 ? `${each} × ${qty} = ${total}` : `${each} за штуку`}</span>}
    <button type="button" disabled={!product.isAvailable} onClick={() => addProduct(product, selectedHeight, qty)}>В корзину</button>
  </div>

  if (!variant) return (
    <div className="shell section">
      <Link className="text-link" to={`/catalog?category=${product.category}`}>{categoryLabels[product.category]}</Link>
      <section className="product-detail section" data-accessory={product.id}>
        <Photo product={product} />
        <div className="product-copy"><h1>{product.title}</h1><FavoriteToggle product={product} /><p className="lead">{product.detailDescription || product.description}</p><p className="price">{each}</p>{controls}</div>
      </section>
    </div>
  )

  return (
    <>
      <div className="shell breadcrumbs"><Link to="/">Главная</Link><span>/</span><Link to="/catalog">Каталог</Link><span>/</span><span>{product.title}</span></div>
      <section className="shell product-detail section" data-model={product.id}>
        <Photo product={product} />
        <div className="product-copy">
          <p className="eyebrow">{product.eyebrow}</p><h1>{product.title}</h1>
          <FavoriteToggle product={product} />
          <p className="lead">{product.detailDescription || product.description}</p>
          <dl className="product-facts">{product.facts?.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <fieldset className="size-picker" id="choose-height" ref={sizePicker}><legend>Выберите высоту</legend>
            <div className="size-options">{variants.map((item) => <div className="size-choice" key={item.height}>
              <input className="variant-input" type="radio" name="height" id={`height-${item.height}`} value={item.height} checked={item.height === selectedHeight} onChange={() => setHeight(item.height)} />
              <label htmlFor={`height-${item.height}`}>{item.height} см</label>
            </div>)}</div>
          </fieldset>
          <div className="variant-panel" data-size={selectedHeight}>
            <p className="price">{each}</p><p className="small">Высота {selectedHeight} см · ширина по веткам около {variant.diameter} см</p>
            {product.id === 'slim' && controls}
            <Link className="button button--wide" to={`/order?model=${product.id}&height=${selectedHeight}&qty=${qty}`}>Купить в один клик <span className="sprig-icon" aria-hidden="true" /></Link>
            {product.id !== 'slim' && controls}
          </div>
          <p className="product-help">Не уверены в размере? <Link to="/guide">Поможем разобраться <span className="sprig-icon" aria-hidden="true" /></Link></p>
          <details className="product-more"><summary>Что в комплекте</summary><p>Секции ёлки, подставка и инструкция. Гирлянды и игрушки приобретаются отдельно.</p></details>
          <details className="product-more"><summary>Доставка и оформление</summary><p>Выберите модель и размер, затем укажите способ получения. Оплата и настоящая отправка заказа не выполняются.</p><Link to="/delivery">Подробнее о доставке</Link></details>
        </div>
      </section>
      {product.relatedIds?.length > 0 && <RelatedProducts relatedIds={product.relatedIds} />}
    </>
  )
}

export default function ProductPage() {
  const { productId } = useParams()
  const { search, hash } = useLocation()
  const loadProduct = useCallback((signal) => getProductById(productId, signal), [productId])
  const { data: product, isLoading, error, retry } = useProductRequest(loadProduct)
  if (isLoading || error) return <div className="shell section"><ProductRequestStatus isLoading={isLoading} retry={retry} loadingText="Загружаем товар…" /></div>
  if (!product) return <NotFoundPage productMissing />
  return <ProductDetails key={`${product.id}${search}`} product={product} search={search} hash={hash} />
}
