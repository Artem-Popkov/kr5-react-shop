import { Link, NavLink } from 'react-router-dom'

export default function Header({ addedCount }) {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="brand" to="/">
          <img src={`${import.meta.env.BASE_URL}images/mark.svg`} width="40" height="48" alt="" />
          <span>Пора за ёлкой<small>Искусственные ёлки</small></span>
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/order">Заявка</NavLink>
          <NavLink className="cart-count" to="/cart">
            Корзина <strong aria-live="polite">{addedCount}</strong>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
