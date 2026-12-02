import { Link } from 'react-router-dom'

export default function CartPage({ addedCount }) {
  return (
    <section className="simple-page page-heading">
      <h1>Корзина</h1>
      {addedCount > 0 ? (
        <p>Добавлено товаров: <strong>{addedCount}</strong></p>
      ) : <p>Корзина пока пуста.</p>}
      <div className="page-actions">
        <Link className="action-link" to="/catalog">Перейти в каталог</Link>
        {addedCount > 0 && <Link className="text-link" to="/order">Оставить заявку</Link>}
      </div>
    </section>
  )
}
