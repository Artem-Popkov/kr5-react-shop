import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FavoritesList from '../components/FavoritesList.jsx'
import { formatProductPrice } from '../utils/productUtils.js'
import { asset } from '../utils/shop.js'
import { getAccount, getOrders, getSession, saveAccount, signIn, signOut } from '../utils/shopAccount.js'

const sections = { orders: 'Мои заказы', favorites: 'Избранное', profile: 'Данные покупателя' }

export default function AccountPage() {
  const [params] = useSearchParams()
  const viewed = params.get('section')
  const section = Object.hasOwn(sections, viewed) ? viewed : 'orders'
  const [email, setEmail] = useState(getSession)
  const [account, setAccount] = useState(() => getAccount(getSession()))
  const [registering, setRegistering] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const orders = email ? getOrders(email) : []

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    const address = data.get('email').trim().toLowerCase()
    setBusy(true)
    setMessage('')
    try {
      await signIn({ email: address, password: data.get('password'), name: String(data.get('displayName') ?? '').trim(), registering })
      setEmail(address)
      setAccount(getAccount(address))
      setMessage(registering ? 'Кабинет создан.' : 'Вы вошли.')
    } catch (error) {
      setMessage(error instanceof DOMException ? 'Кабинет недоступен. Проверьте доступ браузера к хранилищу.' : error.message)
    } finally { setBusy(false) }
  }

  function updateProfile(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('displayName').trim()
    if (!name) return
    const updated = { ...account, name, phone: data.get('phone').trim() }
    try {
      saveAccount(email, updated)
      setAccount(updated)
      setMessage('Данные сохранены.')
    } catch { setMessage('Не удалось сохранить данные.') }
  }

  return (
    <section className="shell section account">
      <h1>Личный кабинет</h1>
      {!account ? <div id="entry" className="account-entry">
        <div className="account-panel">
          <h2 id="entry-title">{registering ? 'Регистрация' : 'Вход'}</h2>
          <p>Войдите, чтобы сохранять данные покупателя и возвращаться к своим заказам.</p>
          <form id="account-form" onSubmit={submit}>
            {registering && <label>Имя<input name="displayName" autoComplete="given-name" maxLength="60" required /></label>}
            <label>Почта<input name="email" type="email" autoComplete="username" required /></label>
            <label>Пароль<input name="password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} minLength="8" required /></label>
            <button type="submit" className="button" disabled={busy}>{registering ? 'Создать кабинет' : 'Войти'}</button>
          </form>
          <button type="button" id="account-mode" className="quiet" disabled={busy} onClick={() => { setMessage(''); setRegistering((value) => !value) }}>
            {registering ? 'У меня уже есть кабинет' : 'Зарегистрироваться'}
          </button>
        </div>
        <img className="account-photo" src={asset('images/hero-unlit-800.webp')} alt="" />
      </div> : <section id="profile" className="account-layout">
        <aside className="account-panel account-identity">
          <span id="profile-avatar" aria-hidden="true">{account.name.trim().charAt(0).toLocaleUpperCase('ru')}</span>
          <h2 id="profile-name">{account.name}</h2><p id="profile-email">{email}</p>
          <nav className="account-menu" aria-label="Разделы кабинета">
            {Object.entries(sections).map(([id, label]) => <Link key={id} to={`/account?section=${id}`} aria-current={section === id ? 'page' : undefined}>{label}</Link>)}
            <Link to="/cart">Корзина</Link>
          </nav>
          <button type="button" id="logout" className="quiet" onClick={() => { signOut(); setEmail(null); setAccount(null); setRegistering(false); setMessage('Вы вышли.') }}>Выйти из кабинета</button>
        </aside>
        <div className="account-content">
          {section === 'favorites' && <section className="account-panel"><h2>Избранное</h2><FavoritesList /></section>}
          {section === 'profile' && <section className="account-panel"><h2>Данные покупателя</h2>
            <form id="profile-details" onSubmit={updateProfile}>
              <label>Имя<input name="displayName" required maxLength="60" autoComplete="given-name" defaultValue={account.name} /></label>
              <label>Телефон<input type="tel" name="phone" autoComplete="tel" maxLength="30" defaultValue={account.phone} /></label>
              <button type="submit" className="button">Сохранить изменения</button>
            </form>
          </section>}
          {section === 'orders' && <section className="account-panel" data-panel="orders">
            <h2>Мои заказы <span id="order-count">{orders.length}</span></h2>
            <div id="order-history">{orders.length ? orders.map((order) => (
              <article key={order.date}>
                <strong>{new Date(order.date).toLocaleDateString('ru-RU')} · {formatProductPrice(order.total)}</strong>
                {order.lines.map((line, index) => <p key={`${index}:${line}`}>{line}</p>)}
                {order.delivery && <p>{order.delivery}</p>}
                {order.payment && <p>Оплата: {order.payment}</p>}
              </article>
            )) : 'Пока нет заказов. После оформления здесь появятся модели, размеры и сумма.'}</div>
          </section>}
        </div>
      </section>}
      <p id="account-status" role="status">{message}</p>
    </section>
  )
}
