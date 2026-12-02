import Button from '@mui/material/Button'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const base = import.meta.env.BASE_URL
  return (
    <section className="home-hero">
      <div className="home-hero__copy">
        <h1>Найдём ёлку <em>для твоего дома</em></h1>
        <p>Искусственные ёлки, гирлянды и украшения.</p>
        <Button component={Link} to="/catalog" variant="contained">Выбрать ёлку</Button>
      </div>
      <img
        src={`${base}images/hero-800.webp`}
        srcSet={`${base}images/hero-800.webp 800w, ${base}images/hero-1600.webp 1600w`}
        sizes="(min-width: 760px) 60vw, 100vw"
        alt=""
        fetchPriority="high"
      />
    </section>
  )
}
