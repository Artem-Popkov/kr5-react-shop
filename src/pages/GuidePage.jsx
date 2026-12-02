import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import ProductRequestStatus from '../components/ProductRequestStatus.jsx'
import GuideContent from '../content/GuideContent.jsx'
import { useProductRequest } from '../hooks/useProductRequest.js'
import { formatProductPrice, getProductPrice } from '../utils/productUtils.js'
import { asset, availableVariants, productUrl } from '../utils/shop.js'

const fields = [
  { name: 'ceiling', label: 'Высота потолка, см', min: 1 },
  { name: 'width', label: 'Место под крону, см', min: 1 },
  { name: 'reserve', label: 'Запас на верхушку, см', min: 0 },
]
const plurals = new Intl.PluralRules('ru')
const labels = { one: 'вариант', few: 'варианта', many: 'вариантов' }

export default function GuidePage() {
  const { data: products, isLoading, error, retry } = useProductRequest(getProducts)
  const [dimensions, setDimensions] = useState({ ceiling: '250', width: '100', reserve: '20' })
  const [limit, setLimit] = useState(3)
  const valid = fields.every(({ name, min }) => dimensions[name] !== '' && Number(dimensions[name]) >= min)
  const maxHeight = Number(dimensions.ceiling) - Number(dimensions.reserve)
  const matches = valid ? (products ?? []).flatMap((product) => {
    const variant = availableVariants(product)
      .filter(({ height, diameter }) => height <= maxHeight && diameter <= Number(dimensions.width))
      .sort((a, b) => b.height - a.height)[0]
    return variant ? [{ product, variant, price: getProductPrice({ price: variant.price, discountPercent: product.discountPercent }) }] : []
  }).sort((a, b) => b.variant.height - a.variant.height || a.price - b.price) : []

  function change(event) {
    const { name, value } = event.target
    setDimensions((old) => ({ ...old, [name]: value }))
    setLimit(3)
  }

  return (
    <>
      <section className="shell room-picker" id="room">
        <h1>Подбор ёлки по размеру комнаты</h1>
        <div className="room-layout">
          <form id="room-form" onSubmit={(event) => event.preventDefault()}>
            <h2>Размеры места</h2>
            {fields.map(({ name, label, min }) => <div key={name}>
              <label>{label}<input type="number" name={name} min={min} step="any" value={dimensions[name]} required onChange={change} aria-describedby={name === 'width' ? 'width-help' : undefined} /></label>
              {name === 'width' && <small id="width-help">Измерьте ширину и глубину свободного места. Введите меньшее значение.</small>}
            </div>)}
          </form>
          <div className="room-matches">
            <h2>Подходящие ёлки</h2>
            {isLoading || error ? <ProductRequestStatus isLoading={isLoading} retry={retry} loadingText="Загружаем каталог…" /> : <>
              <p id="room-status" role="status">{!valid ? 'Укажите размеры в сантиметрах. Запас на верхушку может быть нулевым.' : matches.length
                ? `Найдено ${matches.length} ${labels[plurals.select(matches.length)]}. Для каждой ёлки выбран самый высокий подходящий размер.`
                : 'Для этих размеров подходящих ёлок в коллекции нет.'}</p>
              <ul id="room-results">
                {matches.slice(0, limit).map(({ product, variant, price }) => (
                  <li key={product.id}><Link to={`${productUrl(product, variant.height)}#choose-height`}>
                    <img src={asset(product.smallImage || product.image)} alt="" />
                    <span><strong>{product.title}</strong><small>{variant.height} см · ширина по веткам ≈ {variant.diameter} см</small></span>
                    <b>{formatProductPrice(price)}</b>
                  </Link></li>
                ))}
              </ul>
              {matches.length > limit && <button className="button" type="button" id="room-more" aria-controls="room-results" onClick={() => setLimit((value) => value + 3)}>Показать ещё ёлки</button>}
              {limit > 3 && <button className="button" type="button" id="room-less" aria-controls="room-results" onClick={() => setLimit(3)}>Свернуть</button>}
            </>}
          </div>
        </div>
      </section>
      <GuideContent />
    </>
  )
}
