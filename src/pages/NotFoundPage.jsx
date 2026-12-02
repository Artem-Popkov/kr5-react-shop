import Button from '@mui/material/Button'
import { Link } from 'react-router-dom'

export default function NotFoundPage({ productMissing = false }) {
  return (
    <section className="simple-page page-heading">
      <h1>{productMissing ? 'Товар не найден' : '404 — страница не найдена'}</h1>
      <p>Проверьте адрес или вернитесь к выбору ёлки.</p>
      <div className="page-actions">
        <Button component={Link} to="/catalog" variant="contained">Вернуться в каталог</Button>
      </div>
    </section>
  )
}
