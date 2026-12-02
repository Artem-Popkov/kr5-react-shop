import { Link } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import ProductRequestStatus from '../components/ProductRequestStatus.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import { useProductRequest } from '../hooks/useProductRequest.js'
import { useShop } from '../hooks/shopContext.js'
import { formatProductPrice } from '../utils/productUtils.js'
import { asset, productUrl, resolveLines, summarizeLines } from '../utils/shop.js'

export default function CartPage() {
  const { cart, changeQuantity } = useShop()
  const { data, isLoading, error, retry } = useProductRequest(getProducts)
  const lines = resolveLines(cart, data ?? [])
  const { total, gift } = summarizeLines(lines)
  return (
    <section className="shell section purchase-page">
      <Link className="text-link" to="/catalog">К каталогу</Link><h1>Корзина</h1>
      <div className="purchase-layout">
        <section id="basket-lines" aria-label="Товары в корзине">
          {isLoading || error ? <ProductRequestStatus isLoading={isLoading} retry={retry} loadingText="Загружаем корзину…" /> : lines.length > 0 ? lines.map((line) => (
            <div className="bag-line" key={`${line.id}:${line.height}`}>
              <img src={asset(line.product.smallImage || line.product.image)} alt="" />
              <div className="bag-info"><Link to={productUrl(line.product, line.height)}>{line.product.title}</Link>
                <small>{line.label} · {formatProductPrice(line.price)} за шт.</small></div>
              <QuantityStepper value={line.qty} max={Number.MAX_SAFE_INTEGER} onChange={(qty) => changeQuantity(line, qty)} label={`${line.product.title} · ${line.label}`} />
              <b>{formatProductPrice(line.price * line.qty)}</b>
              <button className="bag-remove" type="button" onClick={() => changeQuantity(line, 0)} aria-label={`Удалить ${line.product.title} ${line.label}`}>Удалить</button>
            </div>
          )) : <><h2>Корзина пока пуста</h2><Link className="button" to="/catalog">Выбрать ёлку</Link></>}
          {gift && <p className="gift-line">{gift}</p>}
        </section>
        {lines.length > 0 && <aside id="basket-summary" className="purchase-summary"><h2>Ваш заказ</h2>
          <strong id="basket-total" aria-live="polite">Итого {formatProductPrice(total)}</strong>
          <Link className="button" to="/order?cart=1">Перейти к оформлению</Link>
        </aside>}
      </div>
    </section>
  )
}
