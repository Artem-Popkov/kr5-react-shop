import { Link } from 'react-router-dom'

export default function DeliveryContent() {
  return (
    <>
      <section className="shell page-heading">
        <p className="eyebrow">БЕЗ НЕОЖИДАННОСТЕЙ</p>
        <h1>От выбора<br />до вашей гостиной.</h1>
        <p className="lead">Сначала модель и размер, затем условия получения.</p>
      </section>
      <section className="shell section guide-grid">
        <article className="guide-card">
          <span className="guide-number">01</span>
          <h2>Выбор</h2>
          <p>
            Сравните размеры и цену в карточке. Одна модель может иметь
            несколько вариантов высоты и диаметра.
          </p>
        </article>
        <article className="guide-card">
          <span className="guide-number">02</span>
          <h2>Заказ</h2>
          <p>
            Выберите способ получения и проверьте состав заказа перед подтверждением.
          </p>
        </article>
        <article className="guide-card">
          <span className="guide-number">03</span>
          <h2>Получение</h2>
          <p>В заказе можно выбрать СДЭК, Почту России или самовывоз у ТЦ «Горбушка». Для отправления укажите город и адрес пункта. Выберите адрес из подсказок или найдите пункт на карте перевозчика.</p>
          <p>Стоимость доставки уточняется отдельно.</p>
        </article>
      </section>
      <section className="shell section readable">
        <h2 id="warranty">Комплектация и гарантия</h2>
        <p>
          Проверьте точную комплектацию, габариты упаковки и выбранный размер.
          Гарантия магазина на все искусственные ёлки — 5 лет.
        </p>
        <p>
          Для согласования заказа свяжитесь с продавцом через раздел «Контакты».
        </p>
        <Link className="text-link" to="/catalog">Вернуться к ёлкам <span className="sprig-icon" aria-hidden="true" /></Link>
      </section>
    </>
  )
}
