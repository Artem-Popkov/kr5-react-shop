import Button from '@mui/material/Button'
import { Link } from 'react-router-dom'

export default function CartPage({ addedCount }) {
  return (
    <section className="simple-page page-heading">
      <h1>Корзина</h1>
      {addedCount > 0 ? (
        <p>Добавлено товаров: <strong>{addedCount}</strong></p>
      ) : <p>Корзина пока пуста.</p>}
      <div className="page-actions">
        <Button component={Link} to="/catalog" variant="contained">Перейти в каталог</Button>
        {addedCount > 0 && <Button component={Link} to="/order" variant="outlined">Оставить заявку</Button>}
      </div>
    </section>
  )
}
