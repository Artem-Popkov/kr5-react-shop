export default function Header({ addedCount, onSectionSelect }) {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <a className="brand" href="#catalog" onClick={() => onSectionSelect('all')}>
          <img src={`${import.meta.env.BASE_URL}images/mark.svg`} width="40" height="48" alt="" />
          <span>Пора за ёлкой<small>Искусственные ёлки</small></span>
        </a>
        <nav className="site-nav" aria-label="Основная навигация">
          <a href="#catalog-results" onClick={() => onSectionSelect('trees')}>Ёлки</a>
          <a href="#catalog-results" onClick={() => onSectionSelect('decor')}>Гирлянды и декор</a>
          <a href="#order">Заявка</a>
        </nav>
        <p className="cart-count" role="status">Добавлено товаров <strong>{addedCount}</strong></p>
      </div>
    </header>
  )
}
