import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function ContactsPage() {
  const base = import.meta.env.BASE_URL
  const [sent, setSent] = useState(false)

  function submit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setSent(true)
  }

  return (
    <>
      <section className="shell page-heading">
        <p className="eyebrow">МЫ РЯДОМ</p>
        <h1>Хороший выбор<br />начинается с вопроса.</h1>
        <p className="lead">Поможем разобраться в размерах, хвое и комплектации.</p>
      </section>
      <section className="shell section contact-layout">
        <div>
          <h2>Связаться с нами</h2>
          <div className="forest-contact-links">
            <div className="contact-phone"><a href="tel:+79532735586">+7 (953) 273-55-86</a><small>Ежедневно с 10:00 до 20:00 по Москве</small></div>
            <a href="mailto:hello@quiet-forest.example">hello@quiet-forest.example</a>
            <a href="https://vk.ru/id331658652" target="_blank" rel="noopener noreferrer"><img alt="" width="18" height="18" src={`${base}images/vk.svg`} />ВКонтакте</a>
            <a href="https://t.me/artemi_daa" target="_blank" rel="noopener noreferrer"><img alt="" width="18" height="18" src={`${base}images/telegram.svg`} />Telegram</a>
          </div>
          <Link className="text-link" to="/guide">Ответы о выборе ёлки
            <span className="sprig-icon" aria-hidden="true" /></Link>
        </div>
        <form className="feedback-form" onSubmit={submit} onInput={() => setSent(false)}>
          <h2>Ваш вопрос</h2>
          <div className="field">
            <label htmlFor="feedback-name">Имя</label><input id="feedback-name" name="name" minLength="2" required />
          </div>
          <div className="field">
            <label htmlFor="feedback-email">Электронная почта</label><input id="feedback-email" name="email" type="email" required />
          </div>
          <div className="field">
            <label htmlFor="feedback-message">Вопрос</label><textarea id="feedback-message" name="message" rows="4" required maxLength="1000" />
          </div>
          <button className="button" type="submit">Отправить сообщение</button>
          <p className="feedback-result" role="status">{sent ? "Сообщение отправлено. Спасибо!" : ""}</p>
        </form>
      </section>
      <section id="about" className="shell section readable">
        <h2>О магазине</h2>
        <p>В «Пора за ёлкой» можно собрать праздник для своей комнаты: выбрать ёлку по высоте потолка и ширине свободного угла, а затем подобрать к ней свет и украшения.</p>
        <p>На крупных планах веток удобно сравнить форму и оттенок хвои.</p>
        <Link className="text-link" to="/guide#room">Подобрать ёлку по комнате</Link>
      </section>
      <section id="location" className="shell section">
        <h2>Как добраться</h2>
        <p>ТЦ «Горбушка» · Москва, ул. Барклая, 8. Ближайшее метро — «Багратионовская».</p>

        <a className="text-link" href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%91%D0%B0%D1%80%D0%BA%D0%BB%D0%B0%D1%8F%2C%208" target="_blank" rel="noopener noreferrer">Открыть в Яндекс Картах</a>
        <iframe className="forest-map" title="ТЦ Горбушка на Яндекс Картах" loading="lazy" src="https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%91%D0%B0%D1%80%D0%BA%D0%BB%D0%B0%D1%8F%2C%208&amp;z=16" />
      </section>
      <section id="privacy" className="shell section readable">
        <p className="eyebrow">О ДАННЫХ</p>
        <h2>Всё остаётся у вас.</h2>
        <p>
          Черновик заказа сохраняется в браузере. В учебной форме используйте тестовые контактные данные. Модель и высота могут отображаться в адресной строке.
        </p>
        <p>
          Изображения и стили загружаются локально вместе с сайтом. Корзина, избранные модели, профиль и история заказов, включая выбранный способ получения и адрес пункта, хранятся в вашем браузере. Магазин не принимает оплату.
        </p>
      </section>
    </>
  )
}
