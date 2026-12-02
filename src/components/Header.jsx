export default function Header() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <a className="brand" href="#catalog">
          <img src={`${import.meta.env.BASE_URL}images/mark.svg`} width="40" height="48" alt="" />
          <span>Пора за ёлкой<small>Искусственные ёлки</small></span>
        </a>
        <nav className="site-nav" aria-label="Разделы каталога">
          <a href="#trees">Ёлки</a>
          <a href="#decor">Гирлянды и декор</a>
        </nav>
      </div>
    </header>
  )
}
