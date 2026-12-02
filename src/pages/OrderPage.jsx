import { useEffect, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import { carriers, goRequest, livePickupEnabled, selfPickup } from '../api/pickupApi.js'
import FormField from '../components/FormField.jsx'
import PickupSelector from '../components/PickupSelector.jsx'
import ProductRequestStatus from '../components/ProductRequestStatus.jsx'
import StoreDialog from '../components/StoreDialog.jsx'
import { useShop } from '../hooks/shopContext.js'
import { useProductRequest } from '../hooks/useProductRequest.js'
import { readStorage, writeStorage } from '../utils/browserStorage.js'
import { validateOrderForm } from '../utils/formValidation.js'
import { formatProductPrice } from '../utils/productUtils.js'
import { availableVariants, describeLine, resolveLines, summarizeLines } from '../utils/shop.js'
import { getAccount, getSession, saveOrder } from '../utils/shopAccount.js'

const draftKey = 'porazaelkoy-order-draft'
const contactFields = { name: '', email: '', phone: '', comment: '' }
const paymentNames = { card: 'Картой при получении', cash: 'Наличными при получении' }

function loadContact() {
  const saved = readStorage(draftKey)
  const email = getSession()
  const account = getAccount(email)
  const fallback = { ...contactFields, name: account?.name || '', email: account ? email : '', phone: account?.phone || '' }
  return Object.fromEntries(Object.keys(contactFields).map((field) => [field, typeof saved?.[field] === 'string' ? saved[field] : fallback[field]]))
}

function OrderForm({ products, search }) {
  const { cart, clearCart } = useShop()
  const navigate = useNavigate()
  const params = new URLSearchParams(search)
  const basketMode = params.get('cart') === '1'
  const defaultProduct = products.find(({ id }) => id === params.get('model')) ?? products.find(({ category }) => category === 'trees')
  const [form, setForm] = useState(() => {
    const requestedQty = Number(params.get('qty'))
    const variants = availableVariants(defaultProduct)
    const height = variants.find((variant) => variant.height === Number(params.get('height')))?.height ?? variants[0]?.height ?? ''
    return { ...loadContact(), model: defaultProduct?.id ?? '', height,
      quantity: Number.isInteger(requestedQty) && requestedQty >= 1 && requestedQty <= 99 ? requestedQty : 1,
      consent: false, deliveryMethod: '', deliveryCity: '', homeAddress: '', deliveryPoint: '', paymentMethod: '' }
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [busy, setBusy] = useState(false)
  const request = useRef(null)
  const product = products.find(({ id }) => id === form.model)
  const variants = availableVariants(product)
  const quantity = Number(form.quantity)
  const lines = resolveLines(basketMode ? cart : quantity > 0 && quantity <= 99 && Number.isInteger(quantity)
    ? [{ id: form.model, height: form.height ? Number(form.height) : null, qty: quantity }] : [], products)
  const { total, gift } = summarizeLines(lines)

  useEffect(() => {
    const draft = { name: form.name, email: form.email, phone: form.phone, comment: form.comment }
    writeStorage(draftKey, Object.values(draft).some(Boolean) ? draft : null)
  }, [form.name, form.email, form.phone, form.comment])
  useEffect(() => () => request.current?.abort(), [])

  function update(changes) {
    setForm((previous) => ({ ...previous, ...changes }))
  }

  function change(event) {
    const { name, value, type, checked } = event.target
    update({ [name]: type === 'checkbox' ? checked : value })
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }))
  }

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const element = event.currentTarget
    const nextErrors = validateOrderForm(form, { phoneRequired: false })
    if (form.deliveryMethod !== 'pickup') {
      if (!form.deliveryCity.trim()) nextErrors.deliveryCity = 'Укажите город.'
      if (!form.deliveryPoint.trim()) nextErrors.deliveryPoint = 'Укажите адрес или индекс пункта.'
    }
    setErrors(nextErrors)
    const invalid = Object.keys(nextErrors)[0]
    if (invalid) {
      setMessage(nextErrors[invalid])
      element.elements.namedItem(invalid)?.focus()
      return
    }
    if (!lines.length) return
    setMessage('')
    setBusy(true)
    const controller = new AbortController()
    request.current = controller
    const delivery = `${carriers[form.deliveryMethod].label} · ${form.deliveryMethod === 'pickup'
      ? selfPickup : form.deliveryPoint.toLowerCase().startsWith(form.deliveryCity.trim().toLowerCase())
        ? form.deliveryPoint.trim() : `${form.deliveryCity.trim()}, ${form.deliveryPoint.trim()}`}`
    const result = { date: new Date().toISOString(), lines: lines.map(describeLine), total, delivery, payment: paymentNames[form.paymentMethod] }
    if (gift) result.lines.push(gift)
    try {
      if (livePickupEnabled) {
        try {
          const quote = await goRequest('order-total', { items: lines.map(({ id, height, qty }) => ({ id, height, qty })), signal: controller.signal })
          result.total = quote.total
          result.lines = quote.lines
        } catch (error) {
          if (error.status >= 400 && error.status < 500 && error.status !== 404) {
            setMessage('Сервер отклонил расчёт. Проверьте состав заказа.')
            return
          }
          // A disconnected backend can use the same local catalog for the demo.
        }
      }
      if (controller.signal.aborted) return
      const email = getSession()
      if (getAccount(email)) saveOrder(email, result)
      setReceipt(result)
      update(contactFields)
      if (basketMode) clearCart()
    } catch { setMessage('Не удалось сохранить заказ в истории браузера.') }
    finally { if (!controller.signal.aborted) setBusy(false) }
  }

  function closeReceipt() {
    setReceipt(null)
    if (basketMode) navigate('/cart')
  }

  return (
    <>
      <section className="shell section order-layout">
        <form className="order-form" id="order-form" onSubmit={submit}>
          <fieldset><legend>01 / Ваш заказ</legend>
            {basketMode ? <div id="order-items">
              {lines.length ? lines.map((line) => <p key={`${line.id}:${line.height}`}>{describeLine(line)}</p>) : <p>Корзина пуста. <Link className="text-link" to="/catalog">Выбрать ёлку</Link></p>}
            </div> : <div id="order-choice" className="form-grid">
              <div className="field"><label htmlFor="model">Модель</label><select id="model" name="model" value={form.model} required onChange={(event) => {
                const next = products.find(({ id }) => id === event.target.value)
                update({ model: event.target.value, height: availableVariants(next)[0]?.height ?? '' })
              }}>{products.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></div>
              {variants.length > 0 && <div className="field"><label htmlFor="height">Высота</label><select id="height" name="height" value={form.height} required onChange={change}>{variants.map(({ height }) => <option key={height} value={height}>{height} см</option>)}</select></div>}
              <div className="field"><label htmlFor="quantity">Количество</label><input id="quantity" name="quantity" type="number" min="1" max="99" value={form.quantity} required onChange={change} /></div>
            </div>}
            {gift && <p className="gift-line" id="order-gift">{gift}</p>}
          </fieldset>
          <fieldset><legend>02 / Как к вам обращаться</legend>
            <div className="form-grid">
              <FormField name="name" label="Ваше имя" autoComplete="given-name" minLength={2} maxLength={80} required value={form.name} error={errors.name} onChange={change} />
              <FormField name="email" label="Электронная почта" type="email" autoComplete="email" required value={form.email} error={errors.email} onChange={change} />
              <FormField name="phone" label="Телефон (необязательно)" type="tel" autoComplete="tel" maxLength={30} className="field--wide" value={form.phone} error={errors.phone} onChange={change} />
              <FormField name="comment" label={<>Пожелания <span>(необязательно)</span></>} multiline rows={4} maxLength={1000} placeholder="Например, нужна ёлка для небольшой комнаты" className="field--wide" value={form.comment} error={errors.comment} onChange={change} />
              <label className="check field--wide"><input type="checkbox" name="consent" required checked={form.consent} onChange={change} />
                <span>Ознакомился с условиями хранения данных. <Link to="/contacts#privacy">О данных</Link></span>
              </label>
            </div>
          </fieldset>
          <PickupSelector fields={form} onChange={change} update={update} />
          <fieldset><legend>04 / Способ оплаты</legend><div className="payment-options">
            {Object.entries(paymentNames).map(([id, label]) => <label key={id}><input type="radio" name="paymentMethod" value={id} required checked={id === form.paymentMethod} onChange={change} /> {label}</label>)}
          </div></fieldset>
          <p className="form-note">Если вы вошли в кабинет, состав, сумма и данные получения появятся в истории этого браузера.</p>
          {message && <Alert className="shop-order-errors" severity="error">{message}</Alert>}
          <button className="button" type="submit" disabled={busy || !lines.length}>{busy ? 'Проверяем заказ…' : 'Подтвердить заказ'}</button>
        </form>
        <aside className="order-aside"><h2>Итого</h2><div id="order-calculation" role="status">{lines.length ? formatProductPrice(total) : '—'}</div>
          <p className="small">Без учёта доставки.</p><Link className="text-link" to="/catalog">Вернуться к коллекции <span className="sprig-icon" aria-hidden="true" /></Link>
        </aside>
      </section>
      {receipt && <StoreDialog className="order-dialog" id="order-dialog" aria-labelledby="dialog-title" aria-describedby="order-result" onClose={closeReceipt}>
        <p className="eyebrow">ВСЁ ПОЛУЧИЛОСЬ</p><h2 id="dialog-title">Заказ подготовлен</h2>
        <p id="order-result" role="status">{receipt.lines.join('; ')}. Итого {formatProductPrice(receipt.total)} без доставки.</p>
        <p>{receipt.delivery}</p><p>Оплата: {receipt.payment}</p>
        <p>Для передачи заказа продавцу свяжитесь с ним через <Link to="/contacts">контакты магазина</Link>.</p>
        <Link className="text-link" to="/catalog">В каталог</Link> · <Link className="text-link" to="/account">В кабинет</Link>
        <button className="button" type="button" onClick={closeReceipt}>Закрыть</button>
      </StoreDialog>}
    </>
  )
}

export default function OrderPage() {
  const { search } = useLocation()
  const { data: products, isLoading, error, retry } = useProductRequest(getProducts)
  return <>
    <section className="shell page-heading"><p className="eyebrow">ПОЧТИ ДОМА</p><h1>Сохраните своё настроение.</h1><p className="lead">Проверьте товары и выберите удобный способ получения.</p></section>
    {isLoading || error ? <div className="shell section"><ProductRequestStatus isLoading={isLoading} retry={retry} loadingText="Загружаем заказ…" /></div>
      : <OrderForm key={search} products={products} search={search} />}
  </>
}
