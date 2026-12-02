import { Link } from 'react-router-dom'

export default function Footer() {
  const base = import.meta.env.BASE_URL
  return (
    <><footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-intro">
          <Link className="brand brand--footer" to="/"><img src={`${base}images/mark.svg`} width="36" height="36" alt="" />Пора за ёлкой</Link>
          <p>Искусственные ёлки для дома.</p>
        </div>
        <nav aria-label="Коллекция в подвале">
          <h2>Коллекция</h2>
          <Link to="/catalog?category=trees">Все ёлки</Link>
          <Link to="/catalog?category=snow">Со снегом</Link>
          <Link to="/catalog?category=led">С огнями</Link>
        </nav>
        <nav aria-label="Покупателям в подвале">
          <h2>Покупателям</h2>
          <Link to="/guide">Как выбрать ёлку</Link>
          <Link to="/delivery">Доставка</Link>
          <Link to="/order">Оформить заказ</Link>
          <Link to="/account">Личный кабинет</Link>
        </nav>
        <nav aria-label="Контакты в подвале">
          <h2>Контакты</h2>
          <a href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%91%D0%B0%D1%80%D0%BA%D0%BB%D0%B0%D1%8F%2C%208" target="_blank" rel="noopener noreferrer">ТЦ «Горбушка», ул. Барклая, 8</a>
          <div className="contact-phone"><a href="tel:+79532735586">+7 (953) 273-55-86</a><small>Ежедневно с 10:00 до 20:00 по Москве</small></div>
          <a href="mailto:hello@quiet-forest.example">hello@quiet-forest.example</a>
          <a href="https://vk.ru/id331658652" target="_blank" rel="noopener noreferrer"><img src={`${base}images/vk.svg`} width="16" height="16" alt="" />Написать в VK</a>
          <a href="https://t.me/artemi_daa" target="_blank" rel="noopener noreferrer"><img src={`${base}images/telegram.svg`} width="16" height="16" alt="" />Написать в Telegram</a>
          <Link to="/contacts#about">О магазине</Link>
          <Link to="/contacts#location">Как добраться</Link>
        </nav>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Пора за ёлкой</span>
        <Link to="/contacts#privacy">О данных</Link>
      </div>
    </footer></>
  )
}
